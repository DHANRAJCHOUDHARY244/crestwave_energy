import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail } from 'lucide-react'
import { navLinks, phone } from '@/data/nav'

const footerLinks = {
  Solutions: [
    { label: 'Solar Panels', href: '/our-product' },
    { label: 'Battery Storage', href: '/our-product' },
    { label: 'Air Conditioning', href: '/our-product' },
    { label: 'Hot Water', href: '/our-product' },
  ],
  Company: [
    { label: 'About Us', href: '/about-us' },
    // { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/about-us' },
    { label: 'Contact', href: '/contact-us' },
  ],
  Support: [
    { label: 'FAQ', href: '/resources' },
    { label: 'Warranty', href: '/resources' },
    { label: 'Rebates', href: '/rebate' },
    { label: 'Service Areas', href: '/contact-us' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#08121E] border-t border-[#2A3A4C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/Logo_Blue/transp/6.png"
                alt="CrestWave Energy"
                width={240}
                height={30}
              />
            </Link>
            <p className="text-sm text-[#7E8B99] max-w-xs leading-relaxed mb-6">
              Premium solar and energy-efficient solutions across Victoria.
              Switch to solar, stay powered.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8F8] hover:text-[#00C8F8] transition-colors"
              >
                <Phone size={16} />
                {phone}
              </a>
              <a
                href="mailto:info@crestwaveenergy.com.au"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8F8] hover:text-[#00C8F8] transition-colors"
              >
                <Mail size={16} />
                info@crestwaveenergy.com.au
              </a>
            </div>
            <div className="mt-3 text-sm text-[#7E8B99] leading-relaxed">
              <p>Level 1, 11-17 Swanson Court</p>
              <p>Belconnen ACT 2617, Australia</p>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://www.facebook.com/crestwave-energy/"
                className="text-[#7E8B99] bg-[#fff] p-1 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Image
                  src="/facebook.png"
                  alt="Facebook"
                  width={20}
                  height={20}
                />
              </a>
              <a
                href="https://instagram.com/crestwave-energy"
                className="text-[#7E8B99] bg-[#fff] p-1 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Image
                  src="/instagram.png"
                  alt="Instagram"
                  width={20}
                  height={20}
                />
              </a>
              <a
                href="https://x.com/crestwave-energy"
                className="text-[#7E8B99] bg-[#fff] p-1 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Twitter"
              >
                <Image
                  src="/twitter.png"
                  alt="Twitter"
                  width={20}
                  height={20}
                />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#7E8B99] hover:text-[#27E1FF] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#2A3A4C] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#7E8B99] text-center sm:text-left">
            <p>
              &copy; 2026 CrestWave Energy. All development rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {navLinks
              .filter((l) => l.href)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-[#7E8B99] hover:text-[#00C8F8] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
          </div>
        </div>
        <div className="flex items-center justify-center text-xs text-[#7E8B99] text-cente mt-6">
          <p>Powered by Crestwave Digital Pty Ltd</p>
        </div>
      </div>
    </footer>
  )
}
