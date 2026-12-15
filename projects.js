const categories = {
  all:['全部作品','All work'],
  identity:['品牌 VI','Identity'],
  ui:['UI 设计','UI Design'],
  poster:['海报设计','Posters'],
  logo:['标志设计','Logos'],
  event:['展陈活动','Exhibitions'],
  print:['画册印刷','Print']
};
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const projects=[];
function work(id,category,name,english,about,description,cover,images,tone=''){
  projects.push({id,category,names:[name,english],notes:[about,description],cover,images,tone});
}

work('hehongshen','identity','河洪燊数字文化','Hehongshen Digital Culture',
  '以圆形字标和香槟金为主线，延展到名片、信纸、礼盒与空间标识。',
  'A circular monogram in champagne gold carries through to stationery, gift boxes and signage.',
  167,[171,166,167,170,169,168]);
work('vino','poster','VINO Labs','VINO Labs',
  '从启动海报到马来西亚落地发布，以紫色光环与立体字标贯穿系列画面。',
  'A luminous violet ring and sculpted letterform connect the launch and Malaysia campaign posters.',
  109,[109,108,107,110,90,87,103,104],'vino');
work('state-grid','ui','国家电网 · 用电服务','State Grid · Customer Service',
  '从中国品牌日的活动主视觉，到实验室展墙、用电宣传海报和政策体验界面。',
  'A China Brand Day campaign, laboratory displays, public information posters and interactive guides to electricity services.',
  240,[240,241,242,243,244,245,246,247,41,42]);
Object.assign(projects.at(-1),{
  categories:['ui','event','poster'],
  label:['品牌与服务设计','Brand & Service Design'],
  sections:[
    [0,'品牌活动','Campaign'],
    [1,'展厅空间','Exhibitions'],
    [4,'展板与海报','Posters'],
    [8,'服务界面','Interfaces']
  ],
  captions:[
    ['2026 中国品牌日 · 明灯引领，品牌闪耀','China Brand Day 2026 · Campaign visual'],
    ['电能表强检站与充电桩检定 · 走廊展墙','Electricity metering and EV charger testing · Corridor display'],
    ['数智创新平台 · 实验室展墙','Digital innovation platform · Laboratory display'],
    ['时频量传 · 技术展墙','Time and frequency transfer · Technical display'],
    ['互感器柔性自动化检定流水线','Automated instrument transformer testing'],
    ['台风天气用电安全','Electrical safety during typhoons'],
    ['分布式聚合能源 · 虚拟电厂','Distributed energy · Virtual power plant'],
    ['节约用电 · 温暖整个冬天','Saving electricity in winter'],
    ['居民用电政策体验','Residential electricity guide'],
    ['企业办电与业务办理','Business connections and electricity services']
  ],
  preview:[241,243,[245,246,247],41]
});
work('catl-zero','ui','宁德时代 · 零碳场景','CATL · Zero Carbon',
  '以可切换的场景卡片串联零碳机场、琼粤电力互济等能源应用。',
  'A carousel connects energy projects, from a zero-carbon airport to the power link between Hainan and Guangdong.',
  57,[57,59,60,58]);
work('seaview','identity','海景城','Seaview City',
  '以深海蓝和烫金字标为核心，展示从品牌主视觉到礼赠包装、办公用品的整套应用。',
  'Deep navy and gold lettering run through a property identity, from the key visual to stationery and gift packaging.',
  154,[148,147,149,150,154,157,155,156,151,152,153,158]);
work('cie','ui','进博会 · CK × TH','CIIE · CK × TH',
  '为 Calvin Klein 和 Tommy Hilfiger 的展会互动设计移动端入口、预约、打卡与拍照页面。',
  'A mobile experience for Calvin Klein and Tommy Hilfiger, covering reservations, check-in and photo moments at the expo.',
  [35,29,30], [...seq(29,32),...seq(35,38)],'#b8c6d9');
work('thailand','poster','河洪燊 · 泰国音乐之旅','Thailand Music Tour',
  '将泰国建筑、音乐符号和旅行场景融入启动会主画面、行程单与宣传海报。',
  'Thai architecture, musical motifs and travel photography unite the launch backdrop, itinerary and posters.',
  91,seq(91,97));
work('hangcheng','identity','航城地产','HCESTATE',
  '品牌字标在办公楼外立面、前台、户外灯箱与办公物料上的应用。',
  'A property wordmark applied to the building façade, reception, outdoor signage and office materials.',
  160,[160,159,161,163,162,164,165]);
work('ocp','poster','OCP · OmniCompute Protocol','OCP · OmniCompute Protocol',
  '以芯片、电路和盾牌呈现算力、资产与安全三个主题。',
  'Chips, circuitry and shields illustrate computing power, digital assets and security.',
  113,[113,114,112]);
work('marks-culture','logo','文化与消费品牌标志','Culture & Lifestyle Marks',
  '东方西草、国生源、乐抖文化、见贤思棋等品牌的图形标志与中文字体设计。',
  'Symbols and Chinese lettering for herbal, food, music and lifestyle brands.',
  125,[125,119,120,121,122,126,127,128,129],'paper');
work('tour-show','event','乐抖文化 · 展览与打卡区','Ledou Culture · Exhibition',
  '从发展历程展板到现场打卡装置，将舞台摄影、音浪与品牌色带进展览空间。',
  'Concert photography, sound waves and brand colors appear across history panels and photo installations.',
  201,[201,205,206,207,208,200]);
work('taikan','print','台群精机 · 产品画册','Taikan · Product Catalog',
  '以城市全景打开扉页，红色索引串联 V 系列立式加工中心的产品信息。',
  'A city panorama opens the catalog, with red section markers guiding the V-series machining center specifications.',
  224,[222,223,224,225]);
work('catl-ecosystem','ui','宁德时代 · 零碳生态','CATL · Energy Ecosystem',
  '将零碳岛规划、产业联盟与陆海应用场景拆分为可逐级浏览的展厅界面。',
  'A touchscreen exhibit on zero-carbon island planning, industrial partnerships and land and marine applications.',
  64,seq(63,66));
work('jeju','poster','河洪燊 · 韩国济州之旅','Jeju Island Tour',
  '金色启动会主视觉与蓝色旅行海报，分别呈现品牌活动和目的地风光。',
  'A gold launch backdrop is paired with destination posters in shades of blue.',
  99,[99,98,100]);
work('tech-marks','logo','科技与数字品牌标志','Digital Brand Marks',
  '以几何字母、渐变色与负形探索数字品牌的辨识度。',
  'A study of geometric letterforms, gradients and negative space across digital brands.',
  135,[135,134,133,136,137,123,132,124,130,131],'mark');
work('mountains','identity','山海荟 · 品牌规范','Mountains and Seas',
  '从标志制图与标准色开始，统一名片、信封、纸杯、证件和手提袋的视觉规范。',
  'A visual manual covering the logo grid, palette, stationery, cups, badges and shopping bags.',
  186,[186,187,188,189,192,193,194,195]);
work('shangshu','ui','商数科技 · 电商商城','Shangshu · Mobile Commerce',
  '独立完成商城首页、商品分类、促销专区与积分兑换等界面设计。',
  'Independent UI design for a shopping app, from its home and category screens to offers and reward redemption.',
  [5,4,7],[4,5,6,7,18,14,15,16,17,19,8],'#f4c8ac');
work('southern','poster','南方基金 · 银行渠道海报','China Southern · Fund Posters',
  '围绕产品发行、基金经理和投资主题，为不同银行渠道设计系列竖版海报。',
  'Vertical posters for bank channels covering new funds, portfolio managers and investment themes.',
  [81,73,79],seq(73,84),'#d9dce2');
work('group-manual','identity','河洪燊集团 · 视觉手册','Hehongshen Group · Guidelines',
  '收录标志比例、名片与封套规范，以及手提袋、礼盒和服装的应用示例。',
  'The logo construction grid, stationery specifications and applications on bags, gifts and clothing.',
  180,[174,175,176,177,180,181,182,183]);
work('corporate-space','event','企业展厅与文化墙','Corporate Exhibitions',
  '企业沿革、业务板块与团队信息在接待区、走廊和展厅中的空间编排。',
  'Company histories, business divisions and teams presented across reception areas, hallways and exhibition walls.',
  203,[203,196,202,204,197,199,198]);
work('catl-recharge','ui','宁德时代 · 能源解决方案','CATL · Energy Solutions',
  '以六组单色影像作为导航，连接充换电、储能和虚拟电厂等解决方案。',
  'Six monochrome panels navigate charging, battery storage and virtual power plant solutions.',
  51,seq(51,54));
work('zhaoyin','print','招银企业画册','Zhaoyin · Company Profile',
  '蓝色标题、跨页摄影与时间轴贯穿企业介绍、文化和发展历程。',
  'Blue typography, photography across spreads and a timeline structure the company profile.',
  228,seq(226,230));
work('web3','poster','Gate.io 与 OTalk','Gate.io & OTalk',
  '从横版品牌主视觉到竖版活动海报，探索立体图形和高对比配色。',
  'Dimensional graphics and high-contrast color in landscape and portrait formats for digital asset platforms.',
  111,[111,105,106]);
work('brand-applications','logo','标志与包装应用','Marks in Use',
  '乐抖文化、见贤思棋与壹企文化的标志，以及在礼盒、器物和标牌上的应用。',
  'A selection of logotypes shown on gift sets, tableware and signage.',
  140,[138,139,140,141,142]);
work('iflytek','ui','科大讯飞 · 互动展示','iFLYTEK · Interactive Display',
  '以时间轴和分类入口呈现企业发展、客户与智能问答。',
  'An interactive timeline, client directory and question interface for a technology exhibit.',
  25,[22,23,24,25]);
work('opening','event','开业庆典与活动物料','Launch Events',
  '围绕开业与启动仪式，设计入口门头、签到区、合影区及入场券。',
  'Entrance arches, reception areas, photo backdrops and admission tickets for opening ceremonies.',
  210,[210,209,211,212,213]);
work('commerce','poster','商数科技 · 招募与推广','Shangshu · Campaign Posters',
  '面向合作商招募、达人推广与商家入驻的移动端传播海报。',
  'Mobile campaigns for business partners, creators and merchants.',
  [86,85,88],[85,86,88,89],'#d7ae90');
work('museum','ui','智慧展厅 · 讲解系统','Interactive Exhibition Guide',
  '从讲解员登录、场馆选择到展区内容控制，梳理展厅讲解流程。',
  'An interface for guides to sign in, choose a venue and control the presentation in each gallery.',
  47,seq(45,48));
work('cards','logo','企业名片与品牌标识','Corporate Stationery',
  '创客佳源与商数科技的名片设计，展示信息层级、品牌色与双面编排。',
  'Business cards for two corporate identities, exploring hierarchy, color and two-sided layouts.',
  144,[144,145,146,143]);
work('health','print','卫光生物园区 · 招商手册','Weiguang Bio-Park',
  '以园区建筑摄影、规划效果图与蓝绿色章节标题组织招商手册。',
  'Architecture photography, planning visuals and teal chapter headings form an investment brochure.',
  219,seq(218,221));
work('finance-banners','poster','金融教育与科技横幅','Finance & Technology Banners',
  '围绕股票、外汇与数字货币课程展开的横幅设计，以及配套的立体图形。',
  'Banners and dimensional illustrations for courses on equities, foreign exchange and digital currency.',
  67,seq(67,72));
work('film','poster','影视沙龙 · 系列邀请函','Film Salon Invitations',
  '以胶片、电影剧照与暖色纸张质感，呈现影视主题活动邀请函。',
  'Film strips and stills meet warm paper tones in a pair of salon invitations.',
  [101,102],[101,102],'#bd9c76');
work('electronics','print','深圳市电子行业协会 · 走出去','Going Global',
  '以电路树为封面图形，用双语排版记录协会的交流与考察活动。',
  'A circuit-board tree introduces a bilingual publication on international exchanges in the electronics industry.',
  214,seq(214,217));
work('roll-up','event','企业与文旅展架','Exhibition Banners',
  '科技企业介绍与音乐盛典活动的竖版展架设计。',
  'Freestanding displays for technology companies and a music festival.',
  [238,237,239],[237,238,239],'#9ab4cd');
work('features','poster','活动与品牌长图','Long-form Campaigns',
  '将活动规则、品牌介绍和产品要点编排为适合手机纵向阅读的长图。',
  'Long-form mobile layouts for promotions, company profiles and product launches.',
  [116,117,118],[115,116,117,118],'#b8bad3');
work('foldouts','print','文旅与企业宣传折页','Tourism & Corporate Leaflets',
  '乐抖文化、河洪燊与商数科技的折页设计，按折叠关系规划封面和内页。',
  'Foldout layouts for music, travel and technology, with covers and inside panels shown flat.',
  231,[231,232,236,233,235,234]);

// Each cover has a short strip of additional works for pointer and touch previews.
for(const p of projects){
  const lead=[p.cover].flat();
  if(!p.preview){
    const rest=p.images.filter(n=>!lead.includes(n));
    p.preview=rest.length?rest.slice(0,3):lead.slice();
  }
}
