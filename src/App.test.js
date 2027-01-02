import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio hero and primary navigation', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /pradeep/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore my work/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 2, name: /kind words from teammates/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /tradingreload — open live app/i })
  ).toHaveAttribute('href', 'https://tradingreload.pradeepjadhav.com/');
  expect(
    screen.getByRole('link', { name: /tradingreload chart — open live chart/i })
  ).toHaveAttribute('href', 'https://tradingreload.pradeepjadhav.com/chart');
  expect(
    screen.getByRole('link', { name: /tradingreload chart — view on npm/i })
  ).toHaveAttribute(
    'href',
    'https://www.npmjs.com/package/@pradeepjadhav/trading-reload-chart'
  );
  expect(
    screen.getByRole('link', { name: /gloomp — visit website/i })
  ).toHaveAttribute('href', 'https://gloomp.pradeepjadhav.com/');
  expect(
    screen.getByRole('link', { name: /gloomp — chrome web store/i })
  ).toHaveAttribute(
    'href',
    'https://chromewebstore.google.com/detail/gloomp-web-annotation-and/jcjeadkmbepodobpdbnppklheidlbmjd'
  );
  expect(
    screen.getByRole('link', { name: /moneyreload — open live app/i })
  ).toHaveAttribute('href', 'https://moneyreload.pradeepjadhav.com/');
  expect(
    screen.getByAltText('Pradeep Jadhav at Key Monastery in Spiti Valley')
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /spiti valley/i })).toBeInTheDocument();
  expect(
    screen.getByAltText(/wife smiling together in front of Chicham Bridge/i)
  ).toBeInTheDocument();
});
