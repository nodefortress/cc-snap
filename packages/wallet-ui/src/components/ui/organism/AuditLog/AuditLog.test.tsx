import { ThemeProvider } from 'styled-components';
import { render, screen } from '@testing-library/react';
import { theme } from 'theme/default';
import { AuditLogView } from './AuditLog.view';

describe('AuditLogView', () => {
  it('renders an empty state when there are no entries', () => {
    render(
      <ThemeProvider theme={theme}>
        <AuditLogView entries={[]} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Audit log')).toBeInTheDocument();
    expect(screen.getByText('No connection activity yet.')).toBeInTheDocument();
    expect(screen.getByText('0 entries')).toBeInTheDocument();
  });

  it('renders and sorts audit entries by timestamp descending', () => {
    render(
      <ThemeProvider theme={theme}>
        <AuditLogView
          entries={[
            {
              id: 'older',
              timestamp: '2025-01-15T10:30:00.000Z',
              method: 'cip103_connect',
              status: 'approved',
              origin: 'https://older.example',
            },
            {
              id: 'newer',
              timestamp: '2025-01-15T10:35:00.000Z',
              method: 'cip103_signMessage',
              status: 'rejected',
              origin: 'https://newer.example',
              accountAddress: '0x123',
            },
          ]}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('2 entries')).toBeInTheDocument();

    const titles = screen.getAllByText(/cip103_/).map((node) => node.textContent);
    expect(titles).toStrictEqual(['cip103_signMessage', 'cip103_connect']);

    expect(screen.getByText('https://newer.example')).toBeInTheDocument();
    expect(screen.getByText('0x123')).toBeInTheDocument();
  });

  it('limits the rendered entries when maxEntries is provided', () => {
    render(
      <ThemeProvider theme={theme}>
        <AuditLogView
          maxEntries={1}
          entries={[
            {
              id: '1',
              timestamp: '2025-01-15T10:30:00.000Z',
              method: 'cip103_connect',
              status: 'approved',
            },
            {
              id: '2',
              timestamp: '2025-01-15T10:35:00.000Z',
              method: 'cip103_disconnect',
              status: 'approved',
            },
          ]}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('1 entries')).toBeInTheDocument();
    expect(screen.getByText('cip103_disconnect')).toBeInTheDocument();
    expect(screen.queryByText('cip103_connect')).not.toBeInTheDocument();
  });
});
