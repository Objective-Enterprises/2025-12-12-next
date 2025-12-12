'use client'

import { useState } from 'react'

export default async function Home() {
  const [guest, setGuest] = useState('')

  return (
    <>
      <div>Party App</div>

      <div>Invite Guest</div>
      <form
        onSubmit={async (event) => {
          event.preventDefault()
          await fetch('/api/invite', {
            method: 'POST',
            body: JSON.stringify({ guest })
          })
        }}
      >
        <input
          className="border border-black"
          value={guest}
          onChange={(event) => setGuest(event.target.value)}
        />
        <button
          className='border border-black'
        >
          Invite
        </button>
      </form>
    </>
  )
}
