import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '../App.vue'
import { violationsAccessibilite } from '@/__tests__/accessibilite'

const monter = async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: { template: '<h1>Accueil</h1>' } }] })
  await router.push('/')
  return mount(App, { global: { plugins: [router] }, attachTo: document.body })
}

describe('Page d’accueil : en-tête, contenu et pied de page', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('affiche un en-tête, un contenu principal et un pied de page, avec deux liens d’évitement', async () => {
    const wrapper = await monter()
    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main#contenu').text()).toContain('Accueil')
    expect(wrapper.find('footer#pied-de-page').exists()).toBe(true)
    expect(wrapper.findAll('a.lien-evitement').map((lien) => lien.attributes('href'))).toEqual(['#contenu', '#pied-de-page'])
    wrapper.unmount()
  })

  it('aucune violation d’accessibilité automatique', async () => {
    const wrapper = await monter()
    expect(await violationsAccessibilite(document.body)).toEqual([])
    wrapper.unmount()
  })
})
