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
['viewDash','viewPipeline','viewLines','viewChannels','viewCloud','viewArchive','viewMap','viewInsights','viewData'].forEach(v=>safe(v,()=>{var h=eval(v+'()');ck(v,typeof h==='string'&&h.length>30);}));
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
// 单份简历快捷录入
safe('单份简历',()=>{
  var n0=DB.candidates.length;openSingleImport();
  var m=document.querySelector('#modal').innerHTML;
  ck('单份弹窗支持 PDF',m.indexOf('.pdf')>=0&&m.indexOf('siFile')>=0);
  ck('单份弹窗有批量切换',m.indexOf('siBatch')>=0);
  ck('提交按钮初始禁用',m.indexOf('id="siCommit" disabled')>=0);
  document.querySelector('#siPaste').value='姓名：王小明\\n年龄：29岁 期望薪资：65w 手机：13800138000 邮箱：a@b.com\\n宇树科技 · 运控算法工程师\\nRL sim2real 四足 运控';
  document.querySelector('#siParse').onclick();
  var f=document.querySelector('#siFormWrap').innerHTML;
  ck('预填表单生成',f.indexOf('s_name')>=0&&f.indexOf('s_line')>=0);
  ck('抽取姓名',f.indexOf('王小明')>=0);
  ck('抽取手机号',f.indexOf('13800138000')>=0);
  ck('抽取技能标签',f.indexOf('RL')>=0);
  ck('提交按钮解禁',document.querySelector('#siCommit').disabled===false);
  document.querySelector('#s_name').value='王小明';
  document.querySelector('#s_company').value='宇树科技';
  document.querySelector('#s_age').value='29';
  document.querySelector('#s_salary').value='65';
  document.querySelector('#siCommit').onclick();
  ck('单份建档成功',DB.candidates.length===n0+1);
  ck('新候选人字段齐全',DB.candidates[0].name==='王小明'&&DB.candidates[0].assetTier==='B'&&Array.isArray(DB.candidates[0].timeline));
  ck('建档后打开档案',document.querySelector('#drawer').innerHTML.length>400);
  DB.candidates.shift();closeDrawer();
});
// 人才地图 · 组合视图
safe('地图默认优先级视图',()=>{
  ck('默认优先级 tab',mapState.tab==='priority');
  var h=viewMap(),n=DB.candidates.filter(c=>c.stage!=='out').length;
  ck('三个视图 tab',(h.match(/data-map-tab=/g)||[]).length===3);
  ck('默认渲染优先级象限',h.indexOf('优先级象限')>=0&&h.indexOf('mq-svg')>=0);
  ck('四象限标签',h.indexOf('主攻 · 优先触达')>=0&&h.indexOf('培育 · 高价值待升温')>=0);
  ck('象限含全部在跟候选人',(h.match(/class="mq-pt"/g)||[]).length===n);
  ck('象限口径合法',mapPriorityData(DB.candidates).every(p=>p.value>=0&&p.value<=1&&p.heat>=0&&p.heat<=1&&p.r>=9));
  ck('排除已淘汰候选人',mapPriorityData(DB.candidates).length===n);
  ck('主攻清单',h.indexOf('本周该打谁')>=0&&h.indexOf('mx-rank-row')>=0);
  ck('线索星图缩为卡片',h.indexOf('线索星图')>=0&&h.indexOf('mx-net')>=0);
  ck('默认不渲染矩阵',h.indexOf('data-map-cell')<0);
});
safe('地图结构流向视图',()=>{
  mapState.tab='flow';
  var h=viewMap(),d=mapFlowData(DB.candidates);
  ck('流向渲染桑基',h.indexOf('mf-svg')>=0&&h.indexOf('mf-band')>=0);
  ck('三层节点齐全',h.indexOf('data-map-flow="tier"')>=0&&h.indexOf('data-map-flow="mig"')>=0&&h.indexOf('data-map-flow="prio"')>=0);
  ck('渠道三层守恒',d.A.reduce((s,x)=>s+x.list.length,0)===d.total);
  ck('迁移度分类守恒',d.B.reduce((s,x)=>s+x.list.length,0)===d.total);
  ck('岗位优先级守恒',d.C.reduce((s,x)=>s+x.list.length,0)===d.total);
  ck('交叉流守恒',d.l1.reduce((s,x)=>s+x.n,0)===d.total&&d.l2.reduce((s,x)=>s+x.n,0)===d.total);
  ck('渠道目标对照',h.indexOf('70 / 20 / 10')>=0);
  mapState.flowOpen=d.B[0].key;
  ck('点色条下钻名单',viewMap().indexOf('map-people')>=0);
  mapState.flowOpen='';
});
safe('地图公司覆盖视图',()=>{
  mapState.tab='coverage';
  var h=viewMap();
  ck('地图含公司矩阵',h.indexOf('公司矩阵')>=0);
  ck('地图含可迁移度结构',h.indexOf('可迁移度结构')>=0);
  ck('地图含岗位线覆盖',h.indexOf('岗位线覆盖')>=0);
  ck('地图含牵线人网络',h.indexOf('牵线人网络')>=0);
  ck('主图为气泡矩阵 SVG',h.indexOf('mx-svg')>=0&&h.indexOf('data-map-cell')>=0);
  ck('可迁移度环形图',h.indexOf('mx-donut')>=0&&h.indexOf('stroke-dasharray')>=0);
  ck('目标刻度线',h.indexOf('mx-goal-t')>=0&&h.indexOf('left:40%')>=0&&h.indexOf('left:60%')>=0);
  ck('岗位线缺口斜纹',h.indexOf('mx-line-track')>=0);
  ck('牵线人关系网络图',h.indexOf('mx-net')>=0&&h.indexOf('class="edge"')>=0);
  ck('气泡颜色按主导迁移度',mapCellColor([{migrateLevel:'纯血'},{migrateLevel:'纯血'},{migrateLevel:'高迁移'}])==='纯血');
  ck('迁移度未评估兜底',mapMigrateOf({migrateLevel:''})==='未评估'&&mapMigrateOf({migrateLevel:'高迁移'})==='高迁移');
  var comps=mapCompanies();
  ck('公司聚合按人数降序',comps.length>0&&comps[0][1].length>=comps[comps.length-1][1].length);
  mapState.open=comps[0][0];
  ck('展开公司见人才 chips',viewMap().indexOf('map-people')>=0&&viewMap().indexOf('mx-rowhl')>=0);
  mapState.open='';mapState.tab='priority';
});
// 数据洞察
safe('数据洞察',()=>{
  var d=insightsData();
  ck('漏斗累计单调不增',d.cur.every((v,i)=>i===0||v<=d.cur[i-1]));
  ck('基线读入',d.base[0]===250);
  ck('渠道 ROI 按回复率降序',d.ch.every((c,i)=>i===0||c.rr<=d.ch[i-1].rr));
  ck('硬约束口径合法',d.both<=d.act.length&&d.unknown>=0);
  var h=viewInsights();
  ck('洞察有结论条',h.indexOf('ins-callout')>=0);
  ck('洞察有漏斗对照',h.indexOf('漏斗对照')>=0);
  ck('洞察有渠道 ROI',h.indexOf('渠道 ROI')>=0);
});
// 新模块接线与快捷键
safe('新模块接线',()=>{
  ck('九个模块编号',Object.keys(VIEWS_BY_KEY).length===9);
  ck('7 人才地图 / 8 数据洞察 / 9 数据管理',VIEWS_BY_KEY['7']==='map'&&VIEWS_BY_KEY['8']==='insights'&&VIEWS_BY_KEY['9']==='data');
  view='insights';render();ck('CMD-08',document.querySelector('#cmdNo').textContent==='08');
  ck('洞察视图已挂载',document.querySelector('#content').innerHTML.indexOf('漏斗对照')>=0);
  view='map';render();ck('地图视图已挂载',document.querySelector('#content').innerHTML.indexOf('优先级象限')>=0);
  ck('命令面板含新模块',paletteData('人才地图').some(x=>x.kind==='模块'&&x.name==='人才地图'));
  var ev={key:'9',target:new El('x'),preventDefault(){}};document._ev.keydown(ev);
  ck('数字键 9 到数据管理',view==='data');
});
safe('需关注体检',()=>{var h=healthInfo(DB.candidates[0]);ck('体检返回问题数组',Array.isArray(h.issues));ck('归档候选人不计入',healthInfo(DB.candidates.find(c=>c.stage==='out')).issues.length===0);
  ck('存在需关注候选人',activeCands().filter(needsAttention).length>0);
  view='pipeline';filters={line:'',source:'',q:'',health:true};
  ck('需关注按钮高亮',viewPipeline().indexOf('btn sm primary')>=0);
  ck('筛选结果全部需关注',DB.candidates.filter(matchFilter).every(needsAttention));
  ck('卡片带警示角标',cardHTML(DB.candidates.find(needsAttention)).indexOf('⚠')>=0);filters.health=false;});
console.log('\\n=== UI 回归 PASS '+pass+' / FAIL '+fail+' ===');
`;
eval(js+test);
