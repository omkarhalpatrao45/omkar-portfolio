import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { AppRoutes } from './App';

function LocationProbe() { const location = useLocation(); return <output data-testid="location">{location.pathname}{location.hash}</output>; }

describe('single-page portfolio routes', () => {
  it('renders one homepage with the public portfolio sections and no research section', async () => {
    const { container } = render(<MemoryRouter initialEntries={['/']}><AppRoutes /><LocationProbe /></MemoryRouter>);
    expect(await screen.findByRole('heading', { level: 1, name: /Turning data into insights/ })).toBeInTheDocument();
    expect(container.querySelectorAll('.data-landscape-canvas')).toHaveLength(1);
    for (const id of ['about', 'skills', 'projects', 'education', 'certifications', 'contact']) await waitFor(() => expect(container.querySelector(`#${id}`)).toBeInTheDocument());
    expect(container.querySelector('#research')).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/');
  });

  it.each([
    ['/about', '#about'], ['/skills', '#skills'], ['/projects', '#projects'], ['/projects/fundsweb-erp', '#projects'],
    ['/education', '#education'], ['/certifications', '#education'], ['/achievements', '#education'],
    ['/research', '#about'], ['/research/off-road-segmentation', '#about'], ['/domains/data-analytics', '#about'],
    ['/old-portfolio-url', '#about'], ['/contact', '#contact'],
  ])('redirects %s to the matching homepage section or About', async (path, hash) => {
    render(<MemoryRouter initialEntries={[path]}><AppRoutes /><LocationProbe /></MemoryRouter>);
    expect(await screen.findByRole('heading', { level: 1, name: /Turning data into insights/ })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent(`/${hash}`));
  });

  it('provides the compact section navigation and an accessible responsive menu', async () => {
    render(<MemoryRouter initialEntries={['/']}><AppRoutes /></MemoryRouter>);
    await screen.findByRole('heading', { level: 1, name: /Turning data into insights/ });
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    for (const id of ['about', 'skills', 'projects', 'education', 'contact']) expect(navigation.querySelector(`a[href="#${id}"]`)).toBeInTheDocument();
    expect(navigation.querySelector('a[href*="research"]')).not.toBeInTheDocument();
    const menu = screen.getByRole('button', { name: 'Open navigation' });
    fireEvent.click(menu);
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  });
});
