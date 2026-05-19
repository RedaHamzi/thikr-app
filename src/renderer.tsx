import { ReactNode } from 'react'

interface RendererProps {
  children?: ReactNode
}

export const Renderer = ({ children }: RendererProps) => {
  return (
    <html>
      <head>
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
