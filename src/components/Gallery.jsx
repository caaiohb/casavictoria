import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineX, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi'

const BIG = 'col-span-2 lg:row-span-2'

const IMAGES = [
  { file: 'fachada', label: 'Fachada em perspectiva', span: BIG },
  { file: 'gourmet', label: 'Espaço gourmet com churrasqueira e piscina' },
  { file: 'sala-integrada', label: 'Sala, jantar e cozinha integrados' },
  { file: 'cozinha', label: 'Cozinha com ilha' },
  { file: 'jantar', label: 'Sala de jantar' },
  { file: 'piscina', label: 'Piscina com deck', span: BIG },
  { file: 'estar', label: 'Sala de estar e escada' },
  { file: 'sala-tv', label: 'Sala de TV' },
  { file: 'lounge-piscina', label: 'Lounge externo ao lado da piscina' },
  { file: 'suite-principal', label: 'Suíte principal' },
  { file: 'banheiro-suite', label: 'Banheiro da suíte principal' },
  { file: 'suite-2', label: 'Segunda suíte' },
  { file: 'suite-2-bancada', label: 'Bancada de trabalho na segunda suíte' },
  { file: 'suite-3', label: 'Terceira suíte' },
  { file: 'suite-terreo', label: 'Suíte do térreo' },
  { file: 'banheiro-gourmet', label: 'Banheiro de apoio do espaço gourmet' },
  { file: 'varanda', label: 'Varanda superior' },
  { file: 'fachada-entardecer', label: 'Fachada ao entardecer' },
].map((img) => ({
  ...img,
  src: `/images/projeto/${img.file}.jpg`,
  thumb: `/images/projeto/${img.file}-mini.webp`,
}))

export default function Gallery() {
  const [index, setIndex] = useState(null)

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length)
  const next = () => setIndex((i) => (i + 1) % IMAGES.length)

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  return (
    <section id="galeria" className="bg-champagne-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-14 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-dourado mb-4">Galeria</p>
            <h2 className="font-display text-4xl md:text-5xl text-verde-900">Um passeio pela residência</h2>
          </div>
          <p className="text-sm text-tinta/50 max-w-xs">Clique em qualquer imagem para ampliar e navegar pela coleção completa.</p>
        </div>

        <p className="text-xs text-tinta/40 mb-8 italic">
          O vídeo e as imagens exibidos são referentes ao projeto desenvolvido para a Casa Victória. Móveis,
          eletrodomésticos e itens de decoração são meramente ilustrativos.
        </p>

        <div className="aspect-video w-full mb-3 overflow-hidden bg-verde-950">
          <iframe
            className="h-full w-full"
            src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7531148103375261696?compact=1"
            title="Vídeo de apresentação da Casa Victória"
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px] gap-2 sm:gap-3">
          {IMAGES.map((img, i) => (
            <motion.button
              key={img.src}
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className={`relative group overflow-hidden text-left ${img.span || ''}`}
            >
              <img
                src={img.thumb}
                alt={img.label}
                loading="lazy"
                className="h-full w-full object-cover aspect-video lg:aspect-auto transition-transform duration-700 group-hover:scale-110"
              />
            </motion.button>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-verde-950/97 flex items-center justify-center p-4 md:p-10"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 text-champagne-50 text-3xl hover:text-dourado-light transition-colors"
              aria-label="Fechar"
            >
              <HiOutlineX />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-3 md:left-8 text-champagne-50 text-3xl hover:text-dourado-light transition-colors"
              aria-label="Imagem anterior"
            >
              <HiOutlineChevronLeft />
            </button>

            <motion.div
              key={IMAGES[index].src}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={IMAGES[index].src}
                alt={IMAGES[index].label}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
              <p className="text-center text-xs text-champagne-100/40 mt-4">
                {index + 1} / {IMAGES.length}
              </p>
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-3 md:right-8 text-champagne-50 text-3xl hover:text-dourado-light transition-colors"
              aria-label="Próxima imagem"
            >
              <HiOutlineChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
