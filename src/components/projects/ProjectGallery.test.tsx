import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectGallery } from './ProjectGallery';

const images = [
  { src: '/projects/example/one.webp', title: 'Overview', description: 'Summary screen', alt: 'Project overview screen', width: 1600, height: 1000 },
  { src: '/projects/example/two.webp', title: 'Inventory', description: 'Inventory screen', alt: 'Project inventory screen', width: 1600, height: 1000 },
  { src: '/projects/example/three.webp', title: 'Orders', alt: 'Project orders screen', width: 1600, height: 1000 },
];

describe('project image gallery', () => {
  it('supports thumbnail selection and previous/next navigation', () => {
    render(<ProjectGallery images={images} projectTitle="Example" />);
    expect(screen.getByRole('img', { name: 'Project overview screen' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show image 2: Inventory' }));
    expect(screen.getByRole('img', { name: 'Project inventory screen' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next project image' }));
    expect(screen.getByRole('img', { name: 'Project orders screen' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Previous project image' }));
    expect(screen.getByRole('img', { name: 'Project inventory screen' })).toBeInTheDocument();
  });

  it('opens a keyboard-navigable fullscreen preview and closes with Escape', async () => {
    render(<ProjectGallery images={images} projectTitle="Example" />);
    const opener = screen.getByRole('button', { name: 'Open Overview in fullscreen preview' });
    fireEvent.click(opener);
    expect(screen.getByRole('dialog', { name: 'Example: Overview' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(screen.getByRole('dialog', { name: 'Example: Inventory' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(opener).toHaveFocus();
  });

  it('hides the gallery when every configured image is unavailable', async () => {
    const { container } = render(<ProjectGallery images={images.slice(0, 1)} projectTitle="Example" />);
    fireEvent.error(screen.getByRole('img', { name: 'Project overview screen' }));
    await waitFor(() => expect(container.querySelector('.project-gallery')).not.toBeInTheDocument());
  });
});
