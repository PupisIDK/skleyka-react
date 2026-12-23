// Храним уменьшенную копию, чтобы снимок открывался после перезагрузки и без сети.
export async function preparePhoto(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Подойдут фотографии JPEG, PNG или WebP.');
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    // Уменьшаю длинную сторону до 960 пикселей. Маленькие фото не растягиваю.
    const scale = Math.min(1, 960 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    const photoHash = Array.from(new Uint8Array(digest), (b) =>
      b.toString(16).padStart(2, '0'),
    ).join('');
    return { photo: canvas.toDataURL('image/webp', 0.79), photoHash };
  } catch {
    throw new Error('Не удалось прочитать снимок. Выберите другой файл.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
