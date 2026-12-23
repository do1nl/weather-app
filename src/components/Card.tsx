import { type ReactNode } from 'react'

type Props = {
  children: ReactNode,
  title: String
}

export default function Card({ children, title }: Props) {
  return (
    <div className="p-4 rounded-md bg-zinc-900 shadow-md flex flex-col gap-2 mx-10">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <div>
        {children}
      </div>
    </div>
  )
}