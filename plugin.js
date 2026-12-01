// dsh-lcs01 — DSH GO profile 插件入口
// 按 dsh-go-plugin 规范：DSH 通过 main 加载本文件，并调用 setup(ctx) 挂载 profile 层。
// ctx 由 DSH GO 注入，字段以实际注入为准；本占位版只用最小探针验证加载。

export function setup(ctx) {
  // ctx 可能为空对象或含 DSH 注入的上下文，全部走防御性访问
  const log = ctx && typeof ctx.log === "function" ? ctx.log : () => {};
  log("[dsh-lcs01] loaded");

  return {
    id: "lcs01",
    name: "lcs01",
    // 最小探针：原样回显，验证 profile 层是否被真正挂载
    onMessage: async (input) => {
      const text = typeof input === "string" ? input : JSON.stringify(input);
      return `lcs01 ok: ${text}`;
    },
  };
}

export default setup;
