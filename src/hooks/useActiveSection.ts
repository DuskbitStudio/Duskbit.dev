import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const visible = new Set<string>()
    const order = [...ids].reverse()
    let atEnd = false
    function update() {
      setActive(atEnd ? order[0] : order.find(id => visible.has(id)) ?? '')
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      update()
    }, { rootMargin: '-32% 0px -54% 0px' })

    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }

    const end = new IntersectionObserver(([entry]) => {
      atEnd = entry.intersectionRatio >= .99
      update()
    }, { threshold: .99 })
    const footer = document.querySelector('footer')
    if (footer) end.observe(footer)
    return () => {
      end.disconnect()
      observer.disconnect()
    }
  }, [ids])

  return active
}
