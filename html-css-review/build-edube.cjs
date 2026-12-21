const fs=require('fs'),D=require('./edube-source.json').edubeLessons
const notes=`HTML 全名為 HyperText Markup Language。超文字透過連結串接資源，標記描述文件結構，語言規定寫法。HTML 管內容、CSS 管外觀、JavaScript 管互動。
HTML5 加入語意元素、原生影音和更多表單控制項。課文以 W3C 的共識流程對照 WHATWG 的持續更新模式。遵循標準有助跨裝置相容，行動優先與響應式設計讓版面適應螢幕，也可結合 VR 和物聯網。
文字編輯器負責寫 .html 檔，瀏覽器負責解析與測試。語法上色和自動完成能幫你找錯。純本機頁面可離線測試。
一個 bit 只有 0、1 兩種值，4 bits 對應一位十六進位。ASCII 字集有限，UTF-8 能編碼 Unicode 字元，適合中英混排。檔案編碼要和 <meta charset="UTF-8"> 一致。
<!doctype html> 讓瀏覽器使用標準模式。<p> 與 </p> 是標籤，連同內容構成元素。預設 h1 另起一行並占滿可用寬度，span 隨文字排列。<!-- 註解 --> 不會顯示在正文，但可從原始碼看到。
屬性補充元素資訊。以 <img src="cat.jpg"> 為例，src 是屬性名，cat.jpg 是值。id、class 是全域屬性，src 只適用於特定元素。
<html> 是根元素，內含 <head> 與 <body>。head 放 title、編碼及資源連結等資訊，body 放讀者看到、操作的內容。別把 head 和頁首 header 混淆。
瀏覽器把 HTML 解析為記憶體中的 DOM 樹。元素與文字是節點，屬性附在元素上。JavaScript 能讀寫 DOM，例如修改標題文字，CSS 決定呈現方式。
AI 可以產生程式碼。先學 HTML 基礎，才能檢查巢狀結構、發現錯誤、評估品質，再銜接 CSS 與 JavaScript。
h1 到 h6 表示標題層級。主題用 h1，下一層用 h2。字體大小交給 CSS，讓讀屏軟體能按層級導覽。|Which tag marks a direct subsection under h1?|<h2>|<h6>|<strong>|<title>
p 划分段落。strong 表重要性，em 表語氣強調。mark 標亮、del 表刪除、sup 上標、sub 下標。|Which element lowers the 2 in H₂O?|<sub>|<sup>|<mark>|<em>
q 包短的行內引文，blockquote 包整段引文，cite 標示作品名稱。引用來源網址可寫在 cite 屬性。|Which element wraps a long standalone quotation?|<blockquote>|<q>|<cite>|<footer>
br 在同一段內換行，適合詩行或地址。hr 表示主題轉折，段落間距用 CSS。|Which element signals a thematic break?|<hr>|<br>|<p>|<wbr>
code 表程式碼，pre 保留空白與換行，常合用。kbd 表使用者輸入，samp 表程式輸出。|Which tag marks a keyboard shortcut?|<kbd>|<samp>|<pre>|<code>
ul 是無序清單，ol 是有序清單，兩者用 li。dl 以 dt 表術語、dd 表說明。|Which element describes a term inside dl?|<dd>|<dt>|<li>|<ol>
table 用 caption 命名，tr 建列，th 標示標頭，td 放資料。thead、tbody、tfoot 分區。colspan 橫跨欄，rowspan 縱跨列。|Which attribute merges cells horizontally?|colspan|rowspan|scope|width
img 的 src 指定檔案，alt 提供等效文字。裝飾圖用 alt=""。width、height 可預留版面。|Which attribute describes an informative image when unavailable?|alt|src|width|href
a 的 href 指向目的地。href="#faq" 跳到同頁 id="faq"。相對路徑依文件位置解析，連結文字要說明目的。|Which href targets id="intro" on this page?|#intro|.intro|/intro|intro.html
audio、video 可用 controls 顯示控制列，loop 循環播放。多個 source 提供不同格式，讓瀏覽器挑選支援的版本。|Which element provides alternative media files inside video?|<source>|<track>|<img>|<link>
form 的 action 指向接收位置，method 決定送出方式。GET 常將參數放進網址，POST 放在請求本文。input 的 name 是提交欄位名。|Which attribute supplies a submitted field’s key?|name|id|placeholder|type
textarea 接收多行文字，select 包含 option。fieldset 將欄位分組，legend 為該組命名。|What captions a fieldset?|<legend>|<caption>|<label>|<option>
label 的 for 對應欄位 id。required 表必填，type="email" 檢查基本格式。送出用 button type="submit"，伺服器仍須驗證。|Which value must match a label’s for attribute?|Input id|Input name|Form action|Input value
行內樣式寫在 style 屬性。頁內樣式表放在 head 的 style 元素內，以選擇器套用規則。外部 CSS 用 link 引入。|Where can one define CSS rules for several elements within head?|<style>|<script>|<meta>|<title>
color 管文字顏色，background-color 管背景。#ff0000 等於 rgb(255,0,0)。font-family 選字型、font-size 控大小、font-weight 控粗細。|Which property sets text thickness?|font-weight|font-size|font-family|color
div 預設為區塊容器，span 預設為行內容器。margin 是框外距離，padding 是內容到框線的距離。|Which property adds space inside a border?|padding|margin|outline|display
id 在同一文件中應唯一，CSS 用 # 選取。class 可重用，CSS 用 . 選取。lang 標示語言，title 提供補充資訊。|Which selector matches every element with class="note"?|.note|#note|note|*note
onclick 回應點擊事件。data-* 保存自訂資料，例如 data-user-id 可透過 element.dataset.userId 讀取。|Which attribute stores a custom product code?|data-product-code|onclick|href|style
nav 用於主要導覽，main 放主要內容，article 能獨立閱讀，section 將相關內容分節。figure 與 figcaption 配對。|Which element suits a self-contained news story?|<article>|<nav>|<aside>|<span>
Microformats 以特定 class 表達資訊。Microdata 用 itemscope 界定項目，itemtype 指定類型，itemprop 指定屬性。Schema.org 提供詞彙。|Which Microdata attribute names a property?|itemprop|itemtype|itemscope|class
WCAG 四原則是可感知、可操作、可理解、穩健。檢查替代文字、對比、鍵盤導覽和焦點，避免只靠顏色傳遞訊息。|Which feature directly helps keyboard users track navigation?|Visible focus indicator|Autoplay|Low contrast|Hover-only menus
優先用原生控制項。ARIA 的 role 描述角色，aria-label 提供名稱，aria-expanded 反映展開狀態。ARIA 不會自動加入鍵盤行為。|Which attribute reports whether a panel is open?|aria-expanded|aria-label|role|tabindex
維持正確巢狀與縮排，使用語意標籤。以 CSS 取代 font、center 等過時寫法。用驗證器找語法問題，再跨瀏覽器和裝置實測。|What should replace the obsolete center element for text alignment?|CSS text-align|More br tags|A font tag|An empty table
在 head 加入 <link rel="icon" href="icon.png"> 指定分頁小圖示。href 是圖檔位置，type 可提示格式。|Which rel value identifies a favicon?|icon|stylesheet|next|author
iframe 用 src 嵌入另一份文件，title 描述用途，sandbox 限制嵌入內容的能力。|Which iframe attribute restricts embedded capabilities?|sandbox|title|width|src
&lt; 顯示小於號，&gt; 顯示大於號，&amp; 顯示 &。Unicode 表情可直接用 UTF-8 儲存，也可用數字字元參照。|Which reference displays a literal less-than sign?|&lt;|&gt;|&amp;|&quot;
img 的 usemap="#campus" 對應 map 的 name="campus"。每個 area 用 shape、coords 定義熱區，href 指定連結。|Which element defines one clickable region inside map?|<area>|<img>|<a>|<canvas>
Web API 讓 JavaScript 呼叫瀏覽器功能。例如 Geolocation 取得位置時要處理權限拒絕及功能不支援的情況。|Which browser API requests geographic coordinates?|Geolocation|Web Storage|Canvas|DOMParser
Canvas 透過 JavaScript 在點陣畫布繪圖，SVG 以向量元素描述圖形。需要任意縮放且保持清晰的圖示適合 SVG。|Which format keeps a logo sharp when enlarged as vectors?|SVG|JPEG|PNG|GIF`.split('\n')
const keys=['2123','22432','223','14241','31422','334','414','11434','42222']
D.forEach((d,i)=>{let [note,...q]=notes[i].split('|');d.note=note;d.original=i<9;d.questions=(d.original?d.q:[q.join('|')]).map((s,j)=>{let [prompt,...options]=s.split('|');let answer=d.original?+keys[i][j]-1:0;if(options.length!==4||!options[answer])throw Error(d.k);return {prompt,options,answer}});delete d.q})
const lessons=fs.readFileSync('module1.txt','utf8').trim().split(/\r?\n#/),answers=fs.readFileSync('module1-answers.txt','utf8').trim().split(/\r?\n/)
if(lessons.length!==9||answers.length!==38)throw Error('counts')
lessons.forEach((s,i)=>{let [topic,...lines]=s.split(/\r?\n/);let d=D[i];d.topic=topic;d.lines=lines.map(x=>x.replaceAll('\\n','\n'));for(let q of d.questions)q.explanation=answers.shift()})
D[3].practice=['1101','100101','11111111','4A','FF','1B7'].map((v,i)=>{let base=i<3?2:16;return {v,base,result:parseInt(v,base),steps:[...v].map((c,j)=>parseInt(c,base)+'×'+base**(v.length-j-1)).join(' + ')}})
require('./module2.cjs')(D)
for(let m=3;m<=6;m++)if(fs.existsSync('module'+m+'-quiz.txt'))require('./module-guides.cjs')(D,m)
fs.writeFileSync('HTML-bank.json',JSON.stringify(D,null,2))
const template=fs.readFileSync('edube-template.html','utf8')
const html=template.replace('DATAHERE',()=>JSON.stringify(D.concat(require('./css1.cjs'))).replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('index.html',html)
console.log(D.length,D.flatMap(d=>d.questions).length,D.slice(9).reduce((a,d)=>a+d.count,0))
