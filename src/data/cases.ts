export interface Case {
  id: string
  name: string
  age: number
  retireAge: number
  country: string
  avatar: string
  summary: string
  story: string
  method: string // main category
  subMethod?: string // sub-category for freelancers
  netWorth?: string
  monthlyPassive?: string
  products: { name: string; url: string; desc?: string }[]
  sources: { name: string; url: string }[]
  tags: string[]
}

export const categories = [
  { key: 'investment', name: '投资理财', icon: '📈', desc: '靠股市/基金/分红实现被动收入' },
  { key: 'selfmedia', name: '自媒体/内容创作', icon: '✍️', desc: '博客、YouTube、播客、写作' },
  { key: 'ecommerce', name: '电商/数字产品', icon: '🛒', desc: '网店、课程、SaaS、电子书' },
  { key: 'freelance', name: '自由职业/远程工作', icon: '💻', desc: '开发、设计、咨询、翻译等' },
  { key: 'startup', name: '创业/企业退出', icon: '🚀', desc: '卖公司、期权变现、股权退出' },
  { key: 'realestate', name: '房地产/租金收入', icon: '🏠', desc: '买房出租、Airbnb、REITs' },
  { key: 'leanfire', name: '极简/高储蓄率', icon: '🌱', desc: '极致省钱、50%+储蓄率、简约生活' },
]

export const freelanceSubs = [
  { key: 'dev', name: '软件开发/工程师' },
  { key: 'design', name: '设计/创意' },
  { key: 'writing', name: '写作/翻译' },
  { key: 'consulting', name: '咨询/教练' },
  { key: 'marketing', name: '营销/SEO' },
  { key: 'va', name: '虚拟助理' },
  { key: 'photo', name: '摄影/视频' },
  { key: 'teaching', name: '在线教育' },
]

export const cases: Case[] = [
  {
    id: 'guoyu',
    name: '郭宇',
    age: 32,
    retireAge: 28,
    country: '中国',
    avatar: '👨‍💻',
    summary: '字节跳动早期员工，28岁期权变现实现财务自由，退休后旅居日本经营温泉旅馆。',
    story: `郭宇，前字节跳动程序员。2014年加入字节跳动时公司估值仅5亿美元，持有大量期权。2020年字节估值超1000亿美元时，他手中的期权价值过亿，28岁宣布退休。

退休后他搬到日本，在伊豆半岛买下一座温泉旅馆，过上了经营民宿、写代码、泡温泉的生活。他曾在微博分享："大多数人以为我在炫耀，其实我只是把一笔钱换成了时间。"

郭宇没有停止工作——他继续写开源项目，只是不再为钱工作。他的故事引发了中文互联网对"程序员财务自由"的大讨论。`,
    method: 'startup',
    netWorth: '过亿人民币（估算）',
    products: [
      { name: '山紫水明·温泉旅馆', url: 'https://weibo.com/u/1959352140', desc: '他在日本经营的温泉民宿' },
    ],
    sources: [
      { name: '21财经：28岁程序员财务自由退休', url: 'https://m.21jingji.com/article/20200624/herald/14926242.html' },
    ],
    tags: ['程序员', '期权', '字节跳动', '日本']
  },
  {
    id: 'millennial-revolution',
    name: 'Kristy & Bryce',
    age: 35,
    retireAge: 31,
    country: '加拿大',
    avatar: '🌍',
    summary: '两个软件工程师，31岁双双退休环游世界，靠指数基金分红过活，著有畅销博客 Millennial Revolution。',
    story: `Kristy 和 Bryce 是两名加拿大软件工程师。他们毕业后没有买房买车，而是将收入的 65% 以上全部投入低成本的指数基金。

工作 9 年后，两人在 31 岁同时退休，账户里有约 100 万加元的投资组合。按照 4% 规则（每年提取本金的 4%），他们每月有约 3300 加元的被动收入。

退休后他们成为"永久旅行者"——在墨西哥、泰国、葡萄牙等地长住，利用地理套利（在低成本国家生活）让钱更耐用。他们运营的 Millennial Revolution 博客详细记录了 FIRE 全流程，成为全球 FIRE 运动的标志性案例。`,
    method: 'investment',
    monthlyPassive: '3,300 加元/月',
    products: [
      { name: 'Millennial Revolution 博客', url: 'https://www.millennial-revolution.com/', desc: '记录FIRE旅程的博客' },
      { name: '《Quit Like a Millionaire》', url: 'https://www.amazon.com/dp/B07N6G186P', desc: 'Kristy写的FIRE畅销书' },
    ],
    sources: [
      { name: 'Millennial Revolution', url: 'https://www.millennial-revolution.com/' },
    ],
    tags: ['软件工程师', '指数基金', '4%规则', '环游世界', '地理套利']
  },
  {
    id: 'mrmoneymustache',
    name: 'Mr. Money Mustache (Pete)',
    age: 49,
    retireAge: 30,
    country: '美国',
    avatar: '🧔',
    summary: '软件工程师，30岁退休，靠极致节俭（储蓄率67%）和指数基金投资，FIRE运动教父级人物。',
    story: `Pete Adeney（网名 Mr. Money Mustache）可能是全球最有名的 FIRE 案例。他和妻子都是普通软件工程师，家庭年收入约 7 万美元——并不算高。

但他们把储蓄率做到了 67%：骑自行车通勤、自己修房子、不买新车、自己种菜。9 年工作期存下约 60 万美元，全部投入先锋全市场指数基金（VTSAX）。

30 岁退休后，他开了同名博客，用幽默犀利的文风分享省钱哲学和投资理念，意外成为超级网红。博客月访问量超百万，广告收入远超他退休前工资。他常说："财务自由不是关于钱，是关于选择。"`,
    method: 'leanfire',
    netWorth: '约 40 万美元（退休时）',
    products: [
      { name: 'Mr. Money Mustache 博客', url: 'https://www.mrmoneymustache.com/', desc: 'FIRE运动经典博客，月访问量百万级' },
    ],
    sources: [
      { name: 'Mr. Money Mustache', url: 'https://www.mrmoneymustache.com/' },
    ],
    tags: ['软件工程师', '极致节俭', '指数基金', '博客', '67%储蓄率']
  },
  {
    id: 'paula-pant',
    name: 'Paula Pant',
    age: 41,
    retireAge: 35,
    country: '美国',
    avatar: '🏘️',
    summary: '前报社记者，靠买入出租房产实现财务自由，运营播客 Afford Anything，年被动收入超 20 万美元。',
    story: `Paula Pant 曾是报社记者，年薪仅 3.5 万美元。她没有走"省钱+买基金"的路线，而是把所有积蓄投入房地产——专买需要翻新的旧房子，装修后出租。

她从 2008 年金融危机后开始买，当时房价极低。到 35 岁时，她已经拥有 7 套出租房，每月租金收入扣除贷款后净赚 1.5 万美元以上。

她的播客 "Afford Anything" 采访了大量 FIRE 实践者，核心观点是："你买不起任何东西，但你买得起任何选择。" 她证明了不一定要高薪才能 FIRE——关键是把收入变成能生钱的资产。`,
    method: 'realestate',
    monthlyPassive: '15,000+ 美元/月',
    products: [
      { name: 'Afford Anything 播客', url: 'https://affordanything.com/', desc: '采访FIRE实践者的热门播客' },
      { name: '房地产投资课程', url: 'https://affordanything.com/courses/', desc: '出租房投资指南' },
    ],
    sources: [
      { name: 'Afford Anything', url: 'https://affordanything.com/' },
    ],
    tags: ['房地产', '出租房', '播客', '被动收入', '翻新']
  },
  {
    id: 'winnie-zeng',
    name: '曾婉玲 (Winnie)',
    age: 37,
    retireAge: 33,
    country: '中国台湾',
    avatar: '👩‍💼',
    summary: '做了10年电话客服，靠自学投资+股息收入，33岁与丈夫一起退休环游世界。',
    story: `曾婉玲不是高薪白领——她做了 10 年电话客服，月薪不到 3 万新台币。但她和丈夫有一个共同目标：攒够钱就退休去旅行。

他们夫妇每月储蓄 50% 以上，学习股票投资，专注高股息股票。10 年积累后，投资组合的股息收入覆盖了全年基本开销，两人在 33 岁时同时辞职，开始了长达数年的环球旅行。

她把自己的经历写成书《不上班也有钱》，成为华语世界 FIRE 运动的启蒙读物之一。她的故事证明：不需要高学历、高薪水也能实现提前退休——关键是纪律和长期坚持。`,
    method: 'investment',
    monthlyPassive: '约 3 万新台币/月（股息）',
    products: [
      { name: '《不上班也有钱》', url: 'https://www.books.com.tw/products/0010789134', desc: '华语FIRE启蒙书' },
    ],
    sources: [
      { name: '今周刊', url: 'https://www.businesstoday.com.tw/' },
    ],
    tags: ['电话客服', '股息投资', '50%储蓄率', '环球旅行', '普通收入']
  },
  {
    id: 'pat-flynn',
    name: 'Pat Flynn',
    age: 42,
    retireAge: 27,
    country: '美国',
    avatar: '🎙️',
    summary: '建筑设计师被裁员后转型做在线教育+播客，年收入超 200 万美元，已完全被动化。',
    story: `2008 年金融危机时，Pat Flynn 是一名建筑设计师，被公司裁员。失业期间他建了一个帮助建筑师考 LEED 认证的学习网站，卖电子书和在线课程——没想到第一个月就赚了 8000 美元。

这彻底改变了他的人生。他陆续创建了多个细分领域的教育网站，开了播客 Smart Passive Income，教别人如何创建在线业务。他的核心模式是：做一个细分知识产品，用 SEO + 内容营销获取流量，自动化交付。

现在他大多数业务只需要极少维护，年被动收入超 200 万美元。他公开每月的收入报告（网上可查），是"透明创业"理念的代表人物。`,
    method: 'ecommerce',
    monthlyPassive: '150,000+ 美元/月',
    products: [
      { name: 'Smart Passive Income 博客/播客', url: 'https://www.smartpassiveincome.com/', desc: '教人做在线业务的顶级播客' },
      { name: 'SwitchPod 三脚架', url: 'https://switchpod.co/', desc: '他设计的便携三脚架产品' },
    ],
    sources: [
      { name: 'Smart Passive Income', url: 'https://www.smartpassiveincome.com/' },
    ],
    tags: ['在线教育', '电子书', 'SEO', '播客', '被动收入']
  },
  {
    id: 'tim-ferriss',
    name: 'Tim Ferriss',
    age: 47,
    retireAge: 29,
    country: '美国',
    avatar: '🧪',
    summary: '靠营养品电商公司实现"每周工作4小时"，后转型作家+投资人+播客主，畅销书全球销量超千万。',
    story: `Tim Ferriss 毕业后在数据存储公司做销售，每天工作 12 小时，压力大到他一度想自杀。后来他辞职创办了一家运动营养品公司 BrainQUICKEN，用自动化+外包把运营时间压缩到每周 4 小时。

2007 年他把这套方法论写成《每周工作 4 小时》，轰动全球。这本书彻底改变了"退休=老了不工作"的定义——他提出"迷你退休"，即每隔一段时间就休几个月假去旅行、学新技能，而不是攒 40 年钱等老了再玩。

他现在靠版税+播客+天使投资（投了 Uber、Shopify 等早期）年入数千万美元，早就不需要工作，但依然在做自己喜欢的事。`,
    method: 'startup',
    netWorth: '约 1 亿美元（估算）',
    products: [
      { name: '《每周工作4小时》', url: 'https://www.amazon.com/dp/0307465357', desc: '全球畅销书，重新定义工作模式' },
      { name: 'The Tim Ferriss Show 播客', url: 'https://tim.blog/podcast/', desc: '下载量超9亿的顶级播客' },
    ],
    sources: [
      { name: 'Tim Ferriss Blog', url: 'https://tim.blog/' },
    ],
    tags: ['电商', '作家', '播客', '天使投资', '迷你退休']
  },
  {
    id: 'sam-dogen',
    name: 'Sam Dogen',
    age: 47,
    retireAge: 34,
    country: '美国',
    avatar: '💰',
    summary: '高盛投行 VP 出身，34 岁靠高薪+投资组合+副业收入退休，博客 Financial Samurai 年入百万。',
    story: `Sam Dogen 走的是"高薪+高储蓄+FIRE"路线。他在高盛和瑞信做了 13 年投行，工作期间每年存下 50-70% 的薪水。到 34 岁时积累了约 300 万美元的净资产，含投资组合和一套旧金山的房产。

退休后他开了博客 Financial Samurai，专注分享个人理财和高净值人群的财富管理。他的核心观点是：存够年支出 25 倍的本金就够退休（4% 规则），但建议存到 30 倍更安全。

博客本身成为了他退休后最大的收入来源——年营收超百万美元，比他在投行时赚的还多。他常说："你不必热爱你的工作，你只需要把它当成通往自由的工具。"`,
    method: 'investment',
    netWorth: '退休时 300 万美元',
    products: [
      { name: 'Financial Samurai 博客', url: 'https://www.financialsamurai.com/', desc: '高净值个人理财博客' },
      { name: '《Buy This, Not That》', url: 'https://www.amazon.com/dp/0593328773', desc: 'Sam的投资决策框架书' },
    ],
    sources: [
      { name: 'Financial Samurai', url: 'https://www.financialsamurai.com/' },
    ],
    tags: ['投行', '高薪', '4%规则', '博客', '50%+储蓄率']
  },
  {
    id: 'pieter-levels',
    name: 'Pieter Levels',
    age: 38,
    retireAge: 28,
    country: '荷兰',
    avatar: '✈️',
    summary: '数字游民先驱，一个人做了 Nomad List、Remote OK 等 12 个 SaaS 产品，年收入超 300 万美元。',
    story: `Pieter Levels 是"独立开发者"（indie hacker）运动的代表人物。他大学没读完，自学编程后开始了数字游民的生活——在泰国清迈、巴厘岛等地边旅行边写代码。

他做了一个叫 Nomad List 的网站，帮数字游民找最适合远程工作的城市（按成本、网速、安全打分），意外爆红。之后他又陆续做了 Remote OK（远程工作招聘）、Photo AI（AI 写真生成）等 12 个产品。

他的哲学是"Make once, sell forever"——做一个产品，自动收钱，不需要团队、不需要融资、不需要办公室。他一个人在咖啡馆写代码，年收入超 300 万美元，是 indie hacker 社区的精神图腾。`,
    method: 'freelance',
    subMethod: 'dev',
    monthlyPassive: '250,000+ 美元/月',
    products: [
      { name: 'Nomad List', url: 'https://nomadlist.com/', desc: '全球最佳数字游民城市排行榜' },
      { name: 'Remote OK', url: 'https://remoteok.com/', desc: '全球最大的远程工作招聘平台之一' },
      { name: 'Photo AI', url: 'https://photoai.com/', desc: 'AI写真生成工具' },
    ],
    sources: [
      { name: 'Pieter Levels 博客', url: 'https://levels.io/' },
    ],
    tags: ['独立开发者', 'SaaS', '数字游民', '12个产品', '单人创业']
  },
  {
    id: 'alexandra-fasulo',
    name: 'Alex Fasulo',
    age: 30,
    retireAge: 25,
    country: '美国',
    avatar: '📝',
    summary: '大学毕业做自由撰稿人，25 岁年入 37 万美元提前退休，在 Fiverr 上卖文案服务。',
    story: `Alex Fasulo 大学毕业后没有走传统职业路线。她在自由职业平台 Fiverr 上注册成为文案写手——帮企业写营销文案、新闻稿、博客文章。

起初一单只收 5 美元。随着口碑积累，她不断提价，最终每单收费 500-2000 美元。到 25 岁时，她的 Fiverr 年收入达到 37 万美元——远超大多数同龄人的工资。

她搬离纽约，在低成本城市过极简生活，25 岁宣布提前退休。现在她除了接少量高价单，更多时间在 TikTok 和 YouTube 上教人怎么做自由职业，账号有超过 20 万粉丝。`,
    method: 'freelance',
    subMethod: 'writing',
    monthlyPassive: '约 30,000 美元/月',
    products: [
      { name: 'Alex Fasulo 自由职业课程', url: 'https://alexfasulo.com/', desc: '教人在Fiverr做自由职业' },
      { name: 'TikTok @alexfasulobiz', url: 'https://www.tiktok.com/@alexfasulobiz', desc: '分享自由职业经验' },
    ],
    sources: [
      { name: 'CNBC: 25-year-old makes $370K on Fiverr', url: 'https://www.cnbc.com/2020/06/25/25-year-old-makes-370k-per-year-as-freelance-writer-on-fiverr.html' },
    ],
    tags: ['自由撰稿', 'Fiverr', '文案', 'TikTok', '极简生活']
  },
  {
    id: 'michelle-schroeder',
    name: 'Michelle Schroeder-Gardner',
    age: 35,
    retireAge: 27,
    country: '美国',
    avatar: '📊',
    summary: '前金融分析师，辞职做个人理财博客 Making Sense of Cents，月入超 10 万美元。',
    story: `Michelle 大学毕业后做金融分析师，年薪 4 万美元。为了还清 3.8 万美元学生贷款，她开始在博客记录自己的省钱和赚钱过程。博客起初每周只有几十个访问量。

她坚持写了两年，系统学习 SEO、邮件营销、联盟营销。博客流量爆发式增长后，她开始卖自己的课程、接品牌合作、做联盟推广。到 27 岁时，博客月收入超过 5 万美元，她辞掉工作全职做博主。

现在她的博客每月收入超过 10 万美元，主要通过联盟营销（推荐金融产品赚佣金）和卖课。她完全不需要自己写很多内容了——雇佣了团队，实现了内容的被动化运营。`,
    method: 'selfmedia',
    monthlyPassive: '100,000+ 美元/月',
    products: [
      { name: 'Making Sense of Cents', url: 'https://www.makingsenseofcents.com/', desc: '个人理财博客，月访问200万+' },
      { name: '联盟营销课程', url: 'https://www.makingsenseofaffiliatemarketing.com/', desc: '她最赚钱的在线课程' },
    ],
    sources: [
      { name: 'Making Sense of Cents', url: 'https://www.makingsenseofcents.com/' },
    ],
    tags: ['博客', '联盟营销', 'SEO', '在线课程', '金融']
  },
  {
    id: 'the-fioneers',
    name: 'Jess & Corey (The Fioneers)',
    age: 34,
    retireAge: 31,
    country: '美国',
    avatar: '🐢',
    summary: '提出"Slow FI"理念：不必拼命攒钱，用 5-10 年慢慢过渡到半退休状态，兼顾生活品质。',
    story: `Jess 和 Corey 是 FIRE 运动中的"改良派"。他们反感传统的"吃土式 FIRE"——即牺牲所有消费享受疯狂存钱——提出了 Slow FI（慢速财务自由）。

他们的做法是：保持正常生活品质的同时，通过职业转型和副业逐渐降低对全职工作的依赖。Jess 从企业跳槽到非营利组织，收入低了但工作更有意义且压力小；Corey 则转为自由职业顾问，每周只工作 20 小时。

他们的核心理念是"你不必讨厌你现在的生活才能追求未来更好的生活"。Slow FI 强调在追求财务自由的路上也要活得开心——可以旅行、可以吃好、可以享受生活。这套理念吸引了大量反感极端节俭的年轻人。`,
    method: 'freelance',
    subMethod: 'consulting',
    products: [
      { name: 'The Fioneers 博客', url: 'https://thefioneers.com/', desc: 'Slow FI理念的原创博客' },
      { name: 'Slow FI 课程', url: 'https://thefioneers.com/courses/', desc: '教你如何慢慢过渡到半退休' },
    ],
    sources: [
      { name: 'The Fioneers', url: 'https://thefioneers.com/' },
    ],
    tags: ['Slow FI', '半退休', '咨询', '非营利', '工作生活平衡']
  }
]
