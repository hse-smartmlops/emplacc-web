// Бренд/режим оформления. Задаётся билд-аргом NEXT_PUBLIC_BRAND (инлайнится Next на билде).
// 'hse' → white-label «MyTask» с оформлением ВШЭ; иначе — стандартный MyTask.
export const BRAND = process.env.NEXT_PUBLIC_BRAND === 'hse' ? 'hse' : 'mytask';
export const IS_HSE = BRAND === 'hse';
export const BRAND_NAME = IS_HSE ? 'MyTask' : 'MyTask';
