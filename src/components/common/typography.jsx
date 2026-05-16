import React from 'react'

const Typography = ({ variant, effect, className,style, children }) => {

  const tagVariant = {
    h1:'h1',
    h2:'h2',
    h3:'h3',
    h4:'h4',
    h5:'h5',
    h6:'h6',
    p:'p',
    small:'small'
  }

  const effectStyle = {
    muted:"text-gray-400"
  }
  
 const variantStyle = {
  primary: "text-[#2196F3] font-bold"
}

  const tagStyle = {
    h1:"text-[18px] md:text-[30px] lg:text-[45px]",
    h2:"text-[16px] md:text-[26px] lg:text-[40px]", 
    h3:"text-[14px] md:text-[20px] lg:text-[25px]",
    h4:"text-[14px] md:text-[18px] lg:text-[23px]",
    h5:"text-[12px] md:text-[16px] lg:text-[18px]",
    h6:"text-[12px] md:text-[14px] lg:text-[16px] font-bold",
    p:"text-[12px] md:text-[14px] lg:text-[16px]",
    small:"text-[10px] md:text-[12px] lg:text-[14px]",
  }

  const Tag = tagVariant[variant]

  return (
    <Tag className={`${tagStyle[variant]} ${effectStyle[effect]} ${className} ${variantStyle[style]} `}>
      {children}
    </Tag>
  )
}

export default Typography