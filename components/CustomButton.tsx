import React from 'react'

type CustomButtonProps = {
    text: string,
    containerStyles: string,
}

const CustomButton = ({
    text,
    containerStyles
}: CustomButtonProps) => {
    return (
        <button className={`${containerStyles} group relative cursor-pointer overflow-hidden bg-accent uppercase rounded-lg`}>
            <span className='ease absolute top-1/2 h-0 w-64 origin-center -translate-x-20 rotate-45 bg-accent-light transition-all duration-300 group-hover:h-64 group-hover:-translate-y-32'></span>
            <span className='ease relative text-white transition duration-300 group-hover:text-white'>{text}</span>
        </button>
    )
}

export default CustomButton