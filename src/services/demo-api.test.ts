import axios from 'axios';
import { adapter } from './demo-api';

const api = axios.create({ adapter });
beforeEach(() => localStorage.clear());

describe('demoAdapter', () => {
  it('validates coupons and saves a local order', async () => {
    expect((await api.post('/coupons', { coupon: 'camera10' })).data).toBe(10);
    await expect(api.post('/coupons', { coupon: 'invalid' })).rejects.toThrow();
    await expect(api.post('/orders', { camerasIds: [] })).rejects.toThrow();
    await api.post('/orders', { camerasIds: [1, 1], coupon: 'camera10' });
    expect(JSON.parse(localStorage.getItem('camera-demo-last-order') || '{}')).toMatchObject({ camerasIds: [1, 1], coupon: 'camera10' });
  });
  it('persists reviews and rejects a failed storage write', async () => {
    await api.post('/reviews', { cameraId: 1, userName: 'Guest', rating: 5, advantage: 'Clear controls', disadvantage: 'Sample only', review: 'A review for this learning demonstration.' });
    expect((await api.get('/cameras/1/reviews')).data).toHaveLength(1);
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage full');
    });
    await expect(api.post('/orders', { camerasIds: [1] })).rejects.toThrow('Storage full');
    write.mockRestore();
  });
});
