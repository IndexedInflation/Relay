import sharp from 'sharp'
import fs from 'node:fs'
const logo=fs.readFileSync('../client/public/favicon.svg')
const root='assets/Relay.iconset'
fs.mkdirSync(root,{recursive:true})
for(const size of [16,32,128,256,512]){
 for(const scale of [1,2]){
 const width=size*scale
 const inset=Math.round(width*.09)
 await sharp(logo,{density:1800}).resize(width-inset*2).extend({top:inset,left:inset,right:inset,bottom:inset,background:'#00000000'}).png().toFile(root+'/icon_'+size+'x'+size+(scale===2?'@2x':'')+'.png')
 }}
for(const scale of [1,2]){
 const shape=logo.toString().replace(/<defs>.*<\/defs>/,'').replace(/<rect.*?\/>/,'').replaceAll(/fill="[^"]*"/g,'fill="black"')
 await sharp(Buffer.from(shape),{density:250}).resize(20*scale).png().toFile('assets/trayTemplate'+(scale===2?'@2x':'')+'.png')
}
