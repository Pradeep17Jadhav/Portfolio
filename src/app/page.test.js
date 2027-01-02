import { render, screen } from '@testing-library/react';
import Providers from '../components/Providers';
import { site } from '../config/site';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { llmsText } from '../lib/llmsText';
import HomePage, { metadata } from './page';
import robots from './robots';
import sitemap from './sitemap';

const renderPage = () =>
  render(
    <Providers>
      <HomePage />
    </Providers>
  );

test('renders the portfolio hero and primary navigation', () => {
  renderPage();

  expect(screen.getByRole('heading', { level: 1, name: /pradeep jadhav/i })).toBeInTheDocument();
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

test('has the details of every job in the page, those of closed ones too', () => {
  renderPage();

  experience
    .flatMap((job) => job.roles ?? [job])
    .flatMap((role) => role.highlights)
    .forEach((highlight) => expect(screen.getByText(highlight)).toBeInTheDocument());
});

test('describes the person and the projects as structured data', () => {
  const { container } = renderPage();
  const script = container.querySelector('script[type="application/ld+json"]');
  const graph = JSON.parse(script.textContent)['@graph'];
  const ids = graph.map((node) => node['@id']);
  const page = graph.find((node) => node['@type'] === 'ProfilePage');

  expect(graph.find((node) => node['@type'] === 'Person').name).toBe('Pradeep Jadhav');
  expect(page.hasPart).toHaveLength(projects.length + 1);
  [page.mainEntity, page.isPartOf, ...page.hasPart].forEach((ref) =>
    expect(ids).toContain(ref['@id'])
  );
});

test('gives crawlers one address, and the whole profile as text', () => {
  expect(metadata.alternates.canonical).toBe('/');
  expect(sitemap()[0].url).toBe(`${site.url}/`);
  expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);

  const text = llmsText();
  projects.forEach((project) => expect(text).toContain(project.title));
  expect(text).not.toMatch(/undefined|\[object/);
});
