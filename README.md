# MIXDOR 独立站 · 白绿主题 · 六语言

专为 MIXDOR 中高端小家电品牌开发的多页面独立站，纯静态代码，可直接部署到 GitHub Pages 或任意静态服务器。**不含交易/支付功能**，只做品牌展示与询盘。

## 一、交付内容

| 项目 | 说明 |
|---|---|
| 原型 | 本地预览地址 / 文末截图，可直接点击体验全部页面与语言切换 |
| 完整页面 | 5 个页面：`index.html`、`categories.html`、`product.html`、`about.html`、`contact.html` |
| 可部署代码 | 整个 `mixdor-site` 文件夹，含 GitHub Actions 自动部署配置 |

## 二、已实现功能

- **品牌**：全站只展示 MIXDOR，Logo 沿用品牌粗体字 + 弧线识别，已去除其他品牌元素
- **视觉**：亮绿主色 + 墨黑深色块 + 珊瑚橙点缀，白底为主、布局紧凑；首屏与商品插画、工厂插画均为同色系 SVG
- **页面**：首页 / 分类页 / 商品页 / 关于我们 / 联系我们
- **商品信息**：249 款真实产品（来自 2026年11月报价单），含型号、名称、规格、装箱数、外箱尺寸、CBM、图片；**全站不展示价格**，商品页由 `?id=型号` 驱动
- **询价**：每张产品卡都有 WhatsApp 直达询价按钮，商品页提供「WhatsApp 询价」与「询盘表单」两个入口
- **分类与搜索**：按 8 大主类筛选（空气炸锅 / 食材料理 / 水壶与热水 / 衣物护理 / 烹饪烘焙 / 家居取暖 / 其他厨房 / 个护电器）+ 型号与关键词搜索，可查全部 249 款产品
- **联系方式**：WhatsApp +86 155 8476 6991，地址：浙江省义乌市福田街道中福广场7号楼1902室
- **六语言**：中文、English、العربية、فارسی、Français、Español；阿拉伯语与波斯语自动切换 RTL 从右到左布局，语言选择会被记住
- **询盘表单**：可直投 Formspree，或用邮件客户端发送；点击产品「咨询此产品」会自动预填产品名
- **响应式**：手机 / 平板 / 桌面自适应
- **SEO**：独立 title/description、favicon、robots、sitemap

## 三、文件结构

```
mixdor-site/
├── index.html              首页
├── categories.html         分类页（筛选 + 搜索）
├── product.html            商品详情页（?id= 指定产品）
├── about.html              关于我们
├── contact.html            联系我们 + 询盘表单
├── assets/
│   ├── css/style.css       ★ 换色入口：:root 里 --green 主色、--green-deep 深色、--coral 点缀、--violet 辅助
│   ├── js/content.js       ★ 唯一需要经常编辑的文件：品牌/产品/文案
│   ├── js/main.js          渲染与交互逻辑（一般不用改）
│   └── images/             Logo、产品图、工厂图（SVG 占位，可换实拍图）
├── .github/workflows/      自动部署配置
├── robots.txt / sitemap.xml
└── README.md
```

## 四、怎么改内容

打开 `assets/js/content.js`，用编辑器修改后保存即可。

**1）品牌与联系方式**
```js
brand: 'MIXDOR',
contact: {
  email: 'tianjialong0116@gmail.com',
  whatsapp: '8615584766991',   // 只填数字：国家码+手机号
  phone: '+86 155 8476 6991',
  address: { zh: '...', en: '...', ar: '...', fa: '...', fr: '...', es: '...' }
}
```
⚠️ WhatsApp 号码必须改成真实号码，否则客户点击悬浮按钮会联系到示例号码。

**2）增加产品（目前示例 12 款，可扩展到 200+）**

复制 `products` 数组里任意一个 `{ ... }` 对象，改这几个字段：
```js
{
  id: 'mx-af550',                 // 唯一型号，商品页链接用 ?id=mx-af550
  category: 'airfryer',           // 分类 key：blender/juicer/airfryer/iron/kettle/breakfast
  image: 'airfryer-mx550.svg',    // assets/images/ 里的图片文件名
  price: 76,                      // 参考 FOB 单价（USD）
  moq: 500,
  name: { zh:'...', en:'...', ar:'...', fa:'...', fr:'...', es:'...' },
  desc: { zh:'...', en:'...' },   // 其他语言自动回退英文
  specs: [ { zh:'容量：5.5L', en:'Capacity: 5.5L' }, ... ]
}
```
把对应图片放进 `assets/images/` 即可。建议产品实拍图 800×600 以上、白底/浅底、JPG 或 WebP、单张小于 500KB。

**3）产品资料录入说明**
当前 MX-140 / MX-150 的容量、刀片、档位、电源、外箱尺寸、装箱数、毛净重均按你提供的参数表图片录入；价格 41 / 43.5 为该表对应数值，作为**参考 FOB 价**展示，页面已注明"最终以询盘报价为准"。其余产品为结构示例，后续按真实资料补齐即可。

**4）修改界面文字**
`I18N` 里有 6 种语言的界面词典（导航、按钮、表单、区块标题等）。新增界面文案时，请同时在 6 个语言对象里添加对应 key。

**5）询盘表单收件**
- 零配置：`formEndpoint: ''`，访客点击后打开邮件客户端发给 `formEmail`
- 推荐：注册 Formspree，把得到的地址填入 `formEndpoint: 'https://formspree.io/f/xxxx'`，网页直接提交到邮箱

## 五、部署上线

1. 新建 GitHub 仓库（例如 `yiwu-appliance-website`），把本文件夹内容上传到 `main` 分支
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**
3. 推送后 Actions 自动部署，约 1–2 分钟后可访问 `https://<用户名>.github.io/yiwu-appliance-website/`
4. 绑定自己的域名：Settings → Pages → Custom domain 填 `www.yourdomain.com`，DNS 加一条 CNAME 指向 `<用户名>.github.io`，勾选 Enforce HTTPS
5. 绑定后把 `robots.txt` 和 `sitemap.xml` 里的网址换成正式域名

也可以直接把整个文件夹上传到任何静态服务器 / 对象存储，无需构建步骤。

## 六、注意事项

- 此站为展示 + 询盘型，不处理支付、订单和会员
- 产品参数、价格、认证与客户信息上线前请核对真实性
- 当前产品图为统一风格示意图，建议逐步换成 MIXDOR 真实产品实拍图


## 七、2026-12-10 完善记录

- 修复顶部「产品」入口进入空白商品详情的问题，统一进入产品目录。
- 首页精选产品改为跨品类展示，不再只显示前 8 款空气炸锅。
- 产品目录改为每批加载 24 款，支持中英文、型号、子类和规格关键词搜索，并保留筛选条件。
- 产品卡增加装箱数与 MOQ 信息；占位图按产品子类匹配，避免品类图片错位。
- 商品详情增加毛重/净重、MOQ、返回目录、结构化规格表和 Product 结构化数据。
- 询盘表单增加公司、国家/目的地、WhatsApp 和询盘类型，并支持直接通过 WhatsApp 发送完整询盘。
- 修正 GitHub Pages 仓库地址、canonical、Open Graph、robots 与 sitemap。
- 优化手机端产品双列布局、键盘焦点和语言/菜单无障碍状态。

### 上线前仍需确认

- 当前产品图仍以 SVG 示意图为主，建议优先替换热销型号的真实白底产品图。
- `10+ 年制造经验`、`100+ 出口国家地区` 等宣传数字上线前应按真实情况确认。
- 询盘表单目前未配置 `formEndpoint`，默认打开访客邮件客户端；如需网页直接收件，应配置 Formspree 或其他表单服务。
- 绑定正式域名后，需要同步更新 canonical、Open Graph、robots 和 sitemap 中的域名。
## 2026-12-10 第一阶段 B2B 优化

- 首页改为批发、OEM/ODM 与贴牌定位，按钮直达产品目录和 WhatsApp 报价。
- 产品卡增加 CBM、加入询价单；询价单保存在浏览器本地，可跨品类组合后通过 WhatsApp 发送。
- 目录增加子类、排序、只看热销筛选，筛选状态同步到 URL。
- 手机端增加产品目录、询价单、WhatsApp 底部快捷栏。
- 首页数据改为可核实的 249 款型号、8 大品类、OEM 与 ODM。

## 2026-12-10 产品图与详情字段更新

- 根据用户提供的两份产品 PDF，为 231 款产品接入对应产品图，并新增 SA-24081、SA-24082 两款产品；全站共 251 款。
- 产品详情仅保留品名、功率、PCS/CTN、箱规尺寸、CBM、重量；缺失字段不展示、不编造。
- 产品卡仅显示功率、PCS/CTN 与 CBM，目录搜索同步改为上述字段。
