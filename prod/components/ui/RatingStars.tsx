import Image from 'next/image'

type RatingStarsProps = {
  rating: number
  size?: number
  className?: string
}

export default function RatingStars({
  rating,
  size = 20,
  className = '',
}: RatingStarsProps) {
  const rounded = Math.round(rating)

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      role="img"
      aria-label={`Оценка ${rating} из 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Image
          key={index}
          src={
            index < rounded
              ? '/images/home/star-fill.svg'
              : '/images/home/star.svg'
          }
          width={size}
          height={size}
          alt=""
        />
      ))}
    </div>
  )
}