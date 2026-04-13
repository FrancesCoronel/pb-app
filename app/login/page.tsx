import Link from "next/link";
import Messages from "./messages";
import Image from "next/image";

export default function Login() {
  return (
    <div className="flex-1 flex flex-col w-full h-full px-8 py-4 justify-center items-center gap-2">
      <form
        className="flex-1 flex flex-col w-full justify-center gap-2 text-foreground"
        action="/auth/login"
        method="post"
      >
        <div className="text-center flex justify-center flex-col items-center">
          {/* Logo */}
          <Image
            className="h-auto mb-6 rounded-full"
            src="/img/logo.png"
            alt="Community Mate Logo"
            width={100}
            height={100}
          />
          {/* Title */}
          <h1 className="text-3xl font-bold mb-2">Community Mate</h1>
          {/* Subtitle */}
          <p className="text-xl font-bold mb-6 text-op-charcoal">
            Empower Your Voice in Budgeting
          </p>
        </div>
        {/* Email */}
        <label className="text-md" htmlFor="email">
          Email
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-6"
          name="email"
          placeholder="you@example.com"
          required
        />
        {/* Password */}
        <label className="text-md" htmlFor="password">
          Password
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-6"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />
        <button className="bg-op-teal rounded px-4 py-2 text-white mb-2">
          Sign In
        </button>
        <button
          formAction="/auth/sign-up"
          className="border border-gray-700 rounded px-4 py-2 text-black mb-2"
        >
          Sign Up
        </button>
        <Messages />
      </form>
    </div>
  );
}
