import cameras from './demo-cameras.json';
import { demoAdapter, readSaved, save } from './demo-storage';
import { ReviewType } from '../types/types';

const key = 'camera-demo-';
export const adapter = demoAdapter((url, method, body) => {
  const [, route, id, action] = url.split('/');
  const reviews = readSaved<ReviewType[]>(`${key}reviews`, []);
  if (route === 'promo') {
    return cameras.slice(0, 3).map((camera) => ({ ...camera, previewImg: 'img/content/banner-bg.jpg', previewImg2x: 'img/content/banner-bg@2x.jpg', previewImgWebp: 'img/content/banner-bg.webp', previewImgWebp2x: 'img/content/banner-bg@2x.webp' }));
  }
  if (route === 'cameras') {
    if (!id) {
      return cameras.map((camera) => ({ ...camera, reviewCount: reviews.filter((review) => review.cameraId === camera.id).length }));
    }
    const camera = cameras.find((item) => item.id === Number(id));
    if (!camera) {
      throw new Error('Камера не найдена');
    }
    if (action === 'similar') {
      return cameras.filter((item) => item.id !== camera.id && item.category === camera.category).slice(0, 4);
    }
    if (action === 'reviews') {
      return reviews.filter((review) => review.cameraId === camera.id);
    }
    return camera;
  }
  if (route === 'reviews' && method === 'post') {
    if (!cameras.some((camera) => camera.id === Number(body.cameraId)) || Number(body.rating) < 1 || Number(body.rating) > 5 || !String(body.userName || '').trim()) {
      throw new Error('Проверьте отзыв');
    }
    const review = { ...body, id: crypto.randomUUID(), createAt: new Date().toISOString() };
    save(`${key}reviews`, [...reviews, review]);
    return review;
  }
  if (route === 'coupons') {
    const discount = { camera10: 10, camera15: 15, camera20: 20 }[String(body.coupon)];
    if (!discount) {
      throw new Error('Промокод неверный');
    }
    return discount;
  }
  if (route === 'orders' && method === 'post') {
    if (!Array.isArray(body.camerasIds) || body.camerasIds.length === 0 || !body.camerasIds.every((cameraId) => cameras.some((camera) => camera.id === cameraId))) {
      throw new Error('Корзина пуста или содержит неизвестную камеру');
    }
    save(`${key}last-order`, { ...body, createdAt: new Date().toISOString() });
    return {};
  }
  throw new Error('Неизвестный запрос демонстрации');
});
