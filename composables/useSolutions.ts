export const useSolutions = () => {
  const { locale } = useI18n()
  return useFetch('/api/catalog/solutions', { key: `solutions-${locale.value}`, server: true })
}
