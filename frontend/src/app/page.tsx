"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import ChatBot from "@/components/chat/ChatBot";
import { 
  ArrowRight, Shield, Eye, FileCheck, MapPin, Upload, 
  Cpu, FileSearch, Sparkles, Bot, Mic, Languages 
} from "lucide-react";
import { DISCLAIMER_TEXT } from "@/lib/constants";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl -z-10"></div>
        
        <div className="container px-4 md:px-6 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            AI-Powered Heritage Conservation
          </motion.div>
          
          <motion.h1 
            className="font-fraunces text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground max-w-4xl mb-6"
            {...fadeIn}
          >
            Rediscover India's <span className="text-heritage-gold italic">Heritage</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            AI-powered digital twins that reconstruct damaged monuments with transparency, evidence, and confidence scoring. Experience history exactly as it was.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button size="lg" className="rounded-full px-8 text-base h-12">
              <Link href="/monuments" className="flex items-center">
                Explore Monuments <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              onClick={() => setIsChatOpen(true)}
              className="rounded-full px-8 text-base h-12 bg-gradient-to-r from-amber-600 via-gold-400 to-amber-500 text-black font-bold hover:scale-105 transition-all shadow-lg flex items-center gap-2"
            >
              <Bot className="h-5 w-5" />
              <span>Ask AI Curator (Voice & Multi-Lingual)</span>
            </Button>
          </motion.div>

          <ChatBot open={isChatOpen} onOpenChange={setIsChatOpen} slug="konark-sun-temple" />
        </div>

        {/* Stats Strip */}
        <motion.div 
          className="absolute bottom-10 w-full max-w-5xl mx-auto px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-6 flex flex-col md:flex-row justify-around items-center gap-6 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="text-center px-4 w-full">
              <p className="text-3xl font-bold font-fraunces text-foreground mb-1">3,600+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Protected Monuments</p>
            </div>
            <div className="text-center px-4 w-full pt-6 md:pt-0">
              <p className="text-3xl font-bold font-fraunces text-foreground mb-1">12+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Evidence Sources</p>
            </div>
            <div className="text-center px-4 w-full pt-6 md:pt-0">
              <p className="text-3xl font-bold font-fraunces text-foreground mb-1">82%</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Average Confidence</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURED MONUMENT SECTION */}
      <section className="py-24 bg-secondary/10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-fraunces font-bold mb-4">Featured Digital Twin</h2>
              <p className="text-muted-foreground max-w-xl text-lg">
                Explore our most comprehensive reconstruction showcasing our multi-modal AI pipeline.
              </p>
            </div>
            <Button variant="ghost" className="hidden md:flex mt-4">
              <Link href="/monuments">View all monuments <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm group">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="h-[300px] md:h-auto relative bg-muted overflow-hidden">
                  <img 
                    src="/images/konark-hero.jpg" 
                    alt="Konark Sun Temple" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <Badge className="bg-background/80 text-foreground backdrop-blur-md hover:bg-background/90 border-none">UNESCO World Heritage</Badge>
                  </div>
                </div>
                <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="border-primary/30 text-primary">13th Century</Badge>
                        <Badge variant="outline">Eastern Ganga Dynasty</Badge>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-fraunces font-bold mb-4">Konark Sun Temple</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Designed in the shape of a colossal chariot, this 13th-century masterpiece suffered significant damage over centuries. Our AI model has reconstructed the fallen main vimana (tower) using archaeological reports from 1901 and architectural treatises like the Shilpa Prakasha.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-border/50">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Damage Level</p>
                        <p className="font-medium text-destructive">Severe</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">AI Confidence</p>
                        <p className="font-medium text-emerald-500">89%</p>
                      </div>
                    </div>

                    <Button className="w-full sm:w-auto mt-4 group">
                      <Link href="/monuments/konark-sun-temple" className="flex items-center">
                        Explore Digital Twin 
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-24">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-fraunces font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-16 text-lg">
            Our specialized AI pipeline combines computer vision, natural language processing, and generative models to reconstruct history.
          </p>

          <motion.div 
            className="grid md:grid-cols-3 gap-8 relative"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-border -z-10">
              <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-primary/50 to-accent/50"></div>
            </div>

            {[
              {
                icon: <Upload className="w-8 h-8 text-primary" />,
                title: "Upload & Document",
                desc: "Researchers upload photos, old sketches, excavation reports, and architectural treatises related to the damaged monument."
              },
              {
                icon: <Cpu className="w-8 h-8 text-primary" />,
                title: "AI Reconstruction",
                desc: "Our multi-modal models analyze the evidence, detect patterns, and generate a probable 3D reconstruction of missing elements."
              },
              {
                icon: <FileSearch className="w-8 h-8 text-primary" />,
                title: "Evidence Verification",
                desc: "Every reconstructed element is tagged with a confidence score and linked directly back to the primary sources that justify it."
              }
            ].map((step, i) => (
              <motion.div 
                key={i}
                className="flex flex-col items-center bg-card rounded-2xl p-8 border border-border shadow-sm relative"
                variants={fadeIn}
              >
                <div className="w-24 h-24 rounded-full bg-background border-4 border-border flex items-center justify-center mb-6 shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                
                <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-sm">
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUST & TRANSPARENCY SECTION */}
      <section className="py-24 bg-foreground text-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-fraunces font-bold mb-6 text-background">
                Transparency by Design
              </h2>
              <p className="text-background/80 text-lg mb-8 leading-relaxed">
                We believe that AI in heritage conservation must be completely transparent. We never present AI outputs as absolute historical facts.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Shield className="w-6 h-6" />, title: "Confidence Scoring", text: "Every part of a reconstruction shows exactly how confident the AI is." },
                  { icon: <FileCheck className="w-6 h-6" />, title: "Source Citation", text: "Click any element to see the specific historical texts or sketches that informed it." },
                  { icon: <Eye className="w-6 h-6" />, title: "Expert Validation", text: "Reconstructions require approval from registered archaeological researchers." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-background text-lg">{item.title}</h4>
                      <p className="text-background/70 text-sm mt-1">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-background text-foreground rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              <Shield className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-fraunces">Our Commitment</h3>
              <blockquote className="text-lg italic text-muted-foreground leading-relaxed border-l-2 border-border pl-6 mb-6">
                "{DISCLAIMER_TEXT}"
              </blockquote>
              <div className="flex items-center gap-3 mt-8">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Badge variant="outline" className="border-primary text-primary">100%</Badge>
                </div>
                <span className="font-medium">Evidence-Backed Generation</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10"></div>
        <div className="container px-4 md:px-6 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-fraunces font-bold mb-6">Ready to Step Back in Time?</h2>
          <p className="text-lg text-muted-foreground mb-10">
            Join thousands of users exploring India's rich architectural heritage through the lens of modern AI technology.
          </p>
          <Button size="lg" className="rounded-full px-10 h-14 text-lg">
            <Link href="/auth/signup">
              Create Free Account
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
