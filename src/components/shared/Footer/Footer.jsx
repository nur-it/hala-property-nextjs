import { footerData } from "@/data/footerData";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-darkBlue text-white">
      <section>
        <div className="container_fluid">
          <div className="pt-8 pb-8 lg:pt-25 lg:pb-20">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
              <div className="col-span-1 space-y-4">
                <h4 className="text-sm font-bold">Menu</h4>
                <ul className="space-y-3">
                  {footerData.menu.map((item, index) => (
                    <li key={index}><Link href={item.href} className="text-sm hover:text-primary">{item.label}</Link></li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1 space-y-4">
                <h4 className="text-sm font-bold">Resources</h4>
                <ul className="space-y-3">
                  {footerData.resources.map((item, index) => (
                    <li key={index}><Link href={item.href} className="text-sm hover:text-primary">{item.label}</Link></li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 lg:col-span-1 space-y-4">
                <h4 className="text-sm font-bold">Follow us</h4>
                <ul className="flex items-center gap-3 flex-wrap">
                  {footerData.socialLinks.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href} className="w-[32px] h-[32px] rounded-md bg-darkBlue hover:bg-white hover:text-black transition flex items-center justify-center text-white">
                        <link.icon className="text-xl" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 space-y-4">
                <h4 className="text-sm font-bold uppercase">Stay up to date</h4>
                <p className="text-sm">Sign up for our newsletter and stay ahead of the game with all the latest insights, news, and updates!</p>
                <div className="flex flex-row lg:flex-col lg:space-y-2.5 gap-2 lg:gap-0">
                  <input type="email" placeholder="Your email" className="w-[70%] lg:w-full h-11 px-5 py-2.5 rounded-md bg-grey100 outline-none placeholder:text-grey600 text-black" />
                  <button type="submit" className="w-[30%] lg:w-full h-11 lg:h-[42px] py-1.5 px-8 bg-primary hover:bg-[#004BDCCC] text-white rounded-md flex items-center justify-center text-sm font-semibold">Subscribe</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="border-t border-white/[10%]">
          <div className="container_fluid">
            <div className="pt-5 lg:pt-[30px] pb-[30px] flex flex-col lg:flex-row lg:items-center justify-end gap-4 lg:gap-0">
              <div className="flex items-center gap-3">
                {footerData.languageOptions.map((option, index) => (
                  <button key={index} className="h-9 bg-white hover:bg-primary border-[0.5px] border-grey50 hover:border-primary text-darkBlue hover:text-white rounded-[3px] duration-200 px-3 py-1.5 flex items-center gap-2">
                    <option.icon className="text-xl" />
                    <h4 className="font-bold">{option.label}</h4>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
