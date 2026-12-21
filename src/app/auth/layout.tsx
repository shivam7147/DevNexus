import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DevNexus | Authentication",
  description: "Sign in or create your DevNexus account to collaborate and ship faster.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-4">
      <div className="md:w-[85%] w-full p-6 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
