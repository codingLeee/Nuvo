'use client'
import React, { InputHTMLAttributes, forwardRef, useState } from 'react'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import Email from '@/public/assets/contact/email.png'
import Ins from '@/public/assets/contact/ins.png'
import Sure from '@/public/assets/contact/sure.png'
import LetterMobile from '@/public/assets/contact/letterMobile.png'
import { useForm } from '@formspree/react'

interface NoBorderInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

const Input = forwardRef<HTMLInputElement, NoBorderInputProps>(
  ({ className = '', ...props }, ref) => {
    const baseClasses =
      'border-0 outline-none focus:outline-none focus:ring-0 border-b-[2px] border-[#8D8D8D] w-full'
    const inputClasses = `${baseClasses} ${className}`.trim()

    return (
      <input
        ref={ref}
        type="text"
        className={inputClasses}
        {...props}
        style={{
          height: '40px',
          lineHeight: '40px',
        }}
      />
    )
  },
)

export default function Contact() {
  const [select, setSelect] = useState(0)
  const [state, handleSubmit] = useForm('mkgdvgwn')
  const options = [
    'Payments & Stablecoin Networks',
    'Chains & Ecosystems',
    'Institutions & Custodians',
    'Exchanges & Trading Venues',
  ]
  return (
    <div className="w-full bg-[#fff] md:bg-[#FAFAFA] text-[#000] pb-20 relative">
      <p
        className={`text-[40px] md:text-[56px] ${spacegrotesk.className} mb-6 ml-5 md:mt-0 pt-20 text-left md:text-center`}
      >
        Contact US
      </p>
      <p
        className={`text-[20px] text-[#425466] mb-6 md:mb-12 ml-5 md:mt-0 text-left md:text-center`}
      >
        Any question or remarks? Just write us a message!
      </p>
      <Image
        src={LetterMobile}
        alt=""
        width={265}
        height={140}
        className="absolute right-10 top-5 block md:hidden"
      />
      <Container>
        <div className="bg-[#fff] px-5 py-10 md:py-20 rounded-[10px] text-[18px] flex gap-12">
          <div className="hidden md:block text-[#fff] p-8 w-[500px] rounded-[10px] bg-[#000] h-[650px] relative overflow-hidden">
            <div className="absolute w-[270px] h-[270px] rounded-[50%] bg-[rgba(255,255,255,0.1)] right-[-135px] bottom-[-135px]"></div>
            <div className="absolute w-[140px] h-[140px] rounded-[50%] bg-[rgba(255,255,255,0.1)] right-[35px] bottom-[35px]"></div>
            <Image
              src={Ins}
              alt=""
              width={32}
              height={32}
              className="absolute left-8 bottom-8"
            />
            <p className={`text-[28px] ${spacegrotesk.className} mb-3`}>
              Contact Information
            </p>
            <p className={`text-[#C9C9C9] mb-8`}>Nuvo Technology Ltd.</p>
            <div className="flex items-center gap-4">
              <Image src={Email} alt="" width={24} height={24} />
              <p>bd@nuvosphere.io</p>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col justify-center flex-1 gap-5">
              <div>
                <p className="text-[#8D8D8D] mb-3">Name</p>
                <Input type="text" name="Name" />
              </div>
              <div>
                <p className="text-[#8D8D8D] mb-3">Email</p>
                <Input type="text" name="Email" />
              </div>
              <div>
                <p className="text-[#8D8D8D] mb-3">Company</p>
                <Input type="text" name="Company" />
              </div>
              <div>
                <p className="text-[#000] mb-3 font-bold">
                  What best describes you?
                </p>
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-6`}>
                  <select
                    name="describes"
                    value={options[select]}
                    required
                    className="hidden"
                  >
                    {options.map((t, i) => (
                      <option value={t} key={i}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {options.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 cursor-pointer"
                      onClick={() => setSelect(i)}
                    >
                      <div>
                        {select == i ? (
                          <Image src={Sure} alt="" width={16} height={16} />
                        ) : (
                          <div className="w-4 h-4 rounded-[50%] bg-[#ccc]"></div>
                        )}
                      </div>
                      <p className="text-[12px]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#8D8D8D] mb-3">
                  What are you exploring with NUVO?
                </p>
                <Input
                  type="text"
                  name="exploring"
                  placeholder="Write your message.."
                />
              </div>
              <div className="flex mt-10">
                <button
                  type="submit"
                  disabled={state.submitting}
                  className={`flex px-4 h-[40px] rounded-md bg-[#000] text-[#fff] items-center justify-center cursor-pointer hover:opacity-90 ${spacegrotesk.className}`}
                >
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div>
      </Container>
    </div>
  )
}
