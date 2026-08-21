/** 'gooner' namespace dictionaries (the toggle, wallpaper, quality, and grass rows' copy). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'gooner.title': '绅士主题',
  'gooner.on': '已入洞',
  'gooner.off': '已出洞',
  'gooner.opacity': '洞穴调光',
  'gooner.grass': '摸摸草',
  'gooner.wallpaper.title': '老婆壁纸',
  'gooner.wallpaper.waifu': '老婆轮盘',
  'gooner.wallpaper.gradient': '樱花渐变',
  'gooner.wallpaper.custom': '自定义链接',
  'gooner.wallpaper.off': '关闭',
  'gooner.wallpaper.url': '图片链接',
  'gooner.wallpaper.next': '下一位老婆',
  'gooner.quality.title': 'UwU 特效',
  'gooner.quality.full': '全力',
  'gooner.quality.lite': '省电',
  'gooner.quality.off': '关闭',
  'gooner.streak': '沉迷时长',
  'gooner.grass.overlay': '去摸草吧！',
} satisfies Record<string, string>

/** The gooner namespace key union. */
export type GoonerKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'gooner.title': 'Gooner theme',
  'gooner.on': 'In the cave',
  'gooner.off': 'Touching grass',
  'gooner.opacity': 'Goon cave dimmer',
  'gooner.grass': 'Touch grass',
  'gooner.wallpaper.title': 'Waifu wallpaper',
  'gooner.wallpaper.waifu': 'Waifu roulette',
  'gooner.wallpaper.gradient': 'Sakura gradient',
  'gooner.wallpaper.custom': 'Custom URL',
  'gooner.wallpaper.off': 'Off',
  'gooner.wallpaper.url': 'Image URL',
  'gooner.wallpaper.next': 'Next waifu',
  'gooner.quality.title': 'UwU effects',
  'gooner.quality.full': 'Full send',
  'gooner.quality.lite': 'Edging',
  'gooner.quality.off': 'Off',
  'gooner.streak': 'Gooning for',
  'gooner.grass.overlay': 'GO TOUCH GRASS',
} satisfies Record<GoonerKey, string>
