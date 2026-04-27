import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      name: "Cisco Certified Network Professional (CCNP) Enterprise",
      issuer: "Cisco Systems",
      date: "2022",
      id: "CSCO12345678",
    },
    {
      name: "AWS Certified Advanced Networking – Specialty",
      issuer: "Amazon Web Services",
      date: "2023",
      id: "AWS-ANS-98765",
    },
    {
      name: "Palo Alto Networks Certified Network Security Engineer (PCNSE)",
      issuer: "Palo Alto Networks",
      date: "2021",
      id: "PAN-112233",
    },
    {
      name: "Cisco Certified Network Associate (CCNA)",
      issuer: "Cisco Systems",
      date: "2018",
      id: "CSCO87654321",
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-8 py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
          The <span className="text-zinc-600">Credentials.</span>
        </h1>
        <p className="text-xl text-zinc-400 mb-20 max-w-2xl font-light">
          Validated expertise through industry-recognized certifications.
        </p>

        <div className="flex flex-col">
          {certifications.map((cert, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-white/10 hover:border-white/30 transition-colors"
            >
              <div className="flex-grow pr-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  {cert.name}
                </h2>
                <div className="flex items-center gap-4 text-zinc-500 font-medium">
                  <span>{cert.issuer}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                  <span className="font-mono text-sm">{cert.id}</span>
                </div>
              </div>
              <div className="mt-6 md:mt-0 flex items-center justify-between md:justify-end md:w-48 flex-shrink-0">
                <span className="text-xl font-mono text-zinc-400">{cert.date}</span>
                <ArrowUpRight className="w-8 h-8 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
