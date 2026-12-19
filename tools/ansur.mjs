// PSU public release. Only aggregate curves and fitted controls go into the app.
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {survey,profiles,crossChecks} from '../src/figure/measure.mjs'

const sha=data=>createHash('sha256').update(data).digest('hex')
const files=[
  ['FEMALE','ed7e800aa97a4d42f8286b988be2fe1883a2e789588169db959864b707d1757a'],
  ['MALE','0547aea0170e5293de519389981135e75803f02e6d40c77ace740decc0caac64']
]
export async function cohort(index) {
  const [group,hash]=files[index]
  const file='ANSUR_II_'+group+'_Public.csv'
  const bytes=await readFile('.cache/'+file)
  assert.equal(sha(bytes),hash,'Check release of https://tools.openlab.psu.edu/publicData/'+file)
  // Columns 1..93 after the ID are numeric. Lengths are in mm and mass in 100 g.
  // Use measured stature, never the self-reported Heightin field.
  const [headers,...lines]=bytes.toString('latin1').trimEnd().split(/\r?\n/)
  const fields=headers.split(',')
  assert.equal(fields[75],'stature')
  assert.equal(fields[76],'suprasternaleheight')
  assert.equal(fields[77],'tenthribheight')
  assert.equal(fields[91],'weightkg')
  const dims=Object.entries({...survey,...profiles,...crossChecks})
  const train=[],test=[]
  for (const line of lines) {
    const v=line.split(',',94)
    const row=Object.fromEntries(dims.map(([key,[n]])=>[key,Number(v[n])/10]))
    row.thorax=(v[76]-v[77])/10
    row.kg=v[91]/10
    assert(Object.values(row).every(n=>Number.isFinite(n)&&n>0))
    const holdout=parseInt(sha(group+':'+v[0]).slice(0,8),16)%5===0
    const sample=holdout?test:train
    sample.push(row)
  }
  return {train,test}
}
