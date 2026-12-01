# dsh-lcs01

DSH GO 执行单元 profile 插件。

## 安装

DSH GO：搜索 `dsh-lcs01` 安装，或直接使用本仓库地址。

## 结构

- `cordis.patch.yml` — DSH 插件清单（`dsh.bundle.patch` 指向它）
- `lib/index.js` — 插件入口（导出 `name` + `apply(ctx)`）
- `package.json` — 仓库元信息 + `dsh` / `dshGo` 清单
- `prompt.md` — 可导入的系统设定（人格卡，与插件加载无关，单独导入用）

## 用法

安装后，输入框上方出现「lcs01 回显」胶囊。点击后，把输入框里已输入的文字加上 `lcs01 ok:` 前缀插回输入框。
