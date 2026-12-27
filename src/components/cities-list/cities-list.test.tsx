import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CitiesList from './cities-list';

describe('CitiesList', () => {
  it('должен вызывать onCityChange при клике на город', () => {
    const onCityChange = vi.fn();
    render(
      <BrowserRouter>
        <CitiesList currentCity="Paris" onCityChange={onCityChange} />
      </BrowserRouter>
    );

    const amsterdamLink = screen.getByText('Amsterdam');
    fireEvent.click(amsterdamLink);

    expect(onCityChange).toHaveBeenCalledWith('Amsterdam');
  });

  it('должен подсвечивать активный город классом', () => {
    render(
      <BrowserRouter>
        <CitiesList currentCity="Paris" onCityChange={() => {}} />
      </BrowserRouter>
    );

    const parisSpan = screen.getByText('Paris');
    expect(parisSpan.closest('a')).toHaveClass('tabs__item--active');
  });
});
