interface HighlightedTextProps {
    text: string
    className?: string
  }
  
  export default function HighlightedText({
    text,
    className = 'text-highlight',
  }: HighlightedTextProps) {
    return (
      <>
        {text.split(/\[\[(.*?)\]\]/g).map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className={className}>
              {part}
            </span>
          ) : (
            part
          )
        )}
      </>
    )
  }