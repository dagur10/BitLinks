import Image from "next/image";
import localFont from "next/font/local"
import Link from "next/link";


const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight:"100 900",
});

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>
            The best URL Shortner in the market.
          </p>
          <p className="px-56 text-center">
            We are the most straight forward URL Shortner in the world. Most ofthe URL shortners will track you or ask you to give your details for login. We understand your need and hence have created this URL shortner.
          </p>
          <div className='flex gap-3'>
          <Link href="/shorten"><button className='bg-purple-500 shadow-lg p-3 py-1 rounded-lg font-bold text-white '>Try now</button></Link>
          <Link href="/github"><button className='bg-purple-500 shadow-lg p-3 py-1 rounded-lg font-bold text-white '>Github</button></Link>
        </div>
        </div>
        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" alt="vector" src={"/vector.jpg"} fill={true} />
        </div>
      </section>
    </main>
  );
}
