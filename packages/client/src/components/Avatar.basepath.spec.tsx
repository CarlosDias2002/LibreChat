import React from 'react';
import { render, screen } from '@testing-library/react';
import Avatar from './Avatar';

jest.mock('librechat-data-provider', () => ({
  ...jest.requireActual('librechat-data-provider'),
  apiBaseUrl: () => '/prefix',
}));

describe('Avatar base path', () => {
  it.each([
    ['/images/u/a.png?manual=true', '/prefix/images/u/a.png?manual=true'],
    ['https://cdn.example.com/a.png', 'https://cdn.example.com/a.png'],
    ['data:image/png;base64,AAAA', 'data:image/png;base64,AAAA'],
  ])('renders %s as %s', (avatar, expected) => {
    render(<Avatar user={{ id: '1', username: 'u', avatar } as never} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', expected);
  });
});
