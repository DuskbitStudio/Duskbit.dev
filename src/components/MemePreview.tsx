import { useEffect, useState } from 'react'
import './MemePreview.css'

const reactions = [
  { name: '好耶', keys: '开心 太好了 happy yeah', text: '٩(ˊᗜˋ*)و', eyes: 'M7 12h1v-1h2v1h1v1h-1v-1H8v1H7zm10 0h1v-1h2v1h1v1h-1v-1h-2v1h-1z', mouth: 'M11 15h6v3h-1v1h-4v-1h-1z' },
  { name: '摸鱼', keys: '困了 休息 sleepy', text: '(－ω－) zZ', eyes: 'M6 13h5v1H6zm11 0h5v1h-5z', mouth: 'M11 15h1v1h1v-1h2v1h1v-1h1v2h-3v-1h-1v1h-2z' },
  { name: '收到', keys: '好的 懂了 ok yes', text: '( •̀ ω •́ )✧', eyes: 'M8 11h2v3H8zm10 0h2v3h-2z', mouth: 'M11 15h1v1h4v-1h1v2h-6z' },
  { name: '疑惑', keys: '问号 不懂 what', text: '(・・?)', eyes: 'M6 10h5v1H6zm2 2h2v2H8zm10-3h4v1h-4zm0 3h2v2h-2z', mouth: 'M12 15h4v3h-4zm1 1v1h2v-1z' },
  { name: '无语', keys: '沉默 无奈 hmm', text: '(¬_¬ )', eyes: 'M6 11h5v1H8v2H6zm10 0h5v1h-3v2h-2z', mouth: 'M11 16h5v1h-5z' },
  { name: '开心', keys: '喜欢 爱心 love happy', text: '( ♥‿♥ )', eyes: 'M6 10h2v1h1v-1h2v3h-1v1H9v1H8v-1H7v-1H6zm11 0h2v1h1v-1h2v3h-1v1h-1v1h-1v-1h-1v-1h-1z', mouth: 'M12 16h1v1h2v-1h1v2h-4z' },
  { name: '震惊', keys: '啊 惊讶 哇 wow', text: 'Σ(°△°|||)', eyes: 'M6 10h5v5H6zm1 1v3h3v-3zm10-1h5v5h-5zm1 1v3h3v-3z', mouth: 'M13 15h2v1h1v3h-4v-3h1z' },
  { name: '委屈', keys: '难过 哭 可怜 sad', text: '(ಥ﹏ಥ)', eyes: 'M7 11h4v1H7zm10 0h4v1h-4zM8 13h2v2H8zm10 0h2v2h-2z', mouth: 'M11 17h1v-1h4v1h1v1h-2v-1h-2v1h-2z' },
]

const faces = [
  'M5 3h2v1h2v1h2v2h6V5h2V4h2V3h2v7h2v3h1v5h-2v2h-3v1H7v-1H4v-2H2v-5h1v-3h2Z',
  'M10 4h8v1h3v2h2v2h1v3h1v5h-1v3h-2v1h-3v1H9v-1H6v-1H4v-3H3v-5h1V9h1V7h2V5h3Z',
  'M7 2h4v2h1v3h4V4h1V2h4v2h1v5h2v2h1v7h-2v2h-3v1H8v-1H5v-2H3v-7h1V9h2V4h1Z',
]

function Sticker({ index }: { index: number }) {
  const reaction = reactions[index]
  return (
    <svg aria-hidden="true" className={`sticker tone-${index % 4}`} viewBox="0 0 28 24" shapeRendering="crispEdges">
      <path d={faces[index % 3]} fill="var(--face)" stroke="var(--outline)" strokeWidth="1.2" />
      <path d={reaction.eyes} fill={index === 5 ? 'var(--accent)' : 'currentColor'} fillRule="evenodd" />
      <path d={reaction.mouth} fill="currentColor" fillRule="evenodd" />
      <path fill="#ff976f" d="M5 15h3v1H5zm15 0h3v1h-3z" />
      {index === 7 && <path d="M8 15h2v6H8zm10 0h2v6h-2z" fill="#86bfe0" />}
    </svg>
  )
}

export function MemePreview() {
  const [query, setQuery] = useState('')
  const [feedback, setFeedback] = useState('')
  const search = query.trim().toLowerCase()
  const results = reactions.filter(item => `${item.name} ${item.keys} ${item.text}`.includes(search))

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 2600)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setFeedback(`已复制 ${text}`)
    } catch {
      setFeedback(`请手动复制 ${text}`)
    }
  }

  return (
    <div className="product-preview">
      <div className="preview-window">
        <div className="preview-top">
          <span className="mono">MeMeMio / Demo</span>
          <span aria-live="polite">{feedback || '点击复制颜文字'}</span>
        </div>
        <div className="preview-search">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
          </svg>
          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="搜索表情，试试「开心」"
            aria-label="搜索演示表情"
            maxLength={40}
          />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="清除搜索">×</button>}
        </div>
        <div className="sticker-grid">
          {results.map(item => (
            <button
              key={item.name}
              type="button"
              aria-label={`复制${item.name}的颜文字`}
              title={`${item.name} ${item.text}`}
              onClick={() => copy(item.text)}
            >
              <Sticker index={reactions.indexOf(item)} />
            </button>
          ))}
          {!results.length && <p role="status">没有匹配的表情，试试「摸鱼」</p>}
        </div>
      </div>
    </div>
  )
}
