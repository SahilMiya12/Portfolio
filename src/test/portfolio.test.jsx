import { describe, expect, it, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from '../components/layout/Navbar';
import AboutPage from '../pages/AboutPage';
import ExperiencePage from '../pages/ExperiencePage';
import ContactPage from '../pages/ContactPage';
import { PROJECTS_DATA } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { EDUCATION_DATA } from '../data/education';
import { CERTIFICATES_DATA } from '../data/certificates';
import { EXPERIENCE_DATA } from '../data/experience';

describe('Portfolio data layer', () => {
  it('preserves projects, education, 6 skill categories, and Algo Tutor internship', () => {
    expect(PROJECTS_DATA).toHaveLength(7);
    expect(EDUCATION_DATA).toHaveLength(3);
    expect(SKILL_GROUPS).toHaveLength(6);
    expect(EXPERIENCE_DATA[0].company).toBe('AlgoTutor');
    expect(EXPERIENCE_DATA[0].mode).toBe('Completed');
    expect(EXPERIENCE_DATA[1].company).toBe('Campus Acharya');
  });
});

describe('Theme toggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'dark';
  });

  it('toggles between dark and light theme and persists in localStorage', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </ThemeProvider>
    );

    const toggleBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();
  });
});

describe('AboutPage certificate filtering', () => {
  it('filters verified certificates by category and search query', async () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: CERTIFICATES_DATA[0].title })
    ).toBeInTheDocument();

    const designBtn = screen.getByRole('tab', { name: 'Design & Product' });
    fireEvent.click(designBtn);

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: CERTIFICATES_DATA[0].title })
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByRole('heading', { name: CERTIFICATES_DATA[1].title })
    ).toBeInTheDocument();

    const searchInput = screen.getByRole('searchbox', { name: /search certificates/i });
    fireEvent.change(searchInput, { target: { value: 'nonexistent-xyz' } });
    expect(screen.getByText(/no certificates match/i)).toBeInTheDocument();
  });
});

describe('ExperiencePage empty state', () => {
  it('shows Open to Opportunities empty state when filtered to Open Source', () => {
    render(
      <MemoryRouter>
        <ExperiencePage />
      </MemoryRouter>
    );

    expect(screen.getAllByText('AlgoTutor').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Campus Acharya').length).toBeGreaterThan(0);

    const openSourceBtn = screen.getByRole('tab', { name: 'Open Source' });
    fireEvent.click(openSourceBtn);

    expect(screen.getByText(/open to internships/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /get in touch/i })).toBeInTheDocument();
  });
});

describe('ContactPage form validation', () => {
  it('validates name, email, subject, and message fields', () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>
    );

    const submitBtn = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a subject/i)).toBeInTheDocument();
    expect(screen.getByText(/please write at least 10 characters/i)).toBeInTheDocument();
  });

  it('submits valid form data to Web3Forms and displays success message', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByLabelText(/your email/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/subject/i), {
      target: { value: '2027 Software Engineering Internship' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Hello Sahil, reaching out about an internship role.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/message sent/i);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({ method: 'POST' })
    );

    vi.unstubAllGlobals();
  });
});
