'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[#222712] p-4">

      <div className="z-10 w-full golden-frame">
        <div className="frame-content">
        {/* Header */}
        <header className="text-center mb-6 flex gap-2 justify-center items-top mx-auto max-w-4xl p-5">

          <div className='flex-grow-2 w-full'>
            <h1 className="font-cinzel text-3xl font-semibold text-gold drop-shadow-lg tracking-widest-lg animate-shimmer ">
              <span className="text-2xl opacity-70 text-gold whitespace-nowrap w-full">✦ </span>
              Treasure Hidden in a Field
              <span className="text-2xl opacity-70 text-gold"> ✦</span>
            </h1>
            <div className="flex justify-center items-center mt-6">
              <Image src="/Tres22re2.jpg" alt="Treasure" width={400} height={200} className="h-auto rounded-lg drop-shadow-xl drop-shadow-[#ad7f28] transition-all duration-300  hover:drop-shadow-2xl hover:drop-shadow-amber-400" />
            </div>
          </div>

          <p className="text-xl text-red-500 p-4 rounded-lg text-justify indent-6 mb-5 leading-relaxed text-text-gray flex-shrink-1 self-center">
            Matthew 13:44
            The kingdom of heaven is like treasure hidden in a field. When a man found it, he hid it again, and then for joy went and sold all that he had and bought that field.
          </p>
        </header>

        {/* Main Content */}
        <main className="w-full max-w-6xl mx-auto">

          <div className="bg-white/10 rounded-lg p-8">
              {/* First Body of Text */}
              <section className="mb-12 transition-all duration-300 hover:shadow-text-hover bg-opacity-5">
                <p className="text-lg text-justify indent-6 mb-5 leading-relaxed text-text-gray p-8">
                  In the depths of forgotten fields, where shadows dance with moonlight, lies a secret that has waited centuries to be discovered.
                  The treasure hidden beneath the earth speaks of ancient wisdom and divine purpose, calling to those who seek truth beyond the surface of ordinary life.
                </p>
                <p className="text-lg text-justify indent-6 mb-5 leading-relaxed text-text-gray">
                  This sacred ground holds more than gold or precious stones—it contains the very essence of faith, hope, and eternal promise.
                  Like the parable of the treasure hidden in a field, the greatest riches are often found in the most unexpected places, waiting for those with eyes to see and hearts to receive.
                </p>
              </section>

              {/* Second Body of Text */}
              <section className="mb-12 p-10 rounded-lg transition-all duration-300 hover:shadow-text-hover  bg-opacity-5">
                <p className="text-lg text-justify indent-6 mb-5 leading-relaxed text-text-gray">
                  The journey to discover this treasure requires more than physical searching—it demands spiritual awakening and divine guidance.
                  Through prayer, study, and fellowship with believers, we uncover the mysteries that have been hidden in plain sight, treasures that transform not just our circumstances, but our very souls.
                </p>
                <p className="text-lg text-justify indent-6 mb-5 leading-relaxed text-text-gray">
                  As we gather together in worship and community, we find that the greatest treasure is not buried in distant fields, but lives within the hearts of those who seek God's kingdom.
                  The church becomes our field, and within its walls, we discover the priceless gift of salvation, fellowship, and eternal life.
                </p>
              </section>

              {/* Local Treasure Section */}
              <section className="mt-16 p-12 rounded-xl border-2 relative bg-gold bg-opacity-10 border-gold border-opacity-30">

                <h2 className="font-cinzel text-4.5xl text-center mb-10 tracking-wide drop-shadow-lg text-gold">
                  Local Treasure
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                  {[
                    {
                      title: "Recommended Churches",
                      desc: "Discover local congregations where faith flourishes and community thrives. Find your spiritual home among believers who share your journey toward the kingdom of heaven."
                    },
                    {
                      title: "FAQ",
                      desc: "Common questions about faith, salvation, and Christian living. Find answers to help guide your spiritual journey and deepen your understanding of God's word."
                    },
                    {
                      title: "Testimonies",
                      desc: "Real stories of transformation, healing, and divine intervention. Read how God has worked in the lives of believers and discover hope for your own journey."
                    }
                  ].map((item, index) => (
                    <div key={index} className="p-8 rounded-lg border transition-all duration-300 relative overflow-hidden hover:-translate-y-1 hover:shadow-nav-hover group bg-white/10 border-white border-opacity-10">
                      <h3 className="font-cinzel text-xl mb-4 tracking-wide drop-shadow-sm text-gold">◆ {item.title}</h3>
                      <p className="leading-relaxed text-justify text-text-muted">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
          </div>
        </main>
        
        {/* Art Deco Corner Elements */}
        <div className="frame-corner top-left"></div>
        <div className="frame-corner top-right"></div>
        <div className="frame-corner bottom-left"></div>
        <div className="frame-corner bottom-right"></div>
        
        {/* Art Deco Side Decorations */}
        <div className="frame-side-decoration top"></div>
        <div className="frame-side-decoration bottom"></div>
        <div className="frame-side-decoration left"></div>
        <div className="frame-side-decoration right"></div>
        </div>
      </div >
    </div >
  );
}
