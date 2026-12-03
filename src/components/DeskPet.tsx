import { useState } from 'react'

const portraits = {
  Fox: ' /\\   /\\\n(  o.o  )\n \\  v  /',
  Cat: ' /\\_/\\\n( o.o )\n > ^ <',
}
type Pet = keyof typeof portraits
type Options = { pet: Pet; paused: boolean; hidden: boolean }
const key = 'markdown-arena:desk-pet'
function read(): Options {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '{}')
    return { pet: value.pet === 'Cat' ? 'Cat' : 'Fox', paused: value.paused === true, hidden: value.hidden === true }
  } catch { return { pet: 'Fox', paused: false, hidden: false } }
}

export default function DeskPet() {
  const [options, setOptions] = useState(read)
  function update(change: Partial<Options>) {
    const next = { ...options, ...change }
    setOptions(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Optional browser storage */ }
  }
  return <div className="pet-den">
    {!options.hidden && <pre className="pet-face" data-paused={options.paused} aria-hidden="true">{portraits[options.pet].split('o.o')[0]}<span className="eyes">o.o</span>{portraits[options.pet].split('o.o')[1]}</pre>}
    <details><summary>Fireside</summary>
      <div className="pet-options">{!options.hidden && <pre className="pet-face compact-pet" data-paused={options.paused} aria-hidden="true">{portraits[options.pet].split('o.o')[0]}<span className="eyes">o.o</span>{portraits[options.pet].split('o.o')[1]}</pre>}<label>Companion <select aria-label="Companion" value={options.pet} onChange={event => update({ pet: event.target.value as Pet })}>
        <option>Fox</option><option>Cat</option></select></label>
        <label><input type="checkbox" checked={options.paused} onChange={event => update({ paused: event.target.checked })} /> Pause motion</label>
        <label><input type="checkbox" checked={options.hidden} onChange={event => update({ hidden: event.target.checked })} /> Hide companion</label>
      </div>
    </details>
  </div>
}
