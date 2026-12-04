import { contactInfo, footerLists, socialIcons, asset } from "../data.js";

export default function Footer() {
  return (
    <footer id="contact" className="mt-24 bg-grey-15 text-white-97">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img className="brightness-0 invert" src={asset("images/logo.png")} width={140} height={42} alt="Skillpath" />
          <ul className="mt-5 flex flex-col gap-3">
            {contactInfo.map((item) => (
              <li key={item.id}>
                <a className="flex items-center gap-2 text-white-97/80 transition-colors hover:text-orange-70" href="#">
                  <item.icon size={18} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {footerLists.map((list) => (
          <div key={list.id}>
            <p className="mb-4 text-xl font-bold">{list.title}</p>
            <ul className="flex flex-col gap-2">
              {list.links.map((link) => (
                <li key={link.label}>
                  <a href="#" className="text-white-97/80 transition-colors hover:text-orange-70">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-4 text-xl font-bold">Social profiles</p>
          <ul className="flex items-center gap-3">
            {socialIcons.map((item) => (
              <li key={item.id}>
                <a href="#" aria-label="Social profile" className="flex rounded-xl bg-white/10 p-2.5 transition-colors hover:bg-orange-50">
                  <item.icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
