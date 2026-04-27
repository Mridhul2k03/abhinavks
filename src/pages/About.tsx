import { motion } from 'framer-motion';

export default function About() {
  const experiences = [
    {
      role: "Senior Network Engineer",
      company: "TechCorp Global",
      date: "2020 — Present",
      description: "Architected global SD-WAN footprint spanning 50+ international offices. Migrated core data centers to spine-leaf architecture utilizing Cisco Nexus 9k, significantly reducing lateral latency."
    },
    {
      role: "Network Engineer II",
      company: "Innova Systems",
      date: "2016 — 2020",
      description: "Engineered scalable BGP/OSPF topologies across the enterprise WAN. Spearheaded the Zero Trust migration utilizing Palo Alto NGFW, resulting in a 40% drop in threat mitigation response time."
    },
    {
      role: "Network Administrator",
      company: "Apex Solutions",
      date: "2014 — 2016",
      description: "Maintained L2/L3 switching environments. Deployed secure wireless networks utilizing Cisco WLC and 802.1X authentication for over 2,000 corporate endpoints."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-8 py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-12">
          The <span className="text-zinc-600">Background.</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold mb-6">Philosophy</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              I'm Abhinav. I believe that a network should be invisible. When infrastructure is designed correctly, it scales effortlessly and fails gracefully without the end-user ever noticing.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">
              With over 8 years in the trenches of enterprise IT, I blend traditional routing and switching fundamentals with modern infrastructure-as-code methodologies to build networks that are as resilient as they are fast.
            </p>

            <div className="mt-12 flex items-center gap-4 text-sm font-mono text-zinc-500 uppercase tracking-widest">
              <span>San Francisco, CA</span>
              <span className="w-1 h-1 rounded-full bg-cyan-500"></span>
              <span>Available Worldwide</span>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold mb-10">Experience</h2>
            <div className="space-y-16">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative pl-8 border-l border-white/10 group"
                >
                  <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-cyan-500 ring-4 ring-black opacity-50 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <span className="text-sm font-mono text-cyan-400 mt-2 md:mt-0">{exp.date}</span>
                  </div>
                  <p className="text-lg text-zinc-300 font-medium mb-4">{exp.company}</p>
                  <p className="text-zinc-500 leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
