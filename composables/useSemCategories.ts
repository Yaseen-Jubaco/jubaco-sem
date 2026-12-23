export const useSemCategories = () => {
  const { locale } = useI18n()
  return useFetch('/api/catalog/categories', { key: `sem-categories-${locale.value}`, server: true })
}
