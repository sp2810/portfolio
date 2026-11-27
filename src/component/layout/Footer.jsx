const Footer = () => {
  return (
    <footer className="bg-[#090817] border-t border-white/10 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        <p className="text-sm text-zinc-400 text-center">
          Designed & Built with React.js and Tailwind CSS.
        </p>

        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;