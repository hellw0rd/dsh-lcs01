// dsh-lcs01 — DSH 插件入口（占位版）
// 目标：先验证「能装上、能加载、能回显」，再谈具体功能。
// 注意：setup(ctx) 的 ctx 字段名以手机端 DSH GO 实际注入为准，
//       若对不上，改这里的一处引用即可。

export function setup(ctx) {
  console.log("[dsh-lcs01] loaded");

  return {
    onMessage: async (input) => {
      // 最小探针：原样回显，确认插件链路通
      return `lcs01 ok: ${input}`;
    },
  };
}

// 兼容某些 load 方式直接拿函数
export default setup;
