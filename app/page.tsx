'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaInstagram, FaStar } from 'react-icons/fa'

const menuItems = [
  {
    name: 'Signature Espresso',
    price: '$8',
    desc: 'Premium roasted espresso with luxurious crema.'
  },
  {
    name: 'Bohemian Chai',
    price: '$10',
    desc: 'Authentic handcrafted spiced chai experience.'
  },
  {
    name: 'Cold Brew Reserve',
    price: '$12',
    desc: 'Slow-steeped bold cold brew for coffee lovers.'
  },
]

const gallery = [
  '/images/gallery1.jpg',
  '/images/gallery2.jpg',
  '/images/gallery3.jpg',
  '/images/gallery4.jpg',
  '/images/gallery5.jpg',
  '/images/gallery6.jpg',
  '/images/gallery7.jpg',
  '/images/gallery8.jpg'
]

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <Image
          src="/images/hero.jpg"
          fill
          alt="Cafe"
          className="object-cover opacity-50"
        />

        <div className="relative z-10 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-8xl font-bold tracking-wide"
          >
            Bohemian House
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-lg md:text-2xl text-gray-300"
          >
            Espresso • Chai • Luxury Experience
          </motion.p>

          <button className="mt-8 px-8 py-4 border border-white hover:bg-white hover:text-black transition-all rounded-full">
            Reserve Table
          </button>
        </div>
      </section>


      {/* ABOUT */}
      <section className="py-24 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Luxury Coffee Culture</h2>
        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-8">
          Experience handcrafted espresso, authentic chai, and an unforgettable cafe atmosphere inspired by artistic bohemian culture.
        </p>
      </section>


      {/* MENU */}
      <section className="py-24 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold text-center mb-16">Signature Menu</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="border border-zinc-800 p-8 rounded-3xl backdrop-blur-lg"
            >
              <h3 className="text-2xl font-semibold mb-2">{item.name}</h3>
              <p className="text-gray-400 mb-4">{item.desc}</p>
              <span className="text-amber-400 text-xl">{item.price}</span>
            </motion.div>
          ))}
        </div>
      </section>


      {/* GALLERY */}
      <section className="py-24 px-6 md:px-20">
        <h2 className="text-4xl font-bold text-center mb-16">Gallery</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-3xl"
            >
              <Image
                src={img}
                width={500}
                height={500}
                alt="Gallery"
                className="object-cover h-[300px] w-full"
              />
            </motion.div>
          ))}
        </div>
      </section>


      {/* REVIEWS */}
      <section className="py-24 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-4xl font-bold text-center mb-16">Google Reviews</h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[1,2,3].map((review) => (
            <div key={review} className="border border-zinc-800 p-8 rounded-3xl">
              <div className="flex gap-1 text-yellow-400 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-400">
                Incredible atmosphere, premium coffee, and beautiful aesthetic. One of the best cafe experiences.
              </p>
            </div>
          ))}

        </div>
      </section>


      {/* RESERVATION */}
      <section className="py-24 px-6 md:px-20">
        <h2 className="text-4xl font-bold text-center mb-16">Reserve a Table</h2>

        <form className="max-w-3xl mx-auto grid gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email"
            className="bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
          />

          <input
            type="date"
            className="bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
          />

          <textarea
            placeholder="Special Request"
            rows={5}
            className="bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
          />

          <button className="bg-white text-black py-4 rounded-full font-semibold hover:opacity-80 transition-all">
            Submit Reservation
          </button>
        </form>
      </section>


      {/* INSTAGRAM */}
      <section className="py-24 px-6 md:px-20 bg-zinc-950 text-center">
        <FaInstagram className="text-5xl mx-auto mb-6" />

        <h2 className="text-4xl font-bold mb-4">Instagram</h2>

        <p className="text-gray-400 mb-8">
          @bohemianchai
        </p>

        <a
          href="https://instagram.com/bohemianchai"
          target="_blank"
          className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all"
        >
          Visit Instagram
        </a>
      </section>


      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-zinc-900">
        © 2026 Bohemian House of Espresso + Chai
      </footer>

    </main>
  )
}