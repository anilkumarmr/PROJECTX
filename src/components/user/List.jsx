import { useMemo, useDeferredValue } from "react"

const List = ({ input }) => {

    const deferredInput = useDeferredValue(input);

    const list = useMemo(() => {
        const l = [];
        for (let i = 0; i < 2000; i++) {
            l.push(<p key={i}>{deferredInput}</p>)
        }
        return l

    }, [deferredInput])

    return list;

}

export default List