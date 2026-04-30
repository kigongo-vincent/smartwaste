import { HTMLAttributes, ReactNode } from 'react'
import Empty from './Empty'


export interface Props<T> extends HTMLAttributes<HTMLDivElement> {
    items: T[]
    render: (item: T, index: number) => ReactNode
}

const FlexRender = <T,>({ items, render, ...attr }: Props<T>) => {
    return (
        <div {...attr}>
            {
                items?.length == 0
                    ?
                    <Empty />
                    :
                    items?.map(render)
            }
        </div>
    )
}

export default FlexRender