import { render, screen } from '@testing-library/react';
import { renderAgentAvatar } from '~/utils/agents';

jest.mock('librechat-data-provider', () => ({
  ...jest.requireActual('librechat-data-provider'),
  apiBaseUrl: () => '/prefix',
}));

jest.mock('~/hooks', () => ({ useLocalize: () => (key: string) => key }));

const cases: Array<[string, string, string]> = [
  ['root-relative upload', '/images/u/a.png?manual=true', '/prefix/images/u/a.png?manual=true'],
  ['absolute https', 'https://cdn.example.com/a.png', 'https://cdn.example.com/a.png'],
  ['data uri', 'data:image/png;base64,AAAA', 'data:image/png;base64,AAAA'],
];

describe('agent avatar src honors the base path', () => {
  it.each(cases)('%s', (_name, input, expected) => {
    render(renderAgentAvatar({ name: 'A', avatar: { filepath: input } } as never));
    expect(screen.getByRole('img')).toHaveAttribute('src', expected);
  });
});
