const fs=require('fs')
const read=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r','')
module.exports=(D,m=2)=>{
const base=D.findIndex(d=>d.k===m+'.1')
const groups=read('module'+m+'-notes.txt').split('\n#')
if(groups.length!==D.filter(d=>d.k.startsWith(m+'.')).length)throw Error('notes')
groups.forEach((s,i)=>{
const [heading,lead,...lines]=s.split('\n'),[name,refs]=heading.split('|')
let d=D[i+base]
d.questions=[]
d.guide={name,lead,refs:refs.split(',').map(n=>D[base-1+Number(n)].u),lines:lines.map(l=>l.replaceAll('\\n','\n'))}
})
const questions=read('module'+m+'-quiz.txt').split('\n')
if(questions.length!==52)throw Error(questions.length)
questions.forEach((l,i)=>{
const [n,prompt,code,...parts]=l.split('|'),explanation=parts.pop()
if(parts.length!==4||new Set(parts).size!==4||!explanation)throw Error(l)
const answer=(i*7+Math.floor(i/4))%4
parts.splice(answer,0,parts.shift())
D[base-1+Number(n)].questions.push({order:i+1,prompt,code:code.replaceAll('\\n','\n'),options:parts,answer,explanation})
})
}
