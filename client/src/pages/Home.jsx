import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b ">
        <Link className="flex items-center justify-center font-bold text-lg" to="#">
          TaskBoard
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" to="/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" to="/register">
            Register
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="  w-full py-12 md:py-24 lg:py-32 xl:py-48  h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)] text-black">
          <div className=" flex px-4 md:px-6 item-center justify-center">
            <div className="flex flex-col items-center space-y-4 text-center ">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Scalable Task Management Application
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl">
                  A modern, secure, and scalable web application built with React and Express.
                  Features authentication, dashboard, and task management.
                </p>
              </div>
              <div className="space-x-4">
                <Link to="/login">
                  <Button className="bg-white text-black hover:bg-gray-200 border-2 border-black ">Get Started</Button>
                </Link>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="bg-white text-black hover:bg-gray-200 border-2 border-black">GitHub Repo</Button>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-250">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
              <div className="space-y-4">
                <h2 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem]">
                  Premium Features
                </h2>
                <Link
                  className=" border-2 border-black inline-flex h-9 items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-gray-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-50/90 dark:focus-visible:ring-gray-300"
                  to="/dashboard"
                >
                  Go to Dashboard
                </Link>
              </div>
              <div className="flex flex-col items-start space-y-4">
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm ">
                  Security
                </div>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed dark:text-gray-800">
                  Secure authentication system using JWT and bcrypt. Passwords are hashed and tokens are verified.
                </p>
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm ">
                  Scalability
                </div>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed dark:text-gray-800">
                  Built with a modular architecture, keeping frontend and backend separate for independent scaling.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 InternApp. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" to="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" to="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
