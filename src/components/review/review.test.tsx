import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Review from './review';
import { Review as ReviewType } from '../../types';

const mockReview: ReviewType = {
  id: 'r1',
  date: '2019-05-08T14:13:56.569Z',
  user: { name: 'Max', avatarUrl: 'img/avatar-max.jpg', isPro: false },
  comment: 'A quiet cozy and picturesque...',
  rating: 4,
};

describe('Review', () => {
  it('должен отрисовывать данные отзыва', () => {
    render(
      <BrowserRouter>
        <Review review={mockReview} />
      </BrowserRouter>
    );

    expect(screen.getByText(/Max/i)).toBeInTheDocument();
    expect(screen.getByText(/A quiet cozy/i)).toBeInTheDocument();
    expect(screen.getByText(/May 2019/i)).toBeInTheDocument();
  });
});
