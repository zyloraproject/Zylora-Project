import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ExternalLink, MessageCircle, Send, Zap } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Zylora Premium Home Page
 * Design: Cyberpunk Space Explorer with Advanced Animations
 * Features:
 * - Premium hero section with animated elements
 * - Smooth scroll animations
 * - Professional sections (About, Tokenomics, Roadmap, Community)
 * - Advanced hover effects and transitions
 * - Responsive design
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 space-background -z-10" />

      {/* Animated Particles */}
      <div className="fixed inset-0 -z-5 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              y: [0, -200, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 10 + Math.random() * 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-primary/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663471742387/6dk5VeQRAzYcrwZVg6ZUwe/zylora-logo-premium-PQzuwdrqvMpLgDiAUNxtRz.webp"
              alt="Zylora"
              className="w-12 h-12"
            />
            <span className="font-bold text-2xl glow-text">ZYLORA</span>
          </motion.div>

          <nav className="hidden md:flex gap-8">
            {["About", "Tokenomics", "Roadmap", "Community"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium hover:text-secondary transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <motion.div
          className="container mx-auto px-4 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Logo */}
          <motion.div
            className="mb-8 flex justify-center"
            variants={itemVariants}
          >
            <motion.img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663471742387/6dk5VeQRAzYcrwZVg6ZUwe/zylora-logo-premium-PQzuwdrqvMpLgDiAUNxtRz.webp"
              alt="Zylora"
              className="w-40 h-40 md:w-56 md:h-56 drop-shadow-2xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 glow-text"
            variants={itemVariants}
          >
            ZYLORA
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl mb-4 text-secondary font-semibold"
            variants={itemVariants}
          >
            The Premium Memecoin Fairlaunch on Solana
          </motion.p>

          <motion.p
            className="text-lg md:text-xl mb-12 text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Join the cosmic revolution. Zylora is a community-driven memecoin with fair launch mechanics, zero team allocation, and unlimited potential. To the moon! 🚀
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            variants={itemVariants}
          >
            <Button
              className="glow-button bg-primary hover:bg-primary text-white px-10 py-7 text-lg font-semibold rounded-lg"
              onClick={() => window.open("https://x.com/ZyloraProject", "_blank")}
            >
              <ExternalLink className="mr-2 w-5 h-5" />
              Follow on Twitter
            </Button>
            <Button
              className="glow-button bg-secondary hover:bg-secondary text-background px-10 py-7 text-lg font-semibold rounded-lg"
              onClick={() => window.open("https://t.me/zylora_project", "_blank")}
            >
              <Send className="mr-2 w-5 h-5" />
              Join Telegram
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4 max-w-3xl mx-auto"
            variants={containerVariants}
          >
            {[
              { label: "Fair Launch", value: "100%", icon: "✓" },
              { label: "Community Owned", value: "100%", icon: "👥" },
              { label: "Solana Network", value: "SPL", icon: "⚡" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="neon-border rounded-xl p-6 bg-card/40 backdrop-blur-sm"
                variants={itemVariants}
                whileHover={{ scale: 1.08, y: -5 }}
              >
                <p className="text-3xl mb-2">{stat.icon}</p>
                <p className="text-xs md:text-sm text-muted-foreground mb-2">
                  {stat.label}
                </p>
                <p className="text-xl md:text-2xl font-bold gradient-text">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8 glow-text text-center">
              About Zylora
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-center">
              Zylora represents a new era of community-driven cryptocurrency. Built on Solana's lightning-fast network, we believe in fair launch mechanics where every participant has equal opportunity. With zero team allocation and complete transparency, Zylora is the memecoin revolution.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Fair Launch",
                  desc: "No pre-sale, no team allocation. Everyone launches simultaneously.",
                  icon: "🎯",
                },
                {
                  title: "Community First",
                  desc: "Decisions made by the community, for the community.",
                  icon: "👥",
                },
                {
                  title: "Transparent",
                  desc: "All contracts audited and fully transparent on-chain.",
                  icon: "🔍",
                },
                {
                  title: "To The Moon",
                  desc: "Join us on an epic journey through the cosmos.",
                  icon: "🚀",
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="neon-border rounded-xl p-8 bg-card/40 backdrop-blur-sm"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-4xl mb-3">{feature.icon}</p>
                  <h3 className="text-2xl font-bold mb-3 text-secondary">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="relative py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-16 glow-text text-center">
              Tokenomics
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Distribution */}
              <motion.div
                className="neon-border rounded-xl p-8 bg-card/40 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-2xl font-bold mb-8 text-secondary">
                  Distribution
                </h3>
                <div className="space-y-6">
                  {[
                    { label: "Community", percent: 100, color: "bg-primary" },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-3">
                        <span className="text-sm font-semibold">{item.label}</span>
                        <span className="text-sm font-bold gradient-text">
                          {item.percent}%
                        </span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${item.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percent}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Key Metrics */}
              <motion.div
                className="neon-border rounded-xl p-8 bg-card/40 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-2xl font-bold mb-8 text-secondary">
                  Key Metrics
                </h3>
                <div className="space-y-5">
                  {[
                    { label: "Total Supply", value: "1,000,000,000" },
                    { label: "Decimals", value: "6" },
                    { label: "Network", value: "Solana (SPL)" },
                    { label: "Launch Type", value: "Fair Launch" },
                  ].map((metric, i) => (
                    <div key={i} className="flex justify-between items-center pb-4 border-b border-primary/20">
                      <span className="text-muted-foreground font-medium">
                        {metric.label}
                      </span>
                      <span className="font-bold text-accent text-lg">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="relative py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-16 glow-text text-center">
              Roadmap
            </h2>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  phase: "Phase 1",
                  title: "Launch & Community",
                  items: ["Fair Launch Event", "Community Building", "Social Growth"],
                  status: "active",
                },
                {
                  phase: "Phase 2",
                  title: "Exchange Listings",
                  items: ["DEX Listings", "CEX Partnerships", "Liquidity Growth"],
                  status: "upcoming",
                },
                {
                  phase: "Phase 3",
                  title: "Ecosystem",
                  items: ["NFT Collection", "Staking Program", "DAO Governance"],
                  status: "upcoming",
                },
                {
                  phase: "Phase 4",
                  title: "Moon Mission",
                  items: ["Global Adoption", "Major Partnerships", "To The Moon 🚀"],
                  status: "upcoming",
                },
              ].map((roadmap, i) => (
                <motion.div
                  key={i}
                  className="mb-8"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`neon-border rounded-xl p-8 bg-card/40 backdrop-blur-sm ${
                      roadmap.status === "active"
                        ? "border-secondary"
                        : "border-primary/30"
                    }`}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div
                          className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg ${
                            roadmap.status === "active"
                              ? "bg-gradient-to-br from-secondary to-accent text-background"
                              : "bg-primary/30 text-primary"
                          }`}
                        >
                          {i + 1}
                        </div>
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-semibold text-secondary mb-2">
                          {roadmap.phase}
                        </p>
                        <h3 className="text-2xl font-bold mb-4">
                          {roadmap.title}
                        </h3>
                        <ul className="space-y-2">
                          {roadmap.items.map((item, j) => (
                            <li
                              key={j}
                              className="text-muted-foreground flex items-center gap-3"
                            >
                              <span className="w-2 h-2 bg-accent rounded-full" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="relative py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8 glow-text">
              Join Our Community
            </h2>
            <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto leading-relaxed">
              Connect with thousands of Zylora enthusiasts. Share ideas, discuss strategies, and grow together on our journey to the moon.
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <motion.button
                className="neon-border rounded-xl p-10 bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-all group"
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => window.open("https://x.com/ZyloraProject", "_blank")}
              >
                <div className="text-6xl mb-4">𝕏</div>
                <h3 className="text-2xl font-bold mb-3">Twitter</h3>
                <p className="text-muted-foreground mb-6">
                  Follow for updates and announcements
                </p>
                <div className="flex items-center justify-center gap-2 text-secondary group-hover:gap-4 transition-all font-semibold">
                  <span>Visit</span>
                  <ExternalLink className="w-5 h-5" />
                </div>
              </motion.button>

              <motion.button
                className="neon-border rounded-xl p-10 bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-all group"
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => window.open("https://t.me/zylora_project", "_blank")}
              >
                <div className="text-6xl mb-4">✈️</div>
                <h3 className="text-2xl font-bold mb-3">Telegram</h3>
                <p className="text-muted-foreground mb-6">
                  Chat with the community in real-time
                </p>
                <div className="flex items-center justify-center gap-2 text-secondary group-hover:gap-4 transition-all font-semibold">
                  <span>Join</span>
                  <ExternalLink className="w-5 h-5" />
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="relative py-16 border-t border-primary/20 glass-effect"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663471742387/6dk5VeQRAzYcrwZVg6ZUwe/zylora-logo-premium-PQzuwdrqvMpLgDiAUNxtRz.webp"
                  alt="Zylora"
                  className="w-10 h-10"
                />
                <span className="font-bold text-xl gradient-text">ZYLORA</span>
              </div>
              <p className="text-muted-foreground">
                The premium memecoin fairlaunch on Solana
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2">
                {["About", "Tokenomics", "Roadmap", "Community"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="text-muted-foreground hover:text-secondary transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Social</h4>
              <div className="flex gap-4">
                <motion.a
                  href="https://x.com/ZyloraProject"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                  whileHover={{ scale: 1.3 }}
                >
                  <ExternalLink className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://t.me/zylora_project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                  whileHover={{ scale: 1.3 }}
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-8 text-center text-muted-foreground">
            <p>© 2026 Zylora. All rights reserved. To The Moon 🚀</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
