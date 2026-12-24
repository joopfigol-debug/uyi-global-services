# U益出海展示网站

GitHub Pages 静态展示站，使用原生 HTML / CSS / JavaScript，无依赖构建步骤。

## 维护入口

- `index.html`：页面结构、固定文案、SEO 描述。
- `styles.css`：颜色、排版、响应式布局与动画。
- `content.js`：业务模块和联系入口的数据。增删业务只需编辑 `serviceModules` 数组；调整 TG 地址编辑 `contactLinks`。
- `assets/`：品牌图片与生态图。

## 发布

仓库已配置 GitHub Actions 发布。后续推送到 `main` 分支后，工作流会自动部署到 https://joopfigol-debug.github.io/uyi-global-services/。自定义域名需另行注册并配置 DNS；GitHub Pages 不提供域名购买。

