---
sidebar_position: 1
---

# 项目模板

通用项目模板和最佳实践。

## 项目结构

```
project/
├── src/
│   ├── components/    # 组件
│   ├── pages/         # 页面
│   └── utils/         # 工具函数
├── tests/             # 测试
├── docs/              # 文档
├── package.json
└── README.md
```

## 开发流程

1. 创建功能分支
2. 编写代码 + 测试
3. 提交 PR 并等待 Code Review
4. 合并到 main 并部署

## 代码规范

- 使用 ESLint + Prettier 统一代码风格
- 提交信息遵循 Conventional Commits
- 关键逻辑必须有注释
