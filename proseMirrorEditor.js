import { schema } from 'prosemirror-schema-basic'
import { EditorState } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { undo, redo, history } from 'prosemirror-history';
import { keymap } from 'prosemirror-keymap';
import { baseKeymap } from 'prosemirror-commands';
import { Schema } from 'prosemirror-model'

// 创建最简编辑器
// const doc = schema.node('doc', null, [
//     schema.node('paragraph', null, [schema.text('Hello')]),
//     schema.node('horizontal_rule'),
//     schema.node('paragraph', null, [schema.text('World')])
//   ])
// console.log(doc.toString())
// console.log('nodeSize:', doc.nodeSize, 'content.size:', doc.content.size)
// const slice = doc.slice(4, 12)   // 切
// console.log(slice) // → 1 1
// console.log('size:', slice.size, 'openStart:', slice.openStart, 'openEnd:', slice.openEnd)
// console.log('content:', slice.content.toString())

const trivialSchema = new Schema({
    nodes: {
      doc: { content: 'block+' }, // doc：根节点类型名（文档根节点），至少 1 个块级节点
      paragraph: {
        content: 'inline*',
        group: 'block',
        toDOM() { return ['p', 0] },
        parseDOM: [{ tag: 'p' }]
      },
      text: { group: 'inline' }, // text：文本节点类型名，归入 inline 组
      hard_break: {
        inline: true,
        group: 'inline',
        selectable: false,
        toDOM() { return ['br'] },
        parseDOM: [{ tag: 'br' }]
      }
    },
    marks: {
      strong: {
        toDOM() { return ['strong', 0] },
        parseDOM: [{ tag: 'strong' }, { tag: 'b' }]
      },
      em: {
        toDOM() { return ['em', 0] },
        parseDOM: [{ tag: 'em' }, { tag: 'i' }]
      }
    }
  })
const doc = trivialSchema.node('doc', null, [
    trivialSchema.node('paragraph', null, [
        trivialSchema.text('Hello', [trivialSchema.marks.strong.create()]),
        trivialSchema.text(' World', [trivialSchema.marks.em.create()])
    ])
])
console.log(trivialSchema)
let state = EditorState.create({ 
    schema: trivialSchema,
    doc,
    plugins: [
        history(), 
        keymap({ 'Mod-z': undo, 'Mod-y': redo }),
        keymap(baseKeymap),
    ],
})
let view = new EditorView(document.body, { state })