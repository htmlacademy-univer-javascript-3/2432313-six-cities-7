import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SortingOptions from './sorting-options';

describe('SortingOptions', () => {
  it('должен вызывать onSortingChange при клике на опцию', () => {
    const onSortingChange = vi.fn();
    render(
      <SortingOptions currentSorting="Popular" onSortingChange={onSortingChange} />
    );

    const option = screen.getByText('Price: low to high');
    fireEvent.click(option);

    expect(onSortingChange).toHaveBeenCalledWith('Price: low to high');
  });

  it('должен отображать 4 варианта сортировки', () => {
    render(
      <SortingOptions currentSorting="Popular" onSortingChange={() => {}} />
    );

    const options = document.querySelectorAll('.places__option');
    expect(options).toHaveLength(4);
  });
});
