import { setChromeSetting } from './chrome-setting';

describe('setChromeSetting', () => {
  it('Chrome callback 成功时 resolve', async () => {
    const setting = {
      set: (_details: { value: string }, callback: () => void) => callback(),
    };
    await expect(setChromeSetting(setting, {}, { value: 'default' })).resolves.toBeUndefined();
  });

  it('读取 callback 期间的 runtime.lastError 并 reject', async () => {
    const runtime: { lastError?: { message?: string } } = {};
    const setting = {
      set: (_details: { value: string }, callback: () => void) => {
        runtime.lastError = { message: '隐私设置被浏览器拒绝' };
        callback();
        delete runtime.lastError;
      },
    };
    await expect(setChromeSetting(setting, runtime, { value: 'default' })).rejects.toThrow(
      '隐私设置被浏览器拒绝',
    );
  });

  it('lastError 没有 message 时也 reject', async () => {
    const runtime: { lastError?: { message?: string } } = { lastError: {} };
    const setting = {
      set: (_details: { value: string }, callback: () => void) => callback(),
    };
    await expect(setChromeSetting(setting, runtime, { value: 'default' })).rejects.toThrow(
      'Chrome API 调用失败',
    );
  });
});
