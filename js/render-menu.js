function renderMenuSection(categoryKey) {
  const category = menuData[categoryKey];
  if (!category) return;

  const titleEl = document.getElementById('menu-section-title');
  const listEl = document.getElementById('menu-grid-list');
  if (!titleEl || !listEl) return;

  titleEl.textContent = category.title;

  const fragment = document.createDocumentFragment();
  category.items.forEach((item) => {
    fragment.appendChild(createMenuCardElement(item));
  });
  listEl.replaceChildren(fragment);
}

renderMenuSection('coldbrew');
