

export interface Props extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {

}

const Input = ({ className, ...attr }: Props) => {
    return (
        <div className="bg-pale flex px-4 rounded-xl items-center h-14 w-full">
            <input className={`flex-1 outline-0 ${className}`} {...attr} />
        </div>
    )
}

export default Input