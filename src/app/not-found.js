import { Button } from 'uireload/components/button';
import { Container } from 'uireload/components/container';
import { Text } from 'uireload/components/text';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="not-found">
      <Container>
        <Text className="eyebrow">404</Text>
        <Text variant="h1" className="section-title">
          Nothing <em>here</em>.
        </Text>
        <Text className="section-sub">This page does not exist, or it has moved.</Text>
        <Button href="/" variant="solid" className="btn not-found__home">
          Back to the portfolio
        </Button>
      </Container>
    </main>
  );
}
