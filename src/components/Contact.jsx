import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <p className="text-4xl font-bold text-center text-white">
          Contact Me
        </p>
        <br />

        <p className="text-center text-gray-400 mb-12">
          Feel free to connect with me for opportunities, collaborations, or
          frontend development projects.
        </p>
        <br />

        <div className="inline-flex items-center cols-1 gap-10">

          {/* Contact Information */}
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">

            <h3 className="text-2xl font-semibold mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-blue-500 text-2xl" />
                <a
                  href="mailto:surajpawar3344@gmail.com"
                  className="hover:text-blue-400"
                >
                  surajpawar3344@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-green-500 text-2xl" />
                <span>+91 8208533338</span>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-blue-500 text-2xl" />
                <a
                  href="https://www.linkedin.com/in/suraj-pawar-b9998a1aa?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400"
                >
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-white text-2xl" />
                <a
                  href="https://github.com/sp2810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400"
                >
                  github.com/sp2810
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-red-500 text-2xl" />
                <span>Pune, Maharashtra, India</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
export default Contact;