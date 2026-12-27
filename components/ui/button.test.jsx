import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('renders its label', () => { render(<Button>Save task</Button>); expect(screen.getByRole('button', { name: 'Save task' })).toBeInTheDocument(); });
  it('calls onClick when pressed', async () => { const user = userEvent.setup(); const onClick = vi.fn(); render(<Button onClick={onClick}>Create</Button>); await user.click(screen.getByRole('button', { name: 'Create' })); expect(onClick).toHaveBeenCalledOnce(); });
});
