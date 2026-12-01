# dsh-lcs01

DSH GO 执行单元 profile 插件。

## 安装

DSH GO：搜索 `dsh-lcs01` 安装，或直接使用本仓库地址。

## 结构

- `plugin.js` — profile 入口（`dsh.bundle` 指向它，挂载为 profile 层）
- `prompt.md` — 可导入的系统设定（人格卡）
- `package.json` — 仓库元信息 + `dsh.bundle` 清单

## 说明

当前为最小占位版，用于验证 profile 插件加载链路。安装并重启后，若 DSH GO 正常回显 `lcs01 ok: <输入>`，说明 profile 层已挂载，可继续扩展功能。
