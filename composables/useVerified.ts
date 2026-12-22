// Content states: hidden -> placeholder -> shown. Only `verified === true` reaches "shown".
export const verifiedField = <T>(rec: any, f: string): { state:'shown'|'placeholder'|'hidden'; value?: T } =>
  rec?.verified?.[f] === true && rec[f] != null ? { state:'shown', value: rec[f] } : rec?.show_placeholder?.[f] ? { state:'placeholder' } : { state:'hidden' }
