const fs=require('fs'),assert=require('assert')
class E{style={};children=[];value='0';classList={add(){}};append(e){this.children.push(e)}replaceChildren(){this.children=[]}focus(){}add(){}setAttribute(){}showModal(){}close(){}querySelector(){return null}}
let nodes={},document={getElementById:k=>nodes[k]??=new E,createElement:()=>new E},window={addEventListener(){},scrollTo(){}},Option=E,FormData=class extends Array{constructor(){super()}}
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
foot().at(-1).onclick();assert.equal(i,1)
children()[0].children.at(-1).onclick()
let tiles=view.children[1].children[2].children;assert.equal(tiles.length,deck.length);tiles.at(-1).onclick();assert(foot().at(-1).disabled)
children().at(-2).onclick();assert.equal(i,0)
for(let n=0;n<deck.length;n++){
let q=deck[n],opts=children().filter(x=>x.className==='opt')
opts[orders[n].indexOf((q.answer+(n===0?1:0))%4)].onclick()
if(n===0){let old=children().filter(x=>x.className==='opt').map(x=>x.textContent);foot().at(-1).onclick();foot()[0].onclick();assert.deepEqual(children().filter(x=>x.className==='opt').map(x=>x.textContent),old);assert.equal(score,0)}
if(n<deck.length-1)foot().at(-1).onclick()
}
assert.equal(done,deck.length);assert.equal(score,deck.length-1);$('wrong').onclick();assert.equal(deck.length,1);children().filter(x=>x.className==='opt')[orders[0].indexOf(deck[0].answer)].onclick();assert.equal(bad.size,0);console.log('PASS',m)
}`)



const memory=new Map(),storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}
function simulate(localStorage,test){
 eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+
 `enterCourse(false)
 const starButton=()=>view.children[0].children[0].children[1]
 `+test)
}
simulate(storage,`
for(let n=1;n<=6;n++){
 mod.value=String(n);mod.onchange();$('all').onclick();jumpTo(n)
 starButton().onclick();assert.equal(stars.size,n);assert.equal(starButton().textContent,'★')
 view.children[0].children.filter(e=>e.className==='opt')[0].onclick()
 const order=orders[n].join()
 $('notes').onclick();$('all').onclick();assert.equal(i,n);assert.equal(done,1);assert.equal(orders[n].join(),order)
}
`)
simulate(storage,`
 assert.equal(mod.value,'6');$('all').onclick();assert.equal(i,6);assert.equal(done,1)
 $('stars').onclick();assert.equal(deck.length,6);assert.equal(done,0)
 view.children[1].children.find(e=>e.className.includes("starList")).children[2].onclick();assert.equal(deck[i].d.k[0],'3')
 while(deck.length)starButton().onclick()
 assert.equal(stars.size,0);$('all').onclick();assert.equal(i,6);assert.equal(done,1)
 enterCourse(true);assert(!$('stars').hidden)
 console.log('PASS stars, resume, reload, CSS isolation')
`)

simulate(storage,`
 $('all').onclick()
 const reset=()=>view.children[0].children.at(-1).children[1].onclick()
 const id=deck[i].id
 toggleStar(deck[i]);bad.add(id);bad.add(courseQs[0].id);bad.add('css-test');sync()
 window.confirm=()=>false;reset();assert.equal(i,6);assert(bad.has(id))
 window.confirm=()=>true;reset()
 assert.equal(i,0);assert.equal(done,0);assert.equal(score,0);assert(picks.every(x=>x===null))
 assert(!bad.has(id)&&bad.has(courseQs[0].id)&&bad.has('css-test')&&stars.has(id))
`)
simulate(storage,`
 $('all').onclick();assert.equal(done,0);assert.equal(i,0);assert(stars.has(deck[6].id));assert(!bad.has(deck[6].id))
 mod.value='1';mod.onchange();$('all').onclick();assert.equal(done,1)
 enterCourse(true);$('all').onclick();assert.equal(view.children[0].children.at(-1).children.length,3)
 console.log('PASS reset, cancel, persistence and isolation')
`)

simulate(storage,`
 $('all').onclick();toggleStar(deck[i])
 $('stars').onclick()
 const options=()=>view.children[0].children.filter(e=>e.className==='opt')
 const answerStar=()=>{options()[0].onclick();assert(options().every(b=>b.disabled));assert(view.children[0].children.some(e=>e.id==='feedback'))}
 const freshStar=()=>{assert(options().every(b=>!b.disabled));assert(!view.children[0].children.some(e=>e.id==='feedback'))}
 answerStar();jumpTo(1);freshStar();answerStar();jumpTo(0);freshStar()
 answerStar();openBank();view.children[1].children.find(e=>e.className.includes("starList")).children[0].onclick();freshStar()
 answerStar();$('stars').onclick();freshStar();assert(!saved.rounds.stars)
 toggleStar(deck[i]);answerStar();jumpTo(0);freshStar()
 console.log('PASS fresh star on revisit, same question, reopen and single favorite')
`)


simulate(storage,`
 enterCourse(true)
 assert.equal(stars.size,0)
 for(let m=1;m<=9;m++){
   mod.value=String(m);mod.onchange();$('all').onclick();jumpTo(1);starButton().onclick()
   view.children[0].children.filter(x=>x.className==='opt')[orders[i].indexOf((deck[i].answer+1)%4)].onclick()
   const order=orders[i].join()
   $('all').onclick();assert.equal(i,1);assert.equal(done,1);assert.equal(orders[i].join(),order)
 }
 assert.equal(stars.size,9)
`)
simulate(storage,`
 enterCourse(true);assert.equal(mod.value,'9');$('all').onclick();assert.equal(done,1)
 const id=deck[i].id
 $('stars').onclick();assert.equal(deck.length,9);assert(deck.every(q=>q.d.css))
 view.children[0].children.filter(x=>x.className==='opt')[0].onclick()
 jumpTo(1);jumpTo(0);assert.equal(picks[0],null)
 $('all').onclick();assert(bad.has(id));window.confirm=msg=>msg.includes('CSS Module 9');restartModule()
 assert.equal(done,0);assert(!bad.has(id));assert.equal(stars.size,9)
 mod.value='2';mod.onchange();$('all').onclick();assert.equal(done,1);assert(bad.has(deck[i].id))
 enterCourse(false);assert.equal(stars.size,1);assert.equal(mod.value,'1');$('all').onclick();assert.equal(done,1)
 console.log('PASS CSS 1-9 favorites, resume, reset and course isolation')
`)
