import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mgolvlre", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus(""), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus(""), 4000);
      }
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus(""), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 pb-16 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={{
            hidden: { opacity: 0, y: 28 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="glass p-8 rounded-xl"
        >
          <h2 className="font-display text-3xl font-semibold text-gray-400">Contact</h2>
          <p className="mt-2 text-subtext">
            Let's turn data into meaningful insights and smarter decisions.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-8">

            <form className="grid gap-4" onSubmit={handleSubmit}>
              <input
                name="name"
                required
                className="bg-panel/60 border border-white/10 rounded-md px-3 py-2 text-text
                           focus:outline-none focus:border-accent/60 transition"
                placeholder="Your Name"
              />

              <input
                type="email"
                name="email"
                required
                className="bg-panel/60 border border-white/10 rounded-md px-3 py-2 text-text
                           focus:outline-none focus:border-accent/60 transition"
                placeholder="Your Email"
              />

              <textarea
                name="message"
                rows="5"
                required
                className="bg-panel/60 border border-white/10 rounded-md px-3 py-2 text-text
                           focus:outline-none focus:border-accent/60 transition"
                placeholder="Your Message"
              />

              <motion.button
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="btn w-max bg-panel/60 border border-white/10 rounded-md ml-1 px-7 py-1 text-text
                           focus:outline-none focus:border-accent/60 transition rounded-lg bg-gray-100/80 hover:bg-gray-300/100 text-sm font-medium text-black"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send"}
              </motion.button>
            </form>


            <div className="flex flex-col justify-center space-y-6 mt-6 md:mt-0 md:ml-45">

              <motion.a
                href="mailto:krishna.ksuryawanshi04@gmail.com"
                className="flex items-center gap-3 text-text"
                whileHover={{ scale: 1.1 }}
              >
                <Mail size={20} />
                krishna.ksuryawanshi04@gmail.com
              </motion.a>

              <motion.a
                href="https://wa.me/916366329518"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text"
                whileHover={{ scale: 1.1 }}
              >
                <FaWhatsapp size={19} />
                +91 63663 29518
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/krishna-suryawanshi-81b13b374"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-text"
                whileHover={{ scale: 1.1 }}              >
                <Linkedin size={20} />
                linkedin.com/in/krishna-suryawanshi-81b13b374
              </motion.a>

              <motion.a
                href="https://github.com/KrishnaSuryawanshi422"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-text"
                whileHover={{ scale: 1.1 }}              >
                <Github size={20} />
                github.com/KrishnaSuryawanshi422
              </motion.a>

              <motion.div
                className="flex items-center gap-3 text-text"
                whileHover={{ scale: 1.1 }}              >
                <MapPin size={20} />
                Bengaluru, Karnataka
              </motion.div>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5 }}
              className={`fixed bottom-8 right-8 z-50 px-6 py-3 rounded-lg shadow-lg ${status === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
                }`}
            >
              {status === "success"
                ? "Message sent successfully!"
                : "Something went wrong. Please try again."}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
