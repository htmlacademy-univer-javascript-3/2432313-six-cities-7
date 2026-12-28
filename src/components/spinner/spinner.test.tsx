import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import Spinner from './spinner';

describe('Spinner', () => {
  it('должен отрисовываться без ошибок', () => {
    const { container } = render(<Spinner />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
