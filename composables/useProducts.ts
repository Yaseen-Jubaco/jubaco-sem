// Directus-backed. Empty/unavailable => pages render TBC placeholders.
export const useProducts = () => {
  const { locale } = useI18n()
  return useAsyncData(`products-${locale.value}`, async () => {
    try {
      if (!import.meta.client) return [] as any[]
      const response = await fetch('http://127.0.0.1:8057/items/sem_products?limit=100&filter[status][_eq]=published&filter[locale][_eq]=AME_EN', {
        headers: { Authorization: 'Bearer jubaco-8d6719a4a07c40288001a95b8c787254' }
      })
      if (!response.ok) return []
      const body = await response.json() as {data:any[]}
      return body.data || []
    }
    catch { return [] as any[] }
  }, { server: false, default: () => [] as any[] })
}
