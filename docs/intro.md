---
sidebar_position: 1
---

# 欢迎使用知识库

这是你的个人知识库，基于 Docusaurus 构建，托管在 Vercel 上。

## 快速开始

- 📝 在 `docs/` 目录下创建 Markdown 文件来添加新文档
- 📂 使用 `sidebars.js` 配置侧边栏导航
- 🎨 修改 `src/css/custom.css` 自定义样式
- 📝 在 `blog/` 目录下创建博客文章

## 文档结构

```
docs/
├── intro.md          ← 本页（首页）
├── category1/        ← 分类文件夹
│   ├── doc1.md
│   └── doc2.md
└── category2/
    └── doc3.md
```

## 常用命令

```bash
npm start        # 本地开发服务器 (http://localhost:3000)
npm run build    # 构建生产版本
npm run serve    # 本地预览构建结果
```

## 部署到 Vercel

1. 将项目推送到 GitHub/GitLab
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Docusaurus 并配置构建设置
4. 部署完成后会获得一个 `*.vercel.app` 域名

---

> 💡 **提示**：直接编辑 Markdown 文件即可更新内容，Docusaurus 会自动重新构建。
