function createMenuCardElement(item) {
  const card = document.createElement('li');
  card.className = 'menu-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'menu-card__image';

  const image = document.createElement('img');
  image.src = item.image;
  image.alt = item.name;
  image.loading = 'lazy';
  image.width = 300;
  image.height = 300;

  imageWrap.appendChild(image);

  const name = document.createElement('p');
  name.className = 'menu-card__name';
  name.textContent = item.name;

  card.append(imageWrap, name);

  return card;
}
