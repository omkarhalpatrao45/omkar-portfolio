import type { ContactInformation } from '../types';
import { profile } from './profile';

export const contactInformation: ContactInformation = {
  email: profile.email,
  location: profile.location,
  githubUrl: profile.githubUrl,
  linkedInUrl: profile.linkedInUrl,
};
