const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r','')
const css=read('css1-notes.txt').split('\n#').map((s,i)=>{
 const [head,lead,...lines]=s.split('\n'),[name,path]=head.split('|'),u='https://edube.org/learn/web-dev-ess-css/'+path
 return {css:true,k:'1.'+(i+1),u,questions:[],guide:{name,lead,refs:[u],lines:lines.map(x=>x.replaceAll('\\n','\n'))}}
})
read('css1-quiz.txt').split('\n').forEach((l,i)=>{
 let [n,prompt,code,...options]=l.split('|'),explanation=options.pop(),answer=(i+Math.floor(i/3))%4
 if(new Set(options).size!==4||options.length!==4||!explanation)throw Error(l)
 options.splice(answer,0,options.shift())
 css[n-1].questions.push({prompt,code:code.replaceAll('\\n','\n'),options,answer,order:i+1,explanation})
})
if(css.length!==9||css.some(d=>d.questions.length<2||d.questions.length>4))throw Error('counts')
require('./css-more.cjs')(css)
fs.writeFileSync('CSS-bank.json',JSON.stringify(css,null,2))
module.exports=css
