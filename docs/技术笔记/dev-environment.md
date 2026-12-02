---
sidebar_position: 1
---

# 开发环境配置

记录当前开发环境的配置要点。

## 已安装工具

| 工具 | 版本 | 用途 |
|------|------|------|
| Node.js | v22.x | 前端/后端运行环境 |
| Python | 3.12.x | 脚本、数据分析 |
| Git | 2.47.x | 版本控制 |
| Docker | 4.72.x | 容器化部署 |
| VS Code | 最新 | 代码编辑器 |

## 常用快捷键

### VS Code
- `Ctrl + \`` - 打开终端
- `Ctrl + P` - 快速打开文件
- `Ctrl + Shift + F` - 全局搜索

## 环境变量配置

在 PowerShell Profile 中统一管理：
```powershell
# UTF-8 控制台编码
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
```
