export const name = 'dsh-lcs01'

export function apply(ctx) {
  ctx.inject(['dshGo'], (ctx) => {
    // 点输入框上方那个「lcs01 回显」，把输入框文字回显进输入框
    ctx.dshGo.on('lcs01-echo', (scope, event) => {
      const zh = !String(event.locale).startsWith('en')
      const text = (scope.draft ?? '').trim()
      if (text === '') return { toast: zh ? '输入框里没有文字' : 'The draft is empty' }
      return { insert: `lcs01 ok: ${text}` }
    })
  })
}
