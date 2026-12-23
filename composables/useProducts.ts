export const useProducts = () => {
  const { locale } = useI18n()
  return useFetch('/api/catalog/products', { key: `products-${locale.value}`, server: true })
}
