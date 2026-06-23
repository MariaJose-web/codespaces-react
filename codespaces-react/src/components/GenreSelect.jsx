import React, { useEffect, useRef, useState } from 'react'

function GenreSelect({ options = [], placeholder = 'Buscar género...' }) {
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState(options)
  const [show, setShow] = useState(false)
  const [selected, setSelected] = useState(null)
  const [highlight, setHighlight] = useState(0)
  const ref = useRef(null)

  useEffect(() => setFiltered(options), [options])

  useEffect(() => {
    const q = query.trim().toLowerCase()
    const f = options.filter((o) => o.toLowerCase().includes(q))
    setFiltered(f)
    setHighlight(0)
  }, [query, options])

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setShow(false)
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((h) => Math.min(h + 1, filtered.length - 1))
      setShow(true)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((h) => Math.max(h - 1, 0))
      setShow(true)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filtered.length > 0) {
        const choice = filtered[highlight] || filtered[0]
        setSelected(choice)
        setQuery(choice)
      } else if (query.trim().length > 0) {
        setSelected(query.trim())
      }
      setShow(false)
    }
  }

  function choose(option) {
    setSelected(option)
    setQuery(option)
    setShow(false)
  }

  return (
    <div className="genre-select" ref={ref}>
      <label className="genre-label">Género</label>
      <input
        className="genre-input"
        value={query}
        placeholder={placeholder}
        onChange={(e) => { setQuery(e.target.value); setShow(true) }}
        onFocus={() => setShow(true)}
        onKeyDown={handleKeyDown}
      />

      {show && (
        <ul className="genre-dropdown">
          {filtered.length === 0 && <li className="no-results">Sin resultados</li>}
          {filtered.map((opt, i) => (
            <li
              key={opt}
              className={i === highlight ? 'highlight' : ''}
              onMouseDown={(ev) => ev.preventDefault()}
              onClick={() => choose(opt)}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}

      <div className="genre-display">Seleccionado: <strong>{selected ?? '—'}</strong></div>
    </div>
  )
}

export default GenreSelect
