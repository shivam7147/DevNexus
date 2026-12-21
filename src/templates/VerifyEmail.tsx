import {
  Html,
  Head,
  Preview,
  Section,
  Heading,
  Text,
  Row,
  Font,
} from "@react-email/components";

interface VerifyEmailProps {
  username: string;
  otp: string;
}

export const VerifyEmail = ({ username, otp }: VerifyEmailProps) => {
  return (
    <Html lang="en" dir="ltr" style={{ backgroundColor: "#f9fafb" }}>
      <Head>
        <title>DevNexus Email Verification</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>

      <Preview>Use this code to verify your DevNexus account: {otp}</Preview>

      <Section
        style={{
          backgroundColor: "#09090b",
          padding: "24px 20px",
          textAlign: "center",
        }}
      >
        <Text
          style={{
            display: "inline-block",
            backgroundColor: "#22d3ee",
            color: "#09090b",
            fontWeight: "bold",
            fontSize: "18px",
            lineHeight: "40px",
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            margin: "0 auto",
          }}
        >
          DN
        </Text>
        <Heading
          as="h2"
          style={{
            color: "white",
            marginTop: "10px",
            marginBottom: "0",
            fontSize: "24px",
          }}
        >
          DevNexus
        </Heading>
      </Section>

      <Section style={{ padding: "30px 20px" }}>
        <Row>
          <Heading as="h3">Verify your email address</Heading>
        </Row>

        <Row>
          <Text>
            Hi {username}, <br />
            Thanks for joining DevNexus! Please verify your email address to
            continue.
          </Text>
        </Row>

        <Row>
          <Heading as="h4">Verification code</Heading>
        </Row>

        <Row>
          <Text
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              margin: "16px 0",
              color: "#2563eb",
              textAlign: "center",
              fontFamily: "Roboto, Arial, sans-serif",
            }}
          >
            {otp}
          </Text>
        </Row>

        <Row>
          <Text style={{ textAlign: "center" }}>
            (This code is valid for 30 minutes)
          </Text>
        </Row>

        <Row>
          <Text>
            If you did not request this, you can safely ignore this email.
          </Text>
        </Row>
      </Section>

      <Section
        style={{
          backgroundColor: "#f3f4f6",
          padding: "10px",
          textAlign: "center",
        }}
      >
        <Text style={{ fontSize: "12px", color: "#6b7280" }}>
          DevNexus will never ask you to share your password or personal
          details via email.
        </Text>
      </Section>
    </Html>
  );
};
