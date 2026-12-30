// Website menu overlay managed in Admin (public setting: website.menus).
// Everything here is defensive: absent, malformed or unreachable config must
// leave the built-in menus exactly as they are.
export const EMPTY_MENU_CONFIG = { hiddenUrls: [], items: {}, customItems: [], hiddenPages: [] }

function cleanUrl(value) {
  if (typeof value !== 'string') return ''
  const url = value.trim()
  if (!url) return ''
  if (url.startsWith('/') && !url.startsWith('//')) return url.length > 1 ? url.replace(/\/$/, '') : url
  if (/^(https?:\/\/|mailto:|tel:)/i.test(url)) return url
  return ''
}

export function normalizeMenuConfig(raw) {
  let value = raw
  if (typeof value === 'string') { try { value = JSON.parse(value) } catch { value = null } }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...EMPTY_MENU_CONFIG }
  const hiddenUrls = Array.isArray(value.hiddenUrls) ? value.hiddenUrls.map(cleanUrl).filter(Boolean) : []
  const hiddenPages = Array.isArray(value.hiddenPages) ? value.hiddenPages.map(cleanUrl).filter(Boolean) : []
  const items = {}
  if (value.items && typeof value.items === 'object' && !Array.isArray(value.items)) {
    for (const [key, item] of Object.entries(value.items)) {
      if (!item || typeof item !== 'object') continue
      items[key] = {
        visible: item.visible !== false,
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : undefined,
        labelEn: typeof item.labelEn === 'string' ? item.labelEn.trim() : '',
        labelBn: typeof item.labelBn === 'string' ? item.labelBn.trim() : '',
      }
    }
  }
  const customItems = Array.isArray(value.customItems) ? value.customItems.map((item, index) => {
    if (!item || typeof item !== 'object') return null
    const url = cleanUrl(item.url)
    const labelEn = typeof item.labelEn === 'string' ? item.labelEn.trim() : ''
    if (!url || !labelEn || typeof item.location !== 'string') return null
    return {
      id: typeof item.id === 'string' && item.id ? item.id : `custom-${index}`,
      location: item.location,
      labelEn,
      labelBn: typeof item.labelBn === 'string' ? item.labelBn.trim() : '',
      url,
      visible: item.visible !== false,
      order: Number.isFinite(Number(item.order)) ? Number(item.order) : 999,
    }
  }).filter(Boolean) : []
  return { hiddenUrls, items, customItems, hiddenPages }
}

export function isExternalUrl(url) { return /^(https?:\/\/|mailto:|tel:)/i.test(url || '') }

function matchesHidden(url, hidden) {
  const clean = cleanUrl(url)
  if (!clean || isExternalUrl(clean)) return false
  return hidden.some((entry) => entry === '/' ? clean === '/' : clean === entry || clean.startsWith(entry + '/'))
}

export function isMenuUrlHidden(config, url) {
  const cfg = config || EMPTY_MENU_CONFIG
  return matchesHidden(url, cfg.hiddenUrls || []) || matchesHidden(url, cfg.hiddenPages || [])
}

export function isPageHidden(config, path) {
  const cfg = config || EMPTY_MENU_CONFIG
  return matchesHidden(path, cfg.hiddenPages || [])
}

// Apply visibility, label overrides and ordering to a list of default items
// ({ to, title, ... }) for one menu location, then merge visible custom items
// for that location. Default items keep their icon/description/design fields.
export function applyMenuItems(config, location, defaults, lang, { includeCustom = true } = {}) {
  const cfg = config || EMPTY_MENU_CONFIG
  const mapped = (defaults || []).map((item, index) => {
    const override = cfg.items?.[`${location}:${item.menuId || item.to}`] || {}
    const label = lang === 'bn' ? override.labelBn : override.labelEn
    return {
      ...item,
      title: label || item.title,
      _order: override.order !== undefined ? override.order : (index + 1) * 10,
      _visible: override.visible !== false && !isMenuUrlHidden(cfg, item.to),
      _index: index,
    }
  }).filter((item) => item._visible)
  const custom = includeCustom ? (cfg.customItems || [])
    .filter((item) => item.location === location && item.visible && !isMenuUrlHidden(cfg, item.url))
    .map((item, index) => ({
      to: item.url,
      title: lang === 'bn' && item.labelBn ? item.labelBn : item.labelEn,
      icon: 'link',
      desc: '',
      custom: true,
      _order: item.order,
      _index: 1000 + index,
    })) : []
  return [...mapped, ...custom]
    .sort((a, b) => a._order - b._order || a._index - b._index)
    .map(({ _order, _visible, _index, ...item }) => item)
}
