import { useEffect } from 'react'
import memorialPortrait from '../assets/senior-advocate-rajagopalan.png'
import closeIcon from '../assets/modal-close.svg'
import './MemorialModal.css'

interface MemorialModalProps {
  onClose: () => void
}

function MemorialModal({ onClose }: MemorialModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="memorial-overlay">
      <button
        className="memorial-backdrop"
        type="button"
        aria-label="Close memorial"
        onClick={onClose}
      />
      <section
        className="memorial-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="memorial-title"
      >
        <div className="memorial-portrait-panel">
          <figure className="memorial-portrait">
            <img src={memorialPortrait} alt="T. R. Rajagopalan" />
          </figure>
          <p className="memorial-caption">In loving memory</p>
        </div>

        <div className="memorial-content">
          <button
            className="memorial-close"
            type="button"
            aria-label="Close memorial"
            onClick={onClose}
          >
            <img src={closeIcon} alt="" />
          </button>

          <header className="memorial-header">
            <p className="memorial-eyebrow">In Fond Remembrance</p>
            <h2 id="memorial-title">T. R. Rajagopalan</h2>
            <p className="memorial-dates">February 1942 – November 2026</p>
            <p className="memorial-credentials">
              Senior Advocate <span aria-hidden="true">|</span> First Additional Advocate General of Tamil Nadu
            </p>
          </header>

          <div className="memorial-biography">
            <p>
              T. R. Rajagopalan was a distinguished Senior Advocate of the Madras High Court whose
              association with the legal profession spanned over five decades. He belonged to a
              generation of advocates for whom the practice of law was not merely a profession,
              but a calling that demanded discipline, integrity, intellectual rigour and an abiding
              respect for the institution of the Court.
            </p>
            <p>
              Known for his profound understanding of the law, meticulous preparation and measured
              advocacy, he earned the respect of the Bench and the Bar through his professional
              conduct, command over legal principles and unwavering commitment to the profession.
            </p>
            <p>
              He was the first Additional Advocate General of Tamil Nadu, serving from 1997 to
              2001. In this historic capacity, he shouldered responsibilities across an
              exceptionally wide range of government portfolios and represented the interests of
              the State in important legal proceedings. His tenure reflected the confidence placed
              in his legal acumen, breadth of experience and ability to handle matters of
              considerable public importance.
            </p>
            <p>
              Beyond his professional accomplishments, one of his most enduring contributions was
              the influence he had on the generations of advocates who had the privilege of working
              with him. He was a teacher in the truest sense, imparting not merely legal knowledge
              but also the values, discipline and commitment required to build a life in the legal
              profession.
            </p>
            <p>
              His chambers were a place of learning, where preparation mattered, hard work was
              expected and the finer aspects of advocacy were taught through example. His lessons
              went far beyond books and legal principles. He taught young advocates how to approach
              a brief, how to prepare for Court, how to develop an argument and, above all, how to
              conduct themselves as members of the Bar. He believed that success in the profession
              was built through perseverance, integrity, patience and an uncompromising commitment
              to one’s work.
            </p>
          </div>

          <section className="memorial-tribute" aria-labelledby="memorial-tribute-title">
            <h3 id="memorial-tribute-title">A Personal Tribute</h3>
            <p>
              To me, T. R. Rajagopalan was much more than my Senior. He was an elder brother to my
              late father, and in the years that followed my father’s passing, he became an
              important guiding presence in my life.
            </p>
            <p>
              He took a personal interest in my journey in the legal profession and played an
              immeasurable role in shaping the lawyer I am today. His guidance, encouragement and
              expectations helped shape not only my understanding of the law but also my approach
              to the profession and the responsibilities that come with it.
            </p>
            <p>
              He was my mentor, my guide, my guru and, in every sense, my godfather in the
              profession. Whatever I have become as a lawyer carries, in no small measure, the
              imprint of his influence. My gratitude to him is immeasurable.
            </p>
            <p>
              His passing is therefore deeply personal. I have lost a mentor, a guide, a guru and
              someone who stood in the place of an elder in my life. The absence of his counsel and
              guidance will be felt in ways that words can scarcely express.
            </p>
            <p>
              His life and career stand as a testament to the values he upheld and the profession
              to which he devoted himself. His legacy will endure not merely in his years of
              distinguished practice, but in the standards he set, the lessons he imparted and the
              lives he shaped.
            </p>
            <blockquote>
              His voice may have fallen silent, but his lessons will continue to guide me. His
              presence may be missed, but his influence will remain with me throughout my life.
            </blockquote>
          </section>

          <div className="memorial-action">
            <button type="button" onClick={onClose}>
              Continue to website
            </button>
          </div>
        </div>

        <button
          className="memorial-close memorial-close-mobile"
          type="button"
          aria-label="Close memorial"
          onClick={onClose}
        >
          <img src={closeIcon} alt="" />
        </button>
      </section>
    </div>
  )
}

export default MemorialModal
