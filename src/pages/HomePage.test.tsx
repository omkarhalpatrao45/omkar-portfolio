import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from './HomePage';

function renderHome() { return render(<MemoryRouter><HomePage /></MemoryRouter>); }

describe('unified single-page portfolio', () => {
  it('renders the unified identity and existing page sections', () => {
    const { container } = renderHome();
    expect(screen.getByRole('heading', { level: 1, name: /Turning data into insights\. Turning ideas into solutions\./ })).toBeInTheDocument();
    for (const id of ['top', 'about', 'skills', 'projects', 'education', 'certifications', 'contact']) expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    expect(container.querySelector('.hero-tagline')).toHaveTextContent('Data Analytics · Business Analytics · Software Development');
    expect(screen.getByRole('link', { name: /Explore My Work/ })).toHaveAttribute('href', '#projects');
    expect(container.querySelector('#research, #what-i-do, .ecosystem-visual, .hero-roles')).not.toBeInTheDocument();
  });

  it('keeps the hero immediate and alternates scroll entrance directions across project cards', () => {
    const { container } = renderHome();
    expect(container.querySelector('.home-hero')?.closest('.reveal')).toHaveAttribute('data-reveal-immediate', 'true');
    expect(container.querySelector('.hero-copy')).toHaveAttribute('data-reveal-side', 'left');
    expect(container.querySelector('.hero-portrait-wrap')).toHaveAttribute('data-reveal-side', 'right');
    const featured = Array.from(container.querySelectorAll('.featured-project'));
    expect(featured[0].querySelector('.project-visual')).toHaveAttribute('data-reveal-side', 'left');
    expect(featured[0].querySelector('.project-story')).toHaveAttribute('data-reveal-side', 'right');
    expect(featured[1].querySelector('.project-visual')).toHaveAttribute('data-reveal-side', 'right');
    expect(featured[1].querySelector('.project-story')).toHaveAttribute('data-reveal-side', 'left');
    const moreCards = Array.from(container.querySelectorAll('.more-project-reveal'));
    expect(moreCards[0]).toHaveAttribute('data-reveal-side', 'left');
    expect(moreCards[1]).toHaveAttribute('data-reveal-side', 'right');
  });

  it('organizes technical skills and business capabilities separately', () => {
    renderHome();
    expect(screen.getByRole('heading', { name: 'Skills & Technologies' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Programming & Query Languages' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Data Analytics & Visualization' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Business & Analytical Capabilities' })).toBeInTheDocument();
  });

  it('shows selected projects, clear verification limits, and safe repository actions', () => {
    const { container } = renderHome();
    expect(screen.getByRole('heading', { name: 'Featured Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'More Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Coffee Shop Sales Analysis' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Civic Issue Reporting System' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Multiple Disease Prediction System' })).toBeInTheDocument();
    expect(document.querySelectorAll('.featured-project')).toHaveLength(5);
    expect(document.querySelectorAll('.more-project-card')).toHaveLength(2);
    expect(document.querySelector('.featured-project')?.querySelector('h3')).toHaveTextContent('Coffee Shop Sales Analysis');
    expect(screen.getAllByRole('link', { name: /GitHub repository in a new tab/ })).toHaveLength(7);
    expect(screen.getByRole('heading', { name: 'Thomas Cook — Hotel Booking Portal' })).toBeInTheDocument();
    expect(screen.getByText('Internship Assessment Project')).toBeInTheDocument();
    const thomas = screen.getByRole('link', { name: 'Open Thomas Cook — Hotel Booking Portal GitHub repository in a new tab' });
    expect(thomas).toHaveAttribute('href', 'https://github.com/omkarhalpatrao45/THOMAS-COOK');
    expect(thomas).toHaveAttribute('target', '_blank');
    expect(thomas).toHaveAttribute('rel', 'noopener noreferrer');
    expect(container.querySelector('a[href="https://supply-erp-ivory.vercel.app"]')).not.toBeInTheDocument();
    const thumbnailSources = Array.from(container.querySelectorAll('.project-visual img')).map((image) => image.getAttribute('src'));
    expect(thumbnailSources).toContain('/projects/yatra-ai/yatraai-dashboard.jpg');
    expect(thumbnailSources).toContain('/projects/smart-hire/resume-screening.jpg');
    expect(screen.queryByRole('link', { name: /Employee Management System GitHub/ })).not.toBeInTheDocument();
  });

  it('opens all four STAR sections in the inline case study', () => {
    renderHome();
    const summary = screen.getAllByText('View Case Study')[0];
    fireEvent.click(summary);
    const details = summary.closest('details');
    expect(details).toHaveAttribute('open');
    for (const heading of ['Situation — The Challenge', 'Task — The Objective', 'Action — The Approach', 'Result — The Outcome']) expect(details).toHaveTextContent(heading);
  });

  it('keeps the five confirmed credentials visible', () => {
    renderHome();
    expect(screen.getAllByRole('article').filter((article) => article.classList.contains('credential-card'))).toHaveLength(5);
  });

  it('uses configured social destinations and a mailto action', () => {
    renderHome();
    const github = screen.getByRole('link', { name: 'Visit Omkar on GitHub' });
    const linkedin = screen.getByRole('link', { name: 'Connect with Omkar on LinkedIn' });
    const email = screen.getByRole('link', { name: 'Email Omkar' });
    expect(github).toHaveAttribute('href', 'https://github.com/omkarhalpatrao45');
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/omkar-halpatrao-55968b26b/');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
    expect(email).toHaveAttribute('href', 'mailto:omkarhalpatrao001@gmail.com');
  });

  it('copies the configured email address', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith('omkarhalpatrao001@gmail.com'));
    expect(await screen.findByText('Email copied')).toBeInTheDocument();
  });

  it('falls back to initials when the configured portrait is missing', () => {
    renderHome();
    const portrait = screen.getByRole('img', { name: 'Omkar Halpatrao' });
    expect(portrait).toHaveAttribute('src', '/profile/Omkar%20Passport.png');
    fireEvent.error(portrait);
    expect(document.querySelector('.hero-portrait-placeholder span')).toHaveTextContent('OH');
  });
});
