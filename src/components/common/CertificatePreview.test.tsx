import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CertificatePreview } from './CertificatePreview';

describe('certificate previews', () => {
  it('keeps unavailable certificates hidden', () => {
    const { container } = render(<CertificatePreview title="Certificate" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('opens an accessible preview and closes it with Escape', async () => {
    render(<CertificatePreview title="Analytics certificate" image="/certifications/analytics.webp" pdf="/certifications/analytics.pdf" />);
    fireEvent.click(screen.getByRole('button', { name: 'Preview certificate' }));
    expect(screen.getByRole('dialog', { name: 'Certificate preview: Analytics certificate' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Analytics certificate certificate' })).toHaveAttribute('src', '/certifications/analytics.webp');
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
});
