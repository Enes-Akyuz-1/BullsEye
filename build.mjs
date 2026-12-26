import fs from 'node:fs'
import {createHash} from 'node:crypto'
const hash=createHash('sha256')
fs.mkdirSync('dist',{recursive:true})
for(const file of fs.readdirSync('src').sort()){
 const data=fs.readFileSync('src/'+file)
 hash.update(file).update(data)
 if(file!=='sw.js')fs.writeFileSync('dist/'+file,data)
}
const id=hash.digest('hex').slice(0,16)
fs.writeFileSync('dist/sw.js',fs.readFileSync('src/sw.js','utf8').replace('BUILD_ID',id))
console.log('BullsEye '+id)
