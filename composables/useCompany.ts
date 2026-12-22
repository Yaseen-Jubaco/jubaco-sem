import { companyFallback } from '~/data/company'
export const useCompany = () => {
  const { locale } = useI18n()
  return useAsyncData(`company-${locale.value}`, async () => {
    try { return { ...companyFallback, ...(await useDirectus().request(readSingleton('company'))) } }
    catch { return companyFallback }
  }, { default: () => companyFallback })
}
