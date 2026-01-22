import { Briefcase } from "lucide-react"
import Link from "next/link"
import { Button } from "./ui/button"

const Navbar = () => {
  return (
    <nav className="border-b-2 border-b-gray-400 bg-white">
        <div className="container mx-auto flex h-16 items-center px-4 justify-between">
            <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-primary">
                <Briefcase />
                Job Tracker
            </Link>
            <div className="flex items-center gap-4">
                <Link href="/sign-in">
                    <Button className="bg-blue-500 hover:bg-blue-700 text-black hover:text-white cursor-pointer">Log In</Button>
                </Link>
                <Link href="/sign-up">
                    <Button className="bg-blue-500 hover:bg-blue-700 text-black hover:text-white cursor-pointer">Start for free</Button>
                </Link>
            </div>
        </div>
    </nav>
  )
}

export default Navbar