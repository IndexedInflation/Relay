import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = path.dirname(fileURLToPath(import.meta.url))
const app = readFileSync(path.join(here, 'App.tsx'), 'utf8')
const shell = readFileSync(path.join(here, 'mac.css'),'utf8')

describe('Relay window',()=>{
 it('keeps the old chat URL safe without bundling the chat page',()=>{
   expect(app).not.toContain('PlaygroundPage')
   expect(app).toMatch(/path="\/playground"\s+element=\{<Navigate to="\/" replace/)
 })
 it('keeps direct links for the main tasks',()=>{
   for (const route of ['/providers','/limits','/connect','/compare','/analytics','/history','/tools']){
     expect(app).toContain('path="'+route+'"')
     expect(app).toContain("'"+route+"'")
   }
 })
 it('keeps diagnostic logs distinct from saved requests',()=>{
   expect(app).toContain('path="/logs" element={<LogsPage />}')
   expect(app).toContain('path="/history" element={<RequestHistory />}')
 })
 it('permits document scrolling and reserves space for the Mac window controls',()=>{
   expect(shell).toMatch(/\.mac-shell\s*\{[^}]+min-height:\s*100dvh/)
   expect(shell).toMatch(/\.desktop-mac \.mac-bar\s*\{[^}]+padding-left:\s*82px/)
   expect(shell).toContain('-webkit-app-region: no-drag')
 })
})
