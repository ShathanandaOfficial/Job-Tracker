// import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react"
import Link from "next/link";

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black mb-6 text-6xl font-bold">A better way to manage your job applications</h1>
            <p className="text-muted-foreground font-bold mb-10 text-xl">capture, organize, and manage your job applications in one place</p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="h-12 px-8 text-lg font-medium">
                  Start for free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <p className="text-muted-foreground text-sm">Free forever. No credit card</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home
