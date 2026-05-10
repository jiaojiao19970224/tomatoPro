# 桌面版番茄钟

一个基于 Electron 的简洁番茄钟应用。

## 功能

- 25 分钟专注 + 5 分钟休息的标准番茄工作法
- 开始 / 暂停 / 继续 / 重置
- 模式切换时声音提醒和系统通知
- 已完成番茄数统计
- 工作和休息模式有不同的视觉主题

## 安装

确保已安装 [Node.js](https://nodejs.org/)（v16 或更高版本），然后在项目目录下执行：

```bash
npm install
```

## 运行

```bash
npm start
```

## 打包成可执行文件（可选）

如需打包为独立的 .exe 安装包，可以安装 electron-builder：

```bash
npm install --save-dev electron-builder
```

然后在 `package.json` 中添加打包脚本，运行 `npm run build` 即可生成安装包。

## 文件结构

```
.
├── package.json    # 项目配置
├── main.js         # Electron 主进程
├── index.html      # 界面
├── renderer.js     # 计时逻辑
└── README.md
```
