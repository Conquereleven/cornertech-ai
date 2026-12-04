import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConnectReview } from './ConnectReview';

describe('3L synthetic reviewer replay', () => {
  it('presents the two recorded use cases without messaging, model or purchase calls', () => {
    const network = vi.spyOn(globalThis, 'fetch');
    const view = render(<ConnectReview />);
    try {
      expect(screen.getByRole('heading', { name: /3L Dubai/ })).toBeTruthy();
      expect(screen.queryByText(/minimum 1/)).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Replay the suggested response' }));
      expect(screen.getByText(/Mini Orejas \(minimum 1\).*Mini Pan de Muerto \(minimum 6\)/)).toBeTruthy();
      expect(screen.getByText('Draft for staff review · not sent')).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: 'Item not in the catalog' }));
      expect(screen.queryByText('Draft for staff review · not sent')).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Replay the suggested response' }));
      expect(screen.getByText('Staff handoff · no price or order')).toBeTruthy();
      expect(screen.queryByText(/minimum 1/)).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Reset this case' }));
      expect(screen.queryByText('Staff handoff · no price or order')).toBeNull();
      expect(view.container.querySelector('form, input, iframe, a, img, video, [href], [action]')).toBeNull();
      expect(network).not.toHaveBeenCalled();
    } finally {
      network.mockRestore();
    }
  });
});
