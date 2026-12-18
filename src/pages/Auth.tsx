import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import logo from "@/assets/blackpal-logo.jpg";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { BiometricAuth } from "@/components/BiometricAuth";

const REMEMBERED_LOGIN_EMAIL_KEY = "blackpal-remembered-email";

const Auth = () => {
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState(() => {
    try {
      return typeof window === "undefined" ? "" : window.localStorage.getItem(REMEMBERED_LOGIN_EMAIL_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberEmail, setRememberEmail] = useState(() => {
    try {
      return typeof window !== "undefined" && window.localStorage.getItem(REMEMBERED_LOGIN_EMAIL_KEY) !== null;
    } catch {
      return false;
    }
  });
  const [fullName, setFullName] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);

      if (currentSession?.user && event === "SIGNED_IN") {
        supabase
          .from("login_activity")
          .insert({
            user_id: currentSession.user.id,
            login_method: "password",
            device_info: navigator.platform,
            user_agent: navigator.userAgent,
          })
          .then(() => {});

        import("@/lib/location-tracker").then(({ captureUserLocation }) => {
          captureUserLocation({ askGPS: false }).catch(() => {});
        });

        const { data: profileData } = await supabase
          .from("profiles")
          .select("payment_completed")
          .eq("id", currentSession.user.id)
          .maybeSingle();

        // Returning paid users go straight to dashboard — no welcome overlay every login
        if (profileData?.payment_completed) {
          navigate("/dashboard");
        } else {
          navigate("/");
        }
      }
    });

    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      if (currentSession) {
        navigate("/dashboard");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              name: fullName,
            },
          },
        });

        if (error) throw error;

        toast({
          title: "Success",
          description: "Account created! You can now sign in.",
        });
        setIsSignUp(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        try {
          if (rememberEmail) {
            window.localStorage.setItem(REMEMBERED_LOGIN_EMAIL_KEY, email.trim());
          } else {
            window.localStorage.removeItem(REMEMBERED_LOGIN_EMAIL_KEY);
          }
        } catch {
          // Sign-in should still succeed when browser storage is unavailable.
        }

        toast({
          title: "Authentication Successful",
          description: "Welcome back, Trader.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={`ray-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-pulse"
              style={{
                width: "200%",
                left: "-50%",
                top: `${(i + 1) * 12}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: "3s",
              }}
            />
          ))}
        </div>

        {[...Array(40)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-primary rounded-full animate-particle blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
        <div className="relative animate-float-3d">
          <img
            src={logo}
            alt="BTA"
            className="w-40 h-40 rounded-full opacity-60 blur-sm"
            style={{
              animation: "float-3d 6s ease-in-out infinite, spin 20s linear infinite",
            }}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 animate-pulse" />
        </div>
      </div>

      <div className="glass-strong max-w-md w-full mx-4 p-6 sm:p-8 rounded-3xl animate-slide-up shadow-depth-xl border border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-6">
              <img src={logo} alt="BlackTrader Academy" className="w-24 h-24 rounded-full glow-cyan float-3d" />
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
            </div>

            <h1 className="text-4xl font-bold gradient-text-cyber mb-3">
              {isSignUp ? "Join the Black Universe" : "Welcome Back"}
            </h1>
            <p className="text-muted-foreground text-center text-sm">
              {isSignUp
                ? "Enter a world of precision, discipline, and prestige"
                : "The command center awaits your return"}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {isSignUp && (
              <div className="space-y-2 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <Label htmlFor="fullName" className="text-foreground/90">
                  Trader Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="h-12 bg-background/50 border-primary/30 focus:border-primary"
                />
              </div>
            )}

            <div className="space-y-2 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Label htmlFor="email" className="text-foreground/90">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="trader@blackpal.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-background/50 border-primary/30 focus:border-primary"
              />
            </div>

            <div className="space-y-2 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <Label htmlFor="password" className="text-foreground/90">
                  Password
              </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    className="h-12 bg-background/50 border-primary/30 focus:border-primary pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
            </div>

            {!isSignUp && (
              <div className="flex items-center gap-2 -mt-2">
                <Checkbox
                  id="remember-email"
                  checked={rememberEmail}
                  onCheckedChange={(checked) => setRememberEmail(checked === true)}
                />
                <Label htmlFor="remember-email" className="cursor-pointer text-xs text-muted-foreground">
                  Remember my email on this device
                </Label>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-14 text-lg font-semibold bg-gradient-cyber hover:opacity-90 transition-all duration-300 hover:scale-[1.02] glow-cyan animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {isSignUp ? "Initializing..." : "Authenticating..."}
                </span>
              ) : isSignUp ? (
                "Enter BlackTrader Academy"
              ) : (
                "Access Command Center"
              )}
            </Button>

            {!isSignUp && (
              <div className="text-center -mt-2">
                <Link
                  to="/forgot-password"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {!isSignUp && (
              <div className="mt-4 animate-slide-up" style={{ animationDelay: "0.45s" }}>
                <div className="relative flex items-center justify-center my-3">
                  <div className="border-t border-primary/20 flex-1" />
                  <span className="px-3 text-xs text-muted-foreground">or</span>
                  <div className="border-t border-primary/20 flex-1" />
                </div>
                <BiometricAuth mode="login" email={email} onSuccess={() => navigate("/dashboard")} />
              </div>
            )}
          </form>

          <div
            className="mt-6 text-center animate-slide-up border-t border-primary/10 pt-6"
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-sm text-muted-foreground mb-3">Want the full premium experience?</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsSignUp(true);
                toast({
                  title: "Premium Sign-Up",
                  description: "Create your account to access Investor & Student paths",
                });
              }}
              className="w-full border-primary/30 hover:bg-primary/10"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Premium Sign-Up (Investor & Student Paths)
            </Button>
          </div>

          <div className="mt-6 text-center animate-slide-up" style={{ animationDelay: "0.5s" }}>
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
            >
              {isSignUp ? "Already a member? → Sign in" : "New trader? → Create account"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Auth;
