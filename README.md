# 林间来信 · 个人博客

一个使用纯 HTML、CSS 和 JavaScript 制作的中文个人博客，适配手机与桌面浏览器，无需构建步骤。

## 本地预览

直接用浏览器打开 `index.html` 即可。也可以在仓库目录运行：

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000。

## 发布到 GitHub Pages

1. 打开仓库 **Settings → Pages**。
2. 在 **Build and deployment** 中选择 **Deploy from a branch**。
3. 选择 `main` 分支和 `/ (root)` 文件夹并保存。
4. 等待 GitHub Pages 发布完成，网站地址为： https://hanshuiqingzhou.github.io/bokezhan/

## 个性化

- 修改 `index.html` 中的站点名称、介绍、文章卡片和联系邮箱。
- 在 `script.js` 的 `articles` 对象中编辑文章正文。
- 在 `style.css` 中调整颜色、字体和布局。

当前文章是用于预览的示例内容，请替换成你自己的故事与资料。
