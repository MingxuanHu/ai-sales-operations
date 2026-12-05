import { Alert, Anchor, Badge, Button, Group, Paper, Stack, Text, Title } from '@mantine/core'
import styles from './SignIn.module.css'

const sampleSales = [35, 48, 42, 59, 55, 78]

// The parent owns the Cognito flow. These props let this page show its current state.
export function SignIn({ configured, redirecting, error, onSignIn }: {
  configured: boolean
  redirecting: boolean
  error: string
  onSignIn: () => void
}) {
  return (
    <div className={styles.landing}>
      <section className={styles.hero} aria-labelledby="landing-title">
        <Stack className={styles.heroContent} align="flex-start" gap="lg">
          <Title id="landing-title" order={1}>From sales order<br /> to sales report.</Title>
          <Text size="lg">Try a sample wholesale workspace with orders, approvals, and sales reports.</Text>
          <Stack gap="xs" align="flex-start">
            {/* Mantine displays a spinner and disables the button while Cognito opens. */}
            <Button
              className={styles.cta}
              size="lg"
              disabled={!configured}
              loading={redirecting}
              onClick={onSignIn}
              aria-describedby="sign-in-options"
              rightSection={<span aria-hidden="true">→</span>}
            >
              Explore the demo
            </Button>
            <Text id="sign-in-options" size="sm">Sign in or create an account to get started. Google sign-in available.</Text>
          </Stack>
          {/* React renders each alert only when its condition holds. */}
          {!configured && <Alert color="yellow">Configure Cognito in the repository’s root .env to enable sign-in.</Alert>}
          {error && <Alert color="red" role="alert">{error}</Alert>}
        </Stack>
      </section>

      <div className={styles.previews}>
        <Paper component="section" withBorder className={styles.panel} aria-labelledby="workflow-title">
          <Stack gap="lg">
            <Title id="workflow-title" order={2}>See the wholesale workflow</Title>
            <Paper p="md" withBorder>
              <Group justify="space-between">
                <div>
                  <Title order={3} size="h4">Order #1042</Title>
                  <Text size="sm">12% discount</Text>
                </div>
                <Badge className={styles.pending} variant="light" color="yellow">Pending approval</Badge>
              </Group>
            </Paper>
            <Paper component="figure" m={0} p="md" withBorder>
              <Title order={3} size="h4">Fulfilled sales</Title>
              {/* map turns each example value into a visual bar. The caption describes the sample. */}
              <div className={styles.chart} aria-hidden="true">
                {sampleSales.map((height) => <span key={height} style={{ height: `${height}%` }} />)}
              </div>
              <Text component="figcaption" size="sm" c="dimmed" ta="center">Sample data</Text>
            </Paper>
          </Stack>
        </Paper>

        <Paper component="section" withBorder className={styles.panel} aria-labelledby="assistant-title">
          <Stack gap="lg">
            <div>
              <Title id="assistant-title" order={2}>Ask your sales assistant</Title>
              <Text mt="xs" c="dimmed">Example conversation</Text>
            </div>
            {/* These speech bubbles are static text. Only the hero button starts sign-in. */}
            <div className={styles.message}>
              {/* The visible speaker names label the messages, so these icons are decorative. */}
              <span className={styles.avatar} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <circle cx="12" cy="7" r="4" />
                  <path d="M4 21v-2a8 8 0 0 1 16 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
                </svg>
              </span>
              <div className={styles.bubble}>
                <Text size="sm" fw={700}>You</Text>
                <Text>Why is this order pending?</Text>
              </div>
            </div>
            <div className={styles.message}>
              <span className={styles.assistantAvatar} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="25" height="25" fill="none">
                  <rect x="4" y="8" width="16" height="11" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 5v3M2 12v3m20-3v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="12" cy="4" r="1.5" fill="currentColor" />
                  <circle cx="9" cy="13.5" r="1.25" fill="currentColor" />
                  <circle cx="15" cy="13.5" r="1.25" fill="currentColor" />
                </svg>
              </span>
              <div className={styles.reply}>
                <Text size="sm" fw={700}>Sales assistant</Text>
                <Text>The 12% discount requires manager approval.</Text>
              </div>
            </div>
            <Text className={styles.otherQuestion}>“Which product led net sales this month?”</Text>
          </Stack>
        </Paper>
      </div>

      <footer className={styles.footer}>
        <Text size="sm">Portfolio demo</Text>
        <Group gap="xs">
          {/* unstyled keeps Mantine's link colors from overriding the icons' brand colors. */}
          <Anchor unstyled className={styles.social} href="https://github.com/MingxuanHu/ai-sales-operations" aria-label="GitHub repository">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.28-5.14 5.56.41.35.77 1.04.77 2.09v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
            </svg>
          </Anchor>
          <Anchor unstyled className={styles.social} href="https://www.linkedin.com/in/steven-mxhu/" aria-label="Steven Hu on LinkedIn">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <rect x="1" y="1" width="22" height="22" rx="2" fill="#0a66c2" />
              <path fill="white" d="M5 9h3v10H5zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 9h3v1.3c.45-.8 1.4-1.5 2.85-1.5 3.05 0 3.65 1.8 3.65 4.13V19h-3v-5.4c0-1.3-.27-2.2-1.6-2.2-1.4 0-1.9.95-1.9 2.2V19h-3Z" />
            </svg>
          </Anchor>
        </Group>
      </footer>
    </div>
  )
}
