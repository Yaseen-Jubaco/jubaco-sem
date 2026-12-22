import { createDirectus, rest, staticToken, readItems, readSingleton, createItem } from '@directus/sdk'
export const useDirectus = () => {
  const { directusUrl, directusToken } = useRuntimeConfig().public
  const c = createDirectus(directusUrl).with(rest())
  return directusToken ? c.with(staticToken(directusToken)) : c
}
export { readItems, readSingleton, createItem }
