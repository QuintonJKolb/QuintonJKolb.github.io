// Everything the site says about Quinton lives here. Optional fields that are
// left out are simply not shown, so nothing unfinished reaches the page.
import type { ImageMetadata } from 'astro';

export const profile = {
  name: 'Quinton Kolb',
  title: 'Electrical engineer',
  location: 'Maryville, Tennessee',
  intro:
    'I’m an electrical engineer in Maryville, Tennessee. I work at PS Engineering, study at the University of Tennessee, Knoxville, and build software that runs real hardware.',
  email: 'quinton.kolb@outlook.com',
  linkedin: 'https://www.linkedin.com/in/quinton-kolb/',
  github: 'https://github.com/QuintonJKolb',
};

type Job = {
  company: string;
  url?: string;
  role?: string;
  dates?: string;
  /** What the company does. */
  about: string;
  /** What you did there, one line each. */
  did?: string[];
};

export const jobs: Job[] = [
  {
    company: 'PS Engineering',
    url: 'https://www.ps-engineering.com',
    dates: '2025 to present',
    about: 'PS Engineering makes audio control systems for aircraft: audio selector panels, intercoms and in-flight entertainment.',
  },
];

type School = { name: string; subject?: string; dates?: string; notes?: string[] };

export const schools: School[] = [
  {
    name: 'University of Tennessee, Knoxville',
    subject: 'Electrical Engineering',
    dates: 'Class of 2027',
  },
];

type Project = {
  name: string;
  url?: string;
  summary: string;
  details: string[];
  shots: { tab: string; img: ImageMetadata; alt: string; caption: string }[];
};

// While this list is empty, the Projects section and its links are hidden.
export const projects: Project[] = [];
