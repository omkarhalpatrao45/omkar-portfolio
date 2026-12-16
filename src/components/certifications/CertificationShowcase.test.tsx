import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { certifications } from '../../data/certifications';
import { CertificationShowcase } from './CertificationShowcase';

describe('certification showcase', () => {
  it('shows the five credentials in reverse chronological order with supplied IDs and common LinkedIn link', () => {
    render(<CertificationShowcase items={certifications} />);
    expect(screen.getByRole('heading', { name: 'Certifications & Credentials' })).toBeInTheDocument();
    expect(screen.getByText('Continuous Learning')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'AWS Academy Graduate – Generative AI Foundations' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'AWS Academy Graduate – Machine Learning Foundations' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'GenAI Powered Data Analytics Job Simulation' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Data Analytics Job Simulation' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Software Testing' })).toBeInTheDocument();
    expect(screen.getAllByText('Virtual job simulation')).toHaveLength(2);
    expect(screen.getByText('Credential ID:')).toBeInTheDocument();
    expect(screen.getByText('NOC-EBSQ-XA8X-W6AR5')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View All Certifications on LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/omkar-halpatrao-55968b26b/details/certifications/');
    expect(screen.getAllByRole('article').map((card) => card.querySelector('h4')?.textContent)).toEqual([
      'GenAI Powered Data Analytics Job Simulation', 'Software Testing', 'Data Analytics Job Simulation',
      'AWS Academy Graduate – Generative AI Foundations', 'AWS Academy Graduate – Machine Learning Foundations',
    ]);
  });

  it('hides credential preview and verification actions until their own URLs or assets are configured', () => {
    render(<CertificationShowcase items={certifications} />);
    expect(screen.queryByRole('button', { name: 'View Certificate' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Verify/ })).not.toBeInTheDocument();
  });

  it('omits credentials that are not confirmed completed', () => {
    render(<CertificationShowcase items={[{ ...certifications[0], completionStatus: 'unconfirmed' }]} />);
    expect(screen.queryByRole('region', { name: 'Certifications & Credentials' })).not.toBeInTheDocument();
  });

  it('opens an uploaded certificate in the preview and links only to its configured credential', () => {
    const credential = { ...certifications[0], certificatePdf: '/certifications/aws-generative-ai/certificate.pdf', credentialUrl: 'https://example.com/credential' };
    render(<CertificationShowcase items={[credential]} />);
    const verify = screen.getByRole('link', { name: 'Verify GenAI Powered Data Analytics Job Simulation' });
    expect(verify).toHaveAttribute('href', 'https://example.com/credential');
    expect(verify).toHaveAttribute('target', '_blank');
    expect(verify).toHaveAttribute('rel', 'noopener noreferrer');
    fireEvent.click(screen.getByRole('button', { name: 'View Certificate' }));
    expect(screen.getByRole('dialog', { name: 'Certificate preview: GenAI Powered Data Analytics Job Simulation' })).toBeInTheDocument();
  });

  it('renders an issuer logo and falls back cleanly if it cannot be loaded', () => {
    render(<CertificationShowcase items={[certifications[0]]} />);
    const logo = screen.getByRole('img', { name: 'Tata logo' });
    expect(logo).toHaveAttribute('src', 'https://cdn.simpleicons.org/tata/486AAE');
    fireEvent.error(logo);
    expect(screen.getByText('TATA')).toBeInTheDocument();
  });
});
