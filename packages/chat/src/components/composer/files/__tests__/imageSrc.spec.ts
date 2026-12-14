import { apiBaseUrl } from 'librechat-data-provider';
import { toImageSrc } from '../imageSrc';

jest.mock('librechat-data-provider', () => ({
  ...jest.requireActual('librechat-data-provider'),
  apiBaseUrl: jest.fn(),
}));

const mockedBase = apiBaseUrl as jest.MockedFunction<typeof apiBaseUrl>;

describe('toImageSrc', () => {
  it('prefixes stored image paths with the deployment base path', () => {
    mockedBase.mockReturnValue('/sub');
    expect(toImageSrc('/images/u1/a.png')).toBe('/sub/images/u1/a.png');
    expect(toImageSrc('/images/u1/a.png?manual=true')).toBe('/sub/images/u1/a.png?manual=true');
  });

  it('leaves paths that already have the prefix and non-stored sources untouched', () => {
    mockedBase.mockReturnValue('/sub');
    expect(toImageSrc('/sub/images/u1/a.png')).toBe('/sub/images/u1/a.png');
    expect(toImageSrc('https://cdn.example/images/a.png')).toBe('https://cdn.example/images/a.png');
    expect(toImageSrc('blob:http://localhost/abc')).toBe('blob:http://localhost/abc');
    expect(toImageSrc('data:image/png;base64,AAAA')).toBe('data:image/png;base64,AAAA');
    expect(toImageSrc('')).toBe('');
  });

  it('is a no-op at a root deployment', () => {
    mockedBase.mockReturnValue('');
    expect(toImageSrc('/images/u1/a.png')).toBe('/images/u1/a.png');
  });
});
