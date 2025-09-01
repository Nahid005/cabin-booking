'use client'

export default function GlobalError({error, reset}) {
  return (
    <html>
      <body>
        <h1 className='text-3xl font-semibold'>Something went wrong!</h1>
        <p className='text-lg'>{error.message}</p>
        <button onClick={reset} className='inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg'>
        Try again
      </button>
      </body>
    </html>
  )
}