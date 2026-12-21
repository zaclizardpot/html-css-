const fs=require('fs'),assert=require('assert')
class E{style={};children=[];value='0';classList={add(){}};append(e){this.children.push(e)}replaceChildren(){this.children=[]}focus(){}add(){}setAttribute(){}showModal(){}close(){}querySelector(){return null}}
let nodes={},document={getElementById:k=>nodes[k]??=new E,createElement:()=>new E},window={scrollTo(){}},Option=E,FormData=class extends Array{constructor(){super()}}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
let children=()=>view.children[0].children,foot=()=>children().at(-1).children
for(let m of [...Array.from(courses.keys(),n=>'css'+n),'1','2','3','4','5','6']){
let css=m.startsWith("css");enterCourse(css);mod.value=css?m.slice(3):m;notes();let ds=D.filter(selected)
if(m!='1'&&!ds[0].guide)continue
if(m!='1'){
assert.equal(view.children.length,ds.length+1)
let rows=0
for(let d of ds){let lines=d.guide.lines;assert(lines.some(x=>x.startsWith('> '))&&lines.some(x=>x.startsWith('= '))&&lines.some(x=>x.startsWith('! ')));for(let x of lines.filter(x=>!['> ','= ','! '].includes(x.slice(0,2)))){assert.equal(x.split('|').length,3);rows++}}
console.log('module',m,'rows',rows);assert(rows>=18)
}
$('all').onclick()
assert.equal(deck.length,css?ds.flatMap(x=>x.questions).length:m==='1'?38:52)
assert(foot()[0].disabled)
if(css&&m!='css1'){deck.forEach((q,j)=>{assert.equal(q.order,j+1);assert(q.explanation&&q.options[q.answer])})}else if(m!=='1'){let src=fs.readFileSync(css?'css1-quiz.txt':'module'+m+'-quiz.txt','utf8').trim().split('\\n');assert.deepEqual(deck.map(q=>q.prompt),src.map(l=>l.split('|')[1]));deck.forEach((q,n)=>{assert(q.explanation);assert.equal(q.options[q.answer],src[n].split('|')[3])})}
foot()[1].onclick();assert.equal(i,1)
children()[0].children[1].onclick()
let tiles=view.children[1].children[2].children;assert.equal(tiles.length,deck.length);tiles.at(-1).onclick();assert(foot()[1].disabled)
children().at(-2).onclick();assert.equal(i,0)
for(let n=0;n<deck.length;n++){
let q=deck[n],opts=children().filter(x=>x.className==='opt')
opts[orders[n].indexOf((q.answer+(n===0?1:0))%4)].onclick()
if(n===0){let old=children().filter(x=>x.className==='opt').map(x=>x.textContent);foot()[1].onclick();foot()[0].onclick();assert.deepEqual(children().filter(x=>x.className==='opt').map(x=>x.textContent),old);assert.equal(score,0)}
if(n<deck.length-1)foot()[1].onclick()
}
assert.equal(done,deck.length);assert.equal(score,deck.length-1);$('wrong').onclick();assert.equal(deck.length,1);children().filter(x=>x.className==='opt')[orders[0].indexOf(deck[0].answer)].onclick();assert.equal(bad.size,0);console.log('PASS',m)
}`)


