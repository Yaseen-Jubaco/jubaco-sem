<script setup lang="ts">
import { categories } from '~/data/company'
const localePath = useLocalePath(); const switchLocalePath = useSwitchLocalePath(); const { locale, locales, setLocale } = useI18n(); const route = useRoute()
const { data: cmsCategories } = await useSemCategories()
const { data: prods } = await useProducts()
const categoryImage = (slug:string) => prods.value.find((p:any)=>p.category_slug===slug)?.images?.find((i:any)=>i.role!==`logo`)?.url || prods.value.find((p:any)=>p.category_slug===slug)?.images?.[0]?.url
const menuCategories = computed(() => cmsCategories.value.length ? cmsCategories.value : categories.map(c => ({ category_slug:c.slug, category:null as string|null })))
const scrolled = ref(false), menu = ref<null|'products'>(null), mobile = ref(false), desktop = ref(true)
const links = ['about','products','industries','parts','services','news','contact']
const href = (k:string) => ({ about:'/about', products:'/products', industries:'/industries', parts:'/parts', services:'/services/support', news:'/news', contact:'/contact' } as any)[k]
const close = () => { menu.value = null; mobile.value = false }
let desktopMediaQuery: MediaQueryList | null = null
const onDesktopChange = (event: MediaQueryListEvent) => {
  desktop.value = event.matches
  close()
}
const syncDesktopMode = () => {
  if (!import.meta.client) return
  desktopMediaQuery?.removeEventListener('change', onDesktopChange)
  const minimumWidth = locale.value === 'ar' ? 1280 : 1440
  desktopMediaQuery = matchMedia(`(min-width:${minimumWidth}px)`)
  desktop.value = desktopMediaQuery.matches
  if (!desktop.value) close()
  desktopMediaQuery.addEventListener('change', onDesktopChange)
}
watch(locale, syncDesktopMode)
watch(mobile, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
})
onMounted(() => {
  const onScroll = () => (scrolled.value = scrollY > 24); onScroll(); addEventListener('scroll', onScroll, { passive: true })
  syncDesktopMode()
  addEventListener('keydown', e => e.key === 'Escape' && close())
})
onBeforeUnmount(() => {
  desktopMediaQuery?.removeEventListener('change', onDesktopChange)
  if (import.meta.client) document.body.style.overflow = ''
})
watch(() => route.fullPath, close)
const other = computed(() => (locales.value as any[]).find(l => l.code !== locale.value))
const changeLocale = async () => {
  if (!other.value) return
  const target = switchLocalePath(other.value.code)
  await setLocale(other.value.code)
  if (target) await navigateTo(target)
}
</script>
<template>
  <header class="hdr" :class="scrolled ? 'hdr--scrolled' : 'hdr--top'" @mouseleave="menu = null">
    <div class="wrap bar">
      <NuxtLink :to="localePath('/')" :aria-label="$t('nav.home')"><!-- logo version and background always change together -->
        <DealerMark :border-version="!scrolled"/></NuxtLink>
      <nav v-if="desktop" :aria-label="$t('nav.primary')" class="nav">
        <NuxtLink v-for="k in links" :key="k" :to="localePath(href(k))" class="lnk" active-class="on"
          :aria-expanded="k==='products' ? menu==='products' : undefined" @mouseenter="menu = k==='products' ? 'products' : null"
          @focus="menu = k==='products' ? 'products' : null">{{ $t(`nav.${k}`) }}</NuxtLink>
      </nav>
      <div class="util">
        <BaseButton v-if="desktop" :to="localePath('/request-a-quote')" class="q">{{ $t('cta.quote') }}</BaseButton>
        <button v-if="other" type="button" class="sw" :hreflang="other.code" @click="changeLocale">{{ other.name }}</button>
        <a class="sw" :href="`https://wa.me/${'963943633308'}`" aria-label="WhatsApp">WA</a>
        <button v-if="!desktop" class="menu-toggle" type="button" :aria-expanded="mobile" aria-controls="mm" :aria-label="$t('nav.menu')" @click="mobile = true">
          <span/><span/><span/>
        </button>
      </div>
    </div>
    <Transition name="mega">
      <div v-if="desktop && menu==='products'" class="mega on-dark" @focusout.self="menu=null">
        <div class="wrap mgrid">
          <div class="intro"><p>{{ $t('mega.intro') }}</p><NuxtLink :to="localePath('/sem')">{{ $t('mega.aboutSem') }}</NuxtLink><br/>
            <NuxtLink :to="localePath('/products')">{{ $t('mega.viewAll') }}</NuxtLink></div>
          <NuxtLink v-for="c in menuCategories" :key="c.category_slug || c.slug" :to="localePath(`/products/${c.category_slug || c.slug}`)" class="mi">
            <PhotoPh :label="c.category || c.slug" :src="categoryImage(c.category_slug || c.slug)" ratio="4/3"/><b>{{ c.category || $t(`cat.${(categories.find(x=>x.slug===c.slug)||{}).key}.name`) }}</b></NuxtLink>
        </div>
      </div>
    </Transition>
    <Teleport to="body">
      <Transition name="drawer">
        <div v-if="!desktop && mobile" id="mm" class="mobile-drawer" role="dialog" aria-modal="true" :aria-label="$t('nav.primary')">
          <div class="drawer-inner">
            <div class="drawer-header">
              <NuxtLink :to="localePath('/')" :aria-label="$t('nav.home')" @click="close"><DealerMark/></NuxtLink>
              <button class="drawer-close" type="button" :aria-label="$t('nav.close')" @click="close">×</button>
            </div>
            <nav class="drawer-nav" :aria-label="$t('nav.primary')">
              <details v-for="k in links" :key="k">
                <summary @click="k==='products' ? undefined : close()">
                  <NuxtLink v-if="k!=='products'" :to="localePath(href(k))" @click="close">{{ $t(`nav.${k}`) }}</NuxtLink>
                  <span v-else>{{ $t('nav.products') }}</span>
                  <span v-if="k==='products'" class="drawer-caret" aria-hidden="true">▾</span>
                </summary>
                <div v-if="k==='products'" class="drawer-children">
                  <NuxtLink v-for="c in menuCategories" :key="c.category_slug || c.slug" :to="localePath(`/products/${c.category_slug || c.slug}`)" @click="close">{{ c.category || $t(`cat.${(categories.find(x=>x.slug===c.slug)||{}).key}.name`) }}</NuxtLink>
                  <NuxtLink :to="localePath('/sem')" @click="close">{{ $t('mega.aboutSem') }}</NuxtLink>
                </div>
              </details>
            </nav>
            <div class="drawer-actions">
              <BaseButton :to="localePath('/request-a-quote')" @click="close">{{ $t('cta.quote') }}</BaseButton>
              <a class="drawer-phone" :href="`https://wa.me/${'963943633308'}`">{{ $t('cta.whatsapp') }}</a>
            </div>
            <div class="drawer-footer">
              <button v-if="other" type="button" class="drawer-language" @click="changeLocale">{{ other.name }}</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>
<style scoped>
.hdr{position:sticky;top:0;z-index:50;padding-top:env(safe-area-inset-top,0px);transition:background var(--dur-ui) var(--ease-std),color var(--dur-ui)}
.hdr--top{background:var(--sem-blue);color:#fff} .hdr--scrolled{background:#fff;color:var(--deep-navy);border-bottom:1px solid var(--line-light)}
.bar{display:flex;align-items:center;gap:16px;min-height:72px} .nav{display:flex;gap:2px;margin-inline:auto;min-width:0}
.lnk{position:relative;padding:12px 8px;text-decoration:none;font:600 13px/1 var(--f-sans);white-space:nowrap}
.lnk::after{content:'';position:absolute;inset-inline:12px;bottom:4px;height:2px;background:var(--sem-yellow);scale:0 1;transition:scale var(--dur-ui) var(--ease-out)}
.hdr--scrolled .lnk::after{background:var(--sem-blue)} .lnk.on::after,.lnk:hover::after{scale:1 1}
.util{display:flex;gap:8px;align-items:center;margin-inline-start:auto} .nav+.util{margin-inline-start:0}
.sw{min-height:44px;min-width:44px;display:grid;place-content:center;padding-inline:12px;border:1px solid currentColor;border-radius:var(--radius);background:none;color:inherit;font:600 13px/1.25 var(--f-sans);white-space:nowrap;text-decoration:none;cursor:pointer}
.mega{position:absolute;inset-inline:0;top:100%;border-top:1px solid var(--line-dark);box-shadow:0 24px 48px rgb(0 0 0/.35)}
.mgrid{display:grid;grid-template-columns:1.2fr repeat(4,1fr);gap:24px;padding-block:32px}
.mi{text-decoration:none;display:grid;gap:6px} .mph{aspect-ratio:4/3;background:#2a3542;display:grid;place-content:center;font:600 10px var(--f-sans);transition:scale var(--dur-ui) var(--ease-out)} .mi:hover .mph{scale:1.03}
.mi span{opacity:.75;font-size:14px} .intro a{color:var(--sem-yellow)} .intro p{margin-bottom:16px;opacity:.85}
.menu-toggle{width:44px;height:44px;display:grid;align-content:center;justify-content:center;gap:5px;border:1px solid currentColor;border-radius:var(--radius);background:transparent;color:inherit;cursor:pointer}
.menu-toggle span{display:block;width:20px;height:2px;background:currentColor}
.mobile-drawer{position:fixed;inset:0;z-index:200;overflow-y:auto;background:#fff;color:var(--deep-navy)}
.drawer-inner{min-height:100%;padding:24px var(--pad-x) 32px}
.drawer-header{height:72px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line-light);margin-bottom:20px}
.drawer-header a{text-decoration:none}
.drawer-close{width:44px;height:44px;border:1px solid var(--line-light);border-radius:var(--radius);background:#fff;color:var(--deep-navy);font-size:28px;line-height:1;cursor:pointer}
.drawer-nav details{border-bottom:1px solid var(--line-light)}
.drawer-nav summary{list-style:none;min-height:64px;padding:16px 4px;display:flex;align-items:center;justify-content:space-between;font:700 20px/1.25 var(--f-sans);text-transform:uppercase;cursor:pointer}
.drawer-nav summary::-webkit-details-marker{display:none}
.drawer-nav summary a{flex:1;text-decoration:none;color:inherit}
.drawer-nav details[open] summary{color:var(--sem-blue)}
.drawer-caret{font-size:16px;transition:transform var(--dur-ui) var(--ease-std)}
.drawer-nav details[open] .drawer-caret{transform:rotate(180deg)}
.drawer-children{display:grid;padding:4px 16px 16px;border-inline-start:3px solid var(--sem-yellow)}
.drawer-children a{padding:12px 8px;text-decoration:none;font:600 16px/1.35 var(--f-sans);border-bottom:1px solid var(--line-light)}
.drawer-actions{display:grid;gap:12px;margin-top:28px}
.drawer-actions .btn{width:100%;justify-content:center}
.drawer-phone{min-height:48px;display:grid;place-content:center;border:1px solid var(--sem-blue);border-radius:var(--radius);text-decoration:none;font-weight:600}
.drawer-footer{display:flex;align-items:center;gap:12px;margin-top:24px;padding-top:24px;border-top:1px solid var(--line-light)}
.drawer-language{min-height:44px;padding-inline:16px;border:1px solid var(--line-light);border-radius:var(--radius);background:#fff;color:var(--deep-navy);font-weight:600;cursor:pointer}
.drawer-enter-active,.drawer-leave-active{transition:opacity var(--dur-ui) var(--ease-std)}
.drawer-enter-from,.drawer-leave-to{opacity:0}
.mega-enter-active,.mega-leave-active{transition:opacity var(--dur-ui) var(--ease-std),translate var(--dur-ui) var(--ease-out)}
.mega-enter-from,.mega-leave-to{opacity:0;translate:0 -8px}
</style>
