// Fallback only. The source of truth is the Directus singleton `company`.
export const companyFallback = {
  phone:'+963 943 633 310', whatsapp:'+963 943 633 308', email:'contact@jubacocat.com',
  city:'Damascus, Syria', address:'Deir Al Bahdal Street, Al Mleha, Building 584, Jaramana, Damascus',
  hours:'Saturday–Thursday, 08:00–16:00', dealer_name:null as string|null /* [TBC: official dealer name] */
}
export const categories = [
  { slug:'wheel-loaders', key:'wheelLoaders' }, { slug:'track-type-tractors', key:'trackTypeTractors' },
  { slug:'motor-graders', key:'motorGraders' }, { slug:'soil-compactors', key:'soilCompactors' }]

export const industries=[{k:'construction',cats:['wheel-loaders','track-type-tractors','soil-compactors']},{k:'road',cats:['motor-graders','soil-compactors','track-type-tractors']},{k:'mining',cats:['wheel-loaders','track-type-tractors']},{k:'quarry',cats:['wheel-loaders','track-type-tractors']},{k:'handling',cats:['wheel-loaders']},{k:'industrial',cats:['wheel-loaders','soil-compactors']}]
