import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { NextResponse } from "next/server";
import { CollaborationStatus, NotificationType } from "@prisma/client";
import logger from "@/lib/logger";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    logger.warn("project.delete.unauthorized");
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const userId = parseInt(session.user.id, 10);
  const { projectId: rawProjectId } = await context.params;
  const projectId = parseInt(rawProjectId, 10);

  if (isNaN(projectId)) {
    logger.warn("project.delete.invalid_project_id", {
      projectId: rawProjectId,
    });
    return NextResponse.json(
      { success: false, message: "Invalid project ID" },
      { status: 400 }
    );
  }

  try {
    logger.info("project.delete.request_received", { userId, projectId });
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: {
        id: true,
        title: true,
        userId: true,
        collaborations: {
          where: { status: CollaborationStatus.ACCEPTED },
          select: { userId: true },
        },
      },
    });

    if (!project) {
      logger.warn("project.delete.project_not_found", { userId, projectId });
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    if (project.userId !== userId) {
      logger.warn("project.delete.forbidden", {
        userId,
        projectId,
        ownerId: project.userId,
      });
      return NextResponse.json(
        { success: false, message: "Only project owner can delete" },
        { status: 403 }
      );
    }

    const collaboratorIds = project.collaborations
      .map((c) => c.userId)
      .filter((id) => id !== userId);

    await prisma.project.delete({
      where: { id: projectId },
    });

    if (collaboratorIds.length > 0) {
      const notifications = await Promise.all(
        collaboratorIds.map((recipientUserId) =>
          prisma.notification.create({
            data: {
              userId: recipientUserId,
              type: NotificationType.GENERAL,
              message: `Project "${project.title}" was deleted by its owner.`,
              targetId: null,
              targetType: "Project",
            },
          })
        )
      );

      const io = (globalThis as any).__io;
      if (io) {
        notifications.forEach((notification) => {
          io.to("user:" + notification.userId).emit(
            "notification:new",
            notification
          );
        });
      }
    }

    logger.info("project.delete.success", { userId, projectId });

    return NextResponse.json(
      {
        success: true,
        message: "Project deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    logger.error("project.delete.error", {
      error: String(error),
      userId,
      projectId,
    });
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
