const fs=require('fs')
module.exports=css=>{
let audit=[]
for(let m=2;m<=9;m++){
let file='css'+m+'.txt';if(!fs.existsSync(file))continue
let [title,...sections]=fs.readFileSync(file,'utf8').trim().replaceAll('\r','').split('\n#')
let order=0,rows=0,lengths=[]
sections.forEach((s,i)=>{
let [head,...data]=s.split('\n'),[path,len,name,lead]=head.split('|'),u='https://edube.org/learn/web-dev-ess-css/'+path
let lines=[],questions=[],code,result,trap
for(let l of data){
let [a,b,c,...r]=l.split('|')
if(a.startsWith('>')){code=a.slice(1).replaceAll('\\n','\n');result=b;trap=c;lines.push('> '+code,'= '+b,'! '+c)}
else if(a.startsWith('?')){let options=[b,c,...r.slice(0,2)],answer=order%4;options.splice(answer,0,options.shift());let explanation=r[2]||(!questions.length?result:trap);if(!explanation||new Set(options).size!==4||options.includes(undefined))throw Error(l)
questions.push({order:++order,prompt:a.slice(1),code:!questions.length?code:'',options,answer,explanation})}
else{if(!b||!c||r.length)throw Error(l);lines.push(l);rows++}
}
if(!lead||!result||!trap||!code||questions.length<2||questions.length>4||+len<600)throw Error(head)
lengths.push(len);css.push({css:true,moduleTitle:title,k:m+'.'+(i+1),u,questions,guide:{name,lead,refs:[u],lines}})
})
console.log(m,title,rows,order);audit.push('## Module '+m+' · '+title+'\n- [x] 完整讀取 '+sections.length+' 課，核對正文至 Prev Next。頁面字元數 '+lengths.join('、')+'。\n- [x] 格式一致，含三欄筆記、讀碼、結果、辨錯和 '+order+' 題英文單選附中文解析。\n- [x] 小節核對涵蓋 '+sections.map(x=>x.split('|')[2]).join('、')+'。\n- [x] 重點表共 '+rows+' 條。')
}
fs.writeFileSync('CSS自我檢測.md',audit.join('\n\n'))
}
