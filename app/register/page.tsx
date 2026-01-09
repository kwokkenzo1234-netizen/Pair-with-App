"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toaster";
import { registerUser } from "@/lib/supabase-registration";
import { ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [nama, setNama] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      addToast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "error",
      });
      return;
    }

    if (!nama || nama.trim().length < 2) {
      addToast({
        title: "Invalid name",
        description: "Please enter your name (at least 2 characters).",
        variant: "error",
      });
      return;
    }

    setIsLoading(true);

    try {
      await registerUser(email, nama.trim());

      addToast({
        title: "Registration successful!",
        description: "Welcome to Pair! You can now start using the app.",
        variant: "success",
      });

      // Reset form
      setEmail("");
      setNama("");
    } catch (error: any) {
      if (error.message === "EMAIL_ALREADY_EXISTS") {
        addToast({
          title: "Email already registered",
          description: "This email is already registered. Please use a different email or log in.",
          variant: "error",
        });
      } else {
        addToast({
          title: "Registration failed",
          description: error?.message || "Please try again later.",
          variant: "error",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Join Pair
          </h1>
          <p className="text-muted-foreground">
            Create your account to start coding with confidence
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nama" className="block text-sm font-medium mb-2">
              Name
            </label>
            <Input
              id="nama"
              type="text"
              placeholder="Enter your name"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Registering..." : "Register"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a href="/login" className="text-primary hover:underline">
            Log in
          </a>
        </p>
      </div>
    </main>
  );
}


