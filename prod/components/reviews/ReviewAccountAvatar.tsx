import Image from 'next/image'

const ACCOUNT_ICON = '/images/logo-crop-outline.svg'


export default function ReviewAccountAvatar() {
  return (
    <div
      className={`flex shrink-0 items-end justify-center rounded-[10px] bg-[var(--color-beige-100)] border border-[var(--color-beige-300)] h-[36px] w-[36px] overflow-hidden`}
      aria-hidden
    >
      <Image src={ACCOUNT_ICON} alt="" width={36} height={36} className="shrink-0 object-contain w-full h-full max-w-[36px] max-h-[34px]" />
    </div>
  )
}
