/**
 * Initialize a breed page. This function populates the grooming style
 * dropdown and renders the corresponding images when the user selects
 * different styles.
 *
 * @param {string} breedName Human‑readable breed name (for alt text)
 * @param {{name: string, description?: string, images: string[]}[]} styles
 */
function initializePage(breedName, styles) {
  const select = document.getElementById('style-select');
  const gallery = document.getElementById('image-gallery');

  // Populate the select element with style names
  select.innerHTML = '';
  styles.forEach((style, idx) => {
    const option = document.createElement('option');
    option.value = style.name;
    option.textContent = style.name;
    if (idx === 0) option.selected = true;
    select.appendChild(option);
  });

  /**
   * Render the images associated with the chosen style.
   * @param {string} styleName
   */
  function renderImages(styleName) {
    // Find the style object
    const styleObj = styles.find(s => s.name === styleName);
    if (!styleObj) return;
    // Clear existing images
    gallery.innerHTML = '';
    // Create image elements for each URL
    styleObj.images.forEach(url => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = `${breedName} – ${styleObj.name}`;
      gallery.appendChild(img);
    });
  }

  // Attach change listener
  select.addEventListener('change', () => {
    renderImages(select.value);
  });

  // Render initial images for the first style
  if (styles.length > 0) {
    renderImages(styles[0].name);
  }
}