import { getPostBySlug } from '../lib/posts';

describe('getPostBySlug locale selection', () => {
  test('should return English version when .en.mdx exists and locale is en', () => {
    const post = getPostBySlug('daftar-top-youtube', 'en');
    expect(post).not.toBeNull();
    if (post) {
      expect(post.lang).toBe('en');
    }
  });

  test('should return Indonesian version when locale is id', () => {
    const post = getPostBySlug('daftar-top-youtube', 'id');
    expect(post).not.toBeNull();
    if (post) {
      expect(post.lang).toBe('id');
    }
  });
});
