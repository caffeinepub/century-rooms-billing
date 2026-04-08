import { useNavigate } from "@tanstack/react-router";
import { Building2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }
    setError("");
    try {
      await login(username.trim(), password);
      // Determine redirect based on role stored after login
      const stored = localStorage.getItem("century_rooms_auth");
      if (stored) {
        const parsed = JSON.parse(stored) as { role: string };
        if (parsed.role === Role.admin) {
          navigate({ to: "/dashboard" });
        } else {
          navigate({ to: "/sales" });
        }
      } else {
        navigate({ to: "/sales" });
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid credentials. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Card */}
      <div className="w-full max-w-sm bg-card rounded-2xl shadow-invoice overflow-hidden border border-border">
        {/* Maroon header */}
        <div className="bg-primary px-8 py-8 flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <Building2 size={28} className="text-primary-foreground" />
          </div>
          <h1 className="font-display font-bold text-2xl text-primary-foreground tracking-tight mt-1">
            Century Rooms
          </h1>
          <p className="text-primary-foreground/70 text-xs text-center">
            Where comfort meets convenience
          </p>
        </div>

        {/* Form */}
        <div className="px-8 py-8">
          <h2 className="text-foreground font-semibold text-lg mb-6 text-center">
            Sign in to continue
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                data-ocid="login-username"
                className="border-input bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  data-ocid="login-password"
                  className="border-input bg-background pr-10"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-lg px-4 py-3"
                data-ocid="login-error"
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              disabled={isLoading}
              data-ocid="login-submit"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            A3 Tech Billing · Century Rooms Management
          </p>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Century Rooms. All rights reserved.
      </p>
    </div>
  );
}
