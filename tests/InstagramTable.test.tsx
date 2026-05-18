/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { axe, toHaveNoViolations } from 'jest-axe';
import InstagramTable from '@/components/tables/InstagramTableFromJson';

expect.extend(toHaveNoViolations);

const sample = [
  {
    name: 'testuser',
    full_name: 'Test User',
    image: '/preview.png',
    followers_count: 12345,
    posts_count: 10,
    following_count: 5,
  },
];

test('renders accessible table with caption, scoped headers and images with alt', async () => {
  const { container } = render(<InstagramTable data={sample} lang="en" />);

  // table exists
  const table = screen.getByRole('table');
  expect(table).toBeInTheDocument();

  // caption present (sr-only)
  const caption = container.querySelector('caption');
  expect(caption).toBeInTheDocument();

  // header cells have scope="col"
  const th = container.querySelectorAll('th[scope="col"]');
  expect(th.length).toBeGreaterThan(0);

  // image has alt text set by makeProfileImage
  const img = container.querySelector('img');
  expect(img).toHaveAttribute('alt');

  // basic a11y audit
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
