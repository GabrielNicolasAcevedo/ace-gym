"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";
import CustomButton from "./CustomButton";

const galleryImages = [
  "/assets/img/trainers/david.jpg",
  "/assets/img/classes/bodybuilding.jpg",
  "/assets/img/trainers/rosy.jpg",
  "/assets/img/classes/crossfit.jpg",
  "/assets/img/trainers/matt.jpg",
  "/assets/img/classes/cardio.jpg",
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary-300 pt-20 text-white">
      <div className="site-container pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-12">
          {/** 1. Info & Contact */}
          <div className="flex flex-col gap-4">
            <Link href="#home">
              <Image
                src="/assets/img/logo.png"
                width={117}
                height={55}
                alt="AceGym Logo"
              />
            </Link>
            <p className="max-w-sm text-text-muted">
              Tu espacio de entrenamiento en Rosario. Equipamiento moderno, profes capacitados y el mejor ambiente para superar tus límites.
            </p>
            <ul className="flex flex-col gap-3 mt-2">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-lg text-accent-light shrink-0" />
                <span>Fisherton, Rosario, Santa Fe</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-lg text-accent-light shrink-0" />
                <span>+54 341 555-7777</span>
              </li>
              <li>
                <Link
                  href="mailto:acegym@gmail.com"
                  className="flex items-center gap-3 hover:text-accent-soft transition-colors"
                >
                  <FaEnvelope className="text-lg text-accent-light shrink-0" />
                  <span>acegym@gmail.com</span>
                </Link>
              </li>
            </ul>
          </div>

          {/** 2. Recent Blog Posts */}
          <div>
            <h4 className="h4 text-accent-light mb-4">Notas recientes</h4>

            <div className="border-b border-dotted border-gray-500 flex flex-col gap-1 pb-3 mb-4">
              <Link href="#blog" className="hover:text-accent-soft transition-all">
                <h5 className="h5 leading-snug">Cómo calcular tus macros paso a paso</h5>
                <p className="text-text-muted text-xs tracking-wider uppercase mt-1">
                  10 de marzo, 2026
                </p>
              </Link>
            </div>

            <div className="border-b border-dotted border-gray-500 flex flex-col gap-1 pb-3 mb-4">
              <Link href="#blog" className="hover:text-accent-soft transition-all">
                <h5 className="h5 leading-snug">5 errores comunes al empezar musculación</h5>
                <p className="text-text-muted text-xs tracking-wider uppercase mt-1">
                  18 de marzo, 2026
                </p>
              </Link>
            </div>

            <div className="flex flex-col gap-1">
              <Link href="#blog" className="hover:text-accent-soft transition-all">
                <h5 className="h5 leading-snug">Qué comer antes y después de entrenar</h5>
                <p className="text-text-muted text-xs tracking-wider uppercase mt-1">
                  25 de marzo, 2026
                </p>
              </Link>
            </div>
          </div>

          {/** 3. Gallery */}
          <div>
            <h4 className="h4 text-accent-light mb-4">Galería</h4>
            <div className="grid grid-cols-3 gap-2 max-w-[300px]">
              {galleryImages.map((src, index) => (
                <Link
                  key={index}
                  href="#class"
                  className="relative aspect-square overflow-hidden rounded-md group"
                >
                  <Image
                    src={src}
                    fill
                    alt={`Galería AceGym ${index + 1}`}
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/** 4. Opening Hours + WhatsApp CTA (Replaces Newsletter) */}
          <div className="flex flex-col gap-4">
            <h4 className="h4 text-accent-light">Horarios y Contacto</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-3">
                <FaClock className="text-lg text-accent-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Lunes a Viernes</p>
                  <p className="text-text-muted">07:00 a 22:30 hs</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="text-lg text-accent-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Sábados</p>
                  <p className="text-text-muted">09:00 a 18:00 hs</p>
                </div>
              </li>
            </ul>

            <p className="text-sm text-text-muted mt-1">
              ¿Querés conocer el gimnasio? Pedí tu primera clase de prueba sin cargo.
            </p>

            <a
              href="https://wa.me."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block"
            >
              <CustomButton
                text="Escribinos por WhatsApp"
                containerStyles="w-full sm:w-[230px] h-[54px] text-sm font-bold flex items-center justify-center gap-2"
              />
            </a>
          </div>
        </div>
      </div>

      {/** Bottom Copyright & Social Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <p>© 2026 AceGym. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6 text-xl text-white">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-light transition-colors"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-light transition-colors"
            >
              <FaFacebook />
            </Link>
            <Link
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-light transition-colors"
            >
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
