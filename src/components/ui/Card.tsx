import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export function Card({ className, ...props }: ComponentProps<'article'>) {
  return <article data-spotlight className={cn('surface-card', className)} {...props} />
}
