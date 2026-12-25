// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { priceAlertsApi } from '@/lib/api';
import { PriceAlertWidget } from '../PriceAlertWidget';

jest.mock('next-auth/react', () => ({ useSession: jest.fn() }));
jest.mock('next/navigation', () => ({ useRouter: jest.fn() }));
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(),
  useQueryClient: jest.fn(),
}));
jest.mock('@/lib/api', () => ({
  priceAlertsApi: { getAll: jest.fn(), set: jest.fn(), delete: jest.fn() },
}));
jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: { success: jest.fn(), error: jest.fn() },
}));

const mockUseSession = useSession as jest.Mock;
const mockUseRouter = useRouter as jest.Mock;
const mockUseQuery = useQuery as jest.Mock;
const mockUseQueryClient = useQueryClient as jest.Mock;
const mockApi = priceAlertsApi as unknown as {
  getAll: jest.Mock;
  set: jest.Mock;
  delete: jest.Mock;
};
const mockInvalidate = jest.fn();

function deferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function renderWidget(alerts?: Array<{ productId: number; isTriggered: boolean }>) {
  mockUseSession.mockReturnValue({ data: { user: { id: 'u1' } } });
  mockUseRouter.mockReturnValue({ push: jest.fn() });
  mockUseQuery.mockReturnValue({ data: alerts });
  mockInvalidate.mockResolvedValue(undefined);
  mockUseQueryClient.mockReturnValue({ invalidateQueries: mockInvalidate });
  return render(
    <PriceAlertWidget productId={7} basePrice={100} discountPct={0} />,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('PriceAlertWidget duplicate-click guard', () => {
  it('sends one set request on a rapid double click and stays busy through refresh', async () => {
    const pending = deferred<unknown>();
    mockApi.set.mockReturnValue(pending.promise);
    renderWidget(undefined);

    const button = screen.getByRole('button', { name: /alert me/i });
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockApi.set).toHaveBeenCalledTimes(1);
    expect(mockApi.set).toHaveBeenCalledWith(7, 90);
    expect(button).toBeDisabled();

    pending.resolve(undefined);
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        expect.stringContaining('Alert set!'),
      );
    });
    await waitFor(() => {
      expect(button).not.toBeDisabled();
    });
    expect(mockInvalidate).toHaveBeenCalledTimes(1);
  });

  it('keeps alert state on failure, shows the translated error, and allows retry', async () => {
    mockApi.set
      .mockRejectedValueOnce(new Error('network'))
      .mockResolvedValueOnce(undefined);
    renderWidget(undefined);

    const button = screen.getByRole('button', { name: /alert me/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Could not update your price alert. Please try again.',
      );
    });
    expect(mockInvalidate).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /alert me/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /alert me/i }));
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        expect.stringContaining('Alert set!'),
      );
    });
    expect(mockApi.set).toHaveBeenCalledTimes(2);
  });

  it('sends one delete request on a rapid double click', async () => {
    const pending = deferred<unknown>();
    mockApi.delete.mockReturnValue(pending.promise);
    renderWidget([{ productId: 7, isTriggered: false }]);

    const button = screen.getByRole('button', { name: /remove price alert/i });
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockApi.delete).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();

    pending.resolve(undefined);
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith('Price alert removed');
    });
  });
});
