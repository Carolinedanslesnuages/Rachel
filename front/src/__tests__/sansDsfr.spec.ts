import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const racineFront = join(import.meta.dirname, '..', '..')
const motifDsfr = /dsfr|\bfr-[a-z]/

const fichiersDeCode = (dossier: string): string[] =>
  readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom)
    if (statSync(chemin).isDirectory()) return nom === '__tests__' ? [] : fichiersDeCode(chemin)
    return /\.(vue|ts|css)$/.test(nom) ? [chemin] : []
  })

describe('Apparence libre : le projet n’utilise plus le DSFR', () => {
  it('aucune trace du DSFR dans le code de l’interface', () => {
    const fichiersAvecDsfr = [...fichiersDeCode(join(racineFront, 'src')), join(racineFront, 'vite.config.ts')].filter((fichier) =>
      motifDsfr.test(readFileSync(fichier, 'utf8')),
    )
    expect(fichiersAvecDsfr).toEqual([])
  })

  it('aucune bibliothèque DSFR dans les dépendances', () => {
    const dependances = readFileSync(join(racineFront, 'package.json'), 'utf8')
    expect(dependances).not.toMatch(/dsfr/i)
  })
})
