// Fallback only. The source of truth is the Directus singleton `company`.
export const companyFallback = {
  phone:'+963 943 633 310', whatsapp:'+963 943 633 308', email:'contact@jubacocat.com',
  city:'Damascus, Syria', address:'Deir Al Bahdal Street, Al Mleha, Building 584, Jaramana, Damascus',
  hours:'Saturday–Thursday, 08:00–16:00', dealer_name:null as string|null /* [TBC: official dealer name] */
}
export const categories = [
  { slug:'wheel-loader', key:'wheelLoaders' }, { slug:'track-type-tractor', key:'trackTypeTractors' },
  { slug:'motor-grader', key:'motorGraders' }, { slug:'soil-compactor', key:'soilCompactors' }]

export const industries=[{k:'construction',cats:['wheel-loader','track-type-tractor','soil-compactor']},{k:'road',cats:['motor-grader','soil-compactor','track-type-tractor']},{k:'mining',cats:['wheel-loader','track-type-tractor']},{k:'quarry',cats:['wheel-loader','track-type-tractor']},{k:'handling',cats:['wheel-loader']},{k:'industrial',cats:['wheel-loader','soil-compactor']}]
