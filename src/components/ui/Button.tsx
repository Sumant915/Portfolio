import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

type ButtonProps =
  | (ComponentProps<'button'> & { href?: never })
  | (ComponentProps<'a'> & { href: string })

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { className, ...link } = props
    return <a className={cn('button', className)} {...link} />
  }

  const { className, type = 'button', ...button } = props
  return <button type={type} className={cn('button', className)} {...button} />
}
