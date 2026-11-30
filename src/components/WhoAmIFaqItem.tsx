type FaqItem = {
  question: string
  answer: string
}

type WhoAmIFaqItemProps = {
  index: number
  faq: FaqItem
  numberLabel: string
}

function WhoAmIFaqItem ({
  index,
  faq,
  numberLabel
}: WhoAmIFaqItemProps) {
  return (
    <details className='who-am-i-faq'>
      <summary className='who-am-i-faq-button'>
        <span className='who-am-i-faq-text'>
          <span className='who-am-i-faq-number'>{numberLabel}</span>
          <span className='who-am-i-faq-question'>{faq.question}</span>
        </span>
        <span className='who-am-i-faq-icon' aria-hidden='true'>
          <span className='who-am-i-faq-arrow' />
        </span>
      </summary>
      <div id={`faq-panel-${index}`} className='who-am-i-faq-panel'>
        <p className='who-am-i-faq-answer'>{faq.answer}</p>
      </div>
    </details>
  )
}

export default WhoAmIFaqItem
