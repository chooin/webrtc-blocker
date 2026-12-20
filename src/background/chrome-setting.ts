/**
 * Chrome callback API 的最小接口。Chrome API 失败时不会把异常抛给调用方，
 * 而是只在 callback 执行期间暴露 runtime.lastError，所以必须在 callback 里读取它。
 */
export interface ChromeSettingLike {
  set(details: { value: string }, callback: () => void): void;
}

export interface RuntimeLastErrorLike {
  lastError?: { message?: string };
}

export function setChromeSetting(
  setting: ChromeSettingLike,
  runtime: RuntimeLastErrorLike,
  details: { value: string },
): Promise<void> {
  return new Promise((resolve, reject) => {
    setting.set(details, () => {
      const lastError = runtime.lastError;
      if (lastError !== undefined) {
        reject(new Error(lastError.message || 'Chrome API 调用失败'));
        return;
      }
      resolve();
    });
  });
}
