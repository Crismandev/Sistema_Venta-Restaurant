export function categorySlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function cssAttr(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

/** Radio-driven category filter. No JavaScript. Default "Todos" shows every card. */
export function categoryFilterCss(categories: string[]): string {
  const rules: string[] = [];
  const active = (id: string) => `#menu-root #${id}:checked ~ .category-filters label[for="${id}"] {
  background-color: #ffb300;
  color: #101010;
  border-color: #ffb300;
}
#menu-root #${id}:focus-visible ~ .category-filters label[for="${id}"] {
  outline: 2px solid #ffb300;
  outline-offset: 3px;
}`;

  rules.push(active('cat-todos'));
  for (const category of categories) {
    const id = `cat-${categorySlug(category)}`;
    const name = cssAttr(category);
    rules.push(active(id));
    rules.push(`#menu-root #${id}:checked ~ .product-grid .product-card:not([data-category="${name}"]) {
  display: none;
}`);
  }
  return rules.join('\n');
}
