import React from 'react'
import { useTranslation } from 'react-i18next'
import hero from '../assets/hero.png'

function Hero() {
  const { t } = useTranslation()

  return (
    <section className="grid md:grid-cols-2 items-center px-6 py-10 gap-8">
      <div>
        <h2 className="text-2xl md:text-4xl font-bold mb-4">{t('title')}</h2>
        <p className="mb-6 max-w-md">{t('desc')}</p>
        <button className="bg-orange-400 text-white px-6 py-2 rounded-full">
          {t('button')}
        </button>
      </div>
      <div>
        <img
          src={hero}
          alt="hero"
          className="w-full rounded-lg shadow-lg"
        />
      </div>
    </section>
  )
}

export default Hero



