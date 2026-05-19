"use client";

import Link from "next/link";
import { Video, Type, ImageIcon, Sparkles, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Video className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">KlingGen</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/text-to-video" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Text to Video
            </Link>
            <Link href="/image-to-video" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Image to Video
            </Link>
          </nav>
          <Button asChild variant="outline" size="sm">
            <Link href="/text-to-video">
              Get Started
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Powered by Kling AI</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6">
            Create stunning videos with{" "}
            <span className="text-primary">AI</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            Transform your ideas into captivating videos. Generate from text prompts or bring your images to life with our powerful AI video generator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link href="/text-to-video">
                <Type className="h-4 w-4" />
                Text to Video
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="/image-to-video">
                <ImageIcon className="h-4 w-4" />
                Image to Video
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="group p-6 bg-card hover:bg-card/80 border-border/50 transition-all duration-300 hover:border-primary/50">
            <Link href="/text-to-video" className="block">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Type className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                Text to Video
                <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground">
                Describe your vision in words and watch it come to life. Our AI understands complex prompts and creates stunning visuals.
              </p>
            </Link>
          </Card>

          <Card className="group p-6 bg-card hover:bg-card/80 border-border/50 transition-all duration-300 hover:border-accent/50">
            <Link href="/image-to-video" className="block">
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <ImageIcon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                Image to Video
                <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground">
                Upload an image and transform it into a dynamic video. Add motion and life to your still photos.
              </p>
            </Link>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            How it works
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 font-semibold">
                1
              </div>
              <h3 className="font-semibold mb-2">Enter your prompt</h3>
              <p className="text-sm text-muted-foreground">
                Describe the video you want to create or upload an image
              </p>
            </div>
            <div className="text-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 font-semibold">
                2
              </div>
              <h3 className="font-semibold mb-2">AI generates video</h3>
              <p className="text-sm text-muted-foreground">
                Kling AI processes your request in about 30-60 seconds
              </p>
            </div>
            <div className="text-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 font-semibold">
                3
              </div>
              <h3 className="font-semibold mb-2">Download & share</h3>
              <p className="text-sm text-muted-foreground">
                Preview your video and download it in high quality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-br from-primary/10 via-card to-accent/10 border-border/50">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to create amazing videos?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Start generating AI videos now. No credit card required.
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link href="/text-to-video">
                <Play className="h-4 w-4" />
                Start Creating
              </Link>
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center">
                <Video className="h-3 w-3 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium">KlingGen</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Powered by Kling AI API
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
