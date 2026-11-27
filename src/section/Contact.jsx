
const Contact = () => {
  const contacts = [
    {
      label: "Mobile",
      value: "+91 8208533338",
      href: "tel:+91 8208533338",
      icon: "☎",
    },
    {
      label: "Email",
      value: "surajpawar3344@gmail.com",
      href: "mailto:your-email@example.com",
      icon: "✉",
    },
    {
      label: "GitHub",
      value: "github.com/sp2810",
      href: "https://github.com/sp2810",
      icon: "⌘",
    },
    {
      label: "LinkedIn",
      value: "https://www.linkedin.com",
      href: "https://www.linkedin.com/in/suraj-pawar-b9998a1aa?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: "in",
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-[#0D0B1C]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's Work <span className="text-purple-400">Together</span>
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto mt-6 leading-8">
            I'm interested in frontend development opportunities.
            Feel free to contact me to discuss projects or career opportunities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={
                ["GitHub", "LinkedIn"].includes(contact.label)
                  ? "_blank"
                  : undefined
              }
              rel="noreferrer"
              className="group p-7 rounded-2xl border border-purple-500/20 bg-[#151229] hover:border-purple-400/60 hover:-translate-y-2 transition duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 text-xl font-bold mb-5">
                {contact.icon}
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {contact.label}
              </h3>

              <p className="text-sm text-zinc-400 group-hover:text-purple-400 transition break-words">
                {contact.value}
              </p>
            </a>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="surajpawar3344@gmail.com"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/20"
          >
            Say Hello ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;