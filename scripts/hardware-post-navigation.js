'use strict';

const categoryName = '计算机硬件基础';

hexo.extend.filter.register('template_locals', function (locals) {
  const { page, site } = locals;
  if (!page.__post || !Number.isFinite(page.order)) return locals;

  const category = site.categories.findOne({ name: categoryName });
  if (!category) return locals;

  const posts = category.posts.sort('order').toArray().filter(post =>
    Number.isFinite(post.order) && post.layout && post.layout !== 'false'
  );
  const index = posts.findIndex(post => post._id === page._id);
  if (index === -1) return locals;

  // Kratos-Rebirth swaps Hexo's prev/next links in its article footer.
  const reversed = hexo.config.theme === 'kratos-rebirth';
  page.prev = posts[index + (reversed ? 1 : -1)];
  page.next = posts[index + (reversed ? -1 : 1)];
  return locals;
});
