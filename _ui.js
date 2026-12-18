const store={};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)}};
class El{constructor(s){this.sel=s;this._html='';this.value='';this.checked=false;this.dataset={};this.files=[];this.style={};this.disabled=false;this.textContent='';this.title='';this.classList={_s:new Set(),add(x){this._s.add(x)},remove(x){this._s.delete(x)},toggle(x,f){f?this._s.add(x):this._s.delete(x)},contains(x){return this._s.has(x)}};this._attrs={};this._ev={};}
 set innerHTML(v){this._html=String(v)} get innerHTML(){return this._html}
 setAttribute(k,v){this._attrs[k]=v} getAttribute(k){return this._attrs[k]??null}
 addEventListener(ev,fn){(this._ev[ev]=this._ev[ev]||[]).push(fn)}
 querySelector(s){return C[s]||(C[s]=new El(s))} querySelectorAll(){return []}
 appendChild(){} insertBefore(){} click(){this.onclick&&this.onclick()} focus(){} closest(sel){return (sel&&sel.indexOf('btnTheme')>=0&&this.sel==='#btnTheme')?this:null}
 get parentNode(){return C.p||(C.p=new El('p'))}}
const C={};
global.document={documentElement:new El('html'),querySelector(s){return C[s]||(C[s]=new El(s))},querySelectorAll(){return []},getElementById(id){return this.querySelector('#'+id)},addEventListener(ev,fn){(this._ev=this._ev||{})[ev]=fn},createElement(){return new El('n')},body:new El('body')};
global.window={};global.location={href:'http://x/',pathname:'/',search:'',hash:''};global.history={replaceState(){}};
global.Blob=function(a){this.parts=a};global.URL={createObjectURL(){return'b'},revokeObjectURL(){}};global.FileReader=function(){};
global.setTimeout=()=>1;global.clearTimeout=()=>{};global.setInterval=()=>1;global.clearInterval=()=>{};global.confirm=()=>true;
global.WorkBuddyCloud={createWorkBuddyCloud:()=>({})};global.cloud={database:{from(){throw 0}},auth:{}};global.CLOUD_MODE=false;
const fs=require('fs');global.fs=fs;let js=fs.readFileSync('_core.js','utf-8');
const test=`
var fail=0,pass=0;function ck(n,c,x){if(c)pass++;else{fail++;console.log('  FAIL '+n+(x?' :: '+x:''));}}
function safe(n,fn){try{fn()}catch(e){fail++;console.log('  CRASH '+n+' :: '+e.message)}}
// 主题：简约 5 套 + 战术 3 套，分组菜单
initTheme();
ck('默认素白简约',document.documentElement.getAttribute('data-theme')==='plain');
ck('默认简约皮肤',document.documentElement.getAttribute('data-skin')==='plain');
ck('主题按钮注入图标',document.querySelector('#btnTheme').innerHTML.indexOf('<svg')>=0);
ck('菜单含白高达',document.querySelector('#themeMenu').innerHTML.indexOf('白高达 RX-78')>=0);
ck('菜单含米杏/夜读',document.querySelector('#themeMenu').innerHTML.indexOf('米杏 · 茶褐')>=0&&document.querySelector('#themeMenu').innerHTML.indexOf('夜读 · 深墨')>=0);
ck('菜单含纯墨/陶土/深海',['宣纸 · 纯墨','陶土 · 赭','深海 · 蓝墨'].every(n=>document.querySelector('#themeMenu').innerHTML.indexOf(n)>=0));
ck('十一主题可选',(document.querySelector('#themeMenu').innerHTML.match(/tm-item/g)||[]).length===11);
ck('两组分组标题',(document.querySelector('#themeMenu').innerHTML.match(/tm-g/g)||[]).length===2);
var btn=document.querySelector('#btnTheme');btn.sel='#btnTheme';
document._ev.click({target:btn});
ck('点击打开菜单',document.querySelector('#themeMenu').classList.contains('show'));
function pick(k){document._ev.click({target:{closest:s=>s==='.tm-item'?{dataset:{themeKey:k}}:null}});}
pick('sand');
ck('切到米杏',document.documentElement.getAttribute('data-theme')==='sand');
ck('米杏保持简约皮肤',document.documentElement.getAttribute('data-skin')==='plain');
ck('标签米杏',document.querySelector('#themeLabel').textContent==='米杏');
ck('主题持久化',localStorage.getItem('hh_theme')==='sand');
ck('选后菜单关闭',!document.querySelector('#themeMenu').classList.contains('show'));
pick('night');ck('切到夜读',document.documentElement.getAttribute('data-theme')==='night');
pick('mono');ck('切到纯墨',document.documentElement.getAttribute('data-theme')==='mono');
pick('clay');ck('切到陶土',document.documentElement.getAttribute('data-theme')==='clay');
pick('abyss');ck('切到深海',document.documentElement.getAttribute('data-theme')==='abyss');
pick('gundam');
ck('切到白高达',document.documentElement.getAttribute('data-theme')==='gundam');
ck('白高达切回战术皮肤',document.documentElement.getAttribute('data-skin')==='tactical');
ck('标签 RX-78',document.querySelector('#themeLabel').textContent==='RX-78');
pick('paper');ck('切到简报',document.documentElement.getAttribute('data-theme')==='paper');
pick('machine');ck('切回战术 HUD',document.documentElement.getAttribute('data-theme')==='machine');
pick('plain');
// 全视图渲染
DB=seed();
['viewDash','viewPipeline','viewLines','viewChannels','viewCloud','viewArchive','viewData'].forEach(v=>safe(v,()=>{var h=eval(v+'()');ck(v,typeof h==='string'&&h.length>30);}));
// 颜色变量已生效（渲染出不残留旧蓝）
safe('无旧蓝',()=>{var h=['viewDash','viewPipeline','viewCloud','viewChannels'].map(v=>eval(v+'()')).join('');ck('无 #3457d5 残留',h.indexOf('#3457d5')<0);ck('使用主题变量',h.indexOf('var(--s')>=0||h.indexOf('var(--brand')>=0);});
// 登录页
safe('登录页',()=>{showLogin();var h=document.querySelector('#loginView').innerHTML;ck('登录页朴素 eyebrow',h.indexOf('HUNTER WORKBENCH')>=0);ck('登录页主题按钮',h.indexOf('lgTheme')>=0);
  pick('machine');showLogin();ck('战术皮肤 eyebrow 复原',document.querySelector('#loginView').innerHTML.indexOf('TACTICAL TALENT SYSTEM')>=0);pick('plain');});
// 抽屉
safe('抽屉',()=>{openDrawer(DB.candidates[0].id);ck('抽屉有内容',document.querySelector('#drawer').innerHTML.length>400);});
// 指挥层：时钟 / 指令编号 / 快捷键 / 云状态条
safe('系统时钟',()=>{initClock();ck('时钟已写入',document.querySelector('#sysClock').textContent.indexOf('LOCAL')>0);});
safe('模块编号',()=>{view='cloud';render();ck('CMD-05',document.querySelector('#cmdNo').textContent==='05'&&document.querySelector('#cmdCode').textContent==='CMD-05');});
safe('快捷键',()=>{document.querySelector('#appRoot').style.display='flex';initHotkeys();var ev={key:'2',target:new El('x'),preventDefault(){}};
  document._ev.keydown(ev);ck('抽屉打开时屏蔽快捷键',view!=='pipeline');
  closeDrawer();document._ev.keydown(ev);ck('数字键切模块',view==='pipeline');});
safe('云端状态条',()=>{injectCloudBar();setSyncStatus('已保存 · 云端同步');ck('简约状态中文文案',document.querySelector('#sysStateText').textContent==='云端已同步');
  pick('machine');setSyncStatus('已保存 · 云端同步');ck('战术状态英文文案',document.querySelector('#sysStateText').textContent==='SYNC ACTIVE');pick('plain');});
// 命令面板与需关注体检
safe('命令面板',()=>{var a=paletteData('陈亦舟');ck('搜到候选人',a.some(x=>x.kind==='候选人'&&x.name==='陈亦舟'));ck('搜到模块',paletteData('总览').some(x=>x.kind==='模块'));ck('搜到岗位线',paletteData('STM32').some(x=>x.kind==='岗位线'));ck('空串返回默认列表',paletteData('').length>0);
  openPalette();ck('面板已打开',document.querySelector('#cmdOverlay').classList.contains('show'));ck('结果已渲染',document.querySelector('#cmdList').innerHTML.indexOf('cmd-item')>=0);
  closePalette();ck('面板已关闭',!document.querySelector('#cmdOverlay').classList.contains('show'));});
safe('需关注体检',()=>{var h=healthInfo(DB.candidates[0]);ck('体检返回问题数组',Array.isArray(h.issues));ck('归档候选人不计入',healthInfo(DB.candidates.find(c=>c.stage==='out')).issues.length===0);
  ck('存在需关注候选人',activeCands().filter(needsAttention).length>0);
  view='pipeline';filters={line:'',source:'',q:'',health:true};
  ck('需关注按钮高亮',viewPipeline().indexOf('btn sm primary')>=0);
  ck('筛选结果全部需关注',DB.candidates.filter(matchFilter).every(needsAttention));
  ck('卡片带警示角标',cardHTML(DB.candidates.find(needsAttention)).indexOf('⚠')>=0);filters.health=false;});
console.log('\\n=== UI 回归 PASS '+pass+' / FAIL '+fail+' ===');
`;
eval(js+test);
