import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { resetAnalyticsForTests } from '../analytics';
import { SettingsPage } from './SettingsPage';

describe('SettingsPage', () => {
  beforeEach(() => {
    resetAnalyticsForTests();
    window.history.pushState({}, '', '/settings');
  });

  it('starts on for a fresh player and persists both choices', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SettingsPage />
      </MemoryRouter>,
    );
    const toggle = screen.getByTestId('analytics-toggle');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('On')).toBeInTheDocument();
    expect(localStorage.getItem('analytics_enabled')).toBeNull();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(localStorage.getItem('analytics_enabled')).toBe('0');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem('analytics_enabled')).toBe('1');
    expect(localStorage.getItem('analytics_events')).toContain('session_start');
    expect(document.cookie).toBe('');
  });
});
