import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ReviewsList from './reviews-list';
import { Review as ReviewType } from '../../types';

const mockReview: ReviewType = {
  id: 'r1',
  date: '2019-05-08T14:13:56.569Z',
  user: { name: 'Max', avatarUrl: 'img/avatar-max.jpg', isPro: false },
  comment: 'A quiet cozy and picturesque...',
  rating: 4,
};

describe('ReviewsList', () => {
  it('должен отрисовывать список отзывов и их количество', () => {
    render(<ReviewsList reviews={[mockReview, { ...mockReview, id: 'r2' }]} />);

    expect(screen.getByText(/Reviews/i)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getAllByText(/Max/i)).toHaveLength(2);
  });
});
