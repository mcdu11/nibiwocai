# 你比我猜

一个支持自定义词库、暗色模式和移动端安装的中文词条游戏。

## 开发

需要 Node.js 22.22.2 或更新版本，以及 Yarn 1。安装依赖：

```sh
yarn install --frozen-lockfile
yarn start
```

开发服务器默认运行在 `http://localhost:3000/nibiwocai/`。

```sh
yarn test:run  # 运行全部测试
yarn lint      # 检查代码
yarn build     # 类型检查并构建到 dist/
```

推送到 `main` 后，GitHub Actions 使用 Node.js 24 构建并部署 `dist/` 到 GitHub Pages。Vite 的基础路径是 `/nibiwocai/`；如部署到其他路径，请同步调整 `vite.config.mts`。
