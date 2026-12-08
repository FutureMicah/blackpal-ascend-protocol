import { useState, useEffect, lazy, Suspense } from "react";
const loadArrival = () => import("@/components/ArrivalAnimation");
const loadPortal = () => import("@/components/GlassPortal");
const loadProfileSetup = () => import("@/components/ProfileSetupEnhanced");
const loadWelcome = () => import("@/components/WelcomeScene");
const loadPaymentTier = () => import("@/components/PaymentTierCard");
const loadPaymentGateway = () => import("@/pages/PaymentGateway");

const ArrivalAnimation = lazy(() => loadArrival().then((m) => ({ default: m.ArrivalAnimation })));
const GlassPortal = lazy(() => loadPortal().then((m) => ({ default: m.GlassPortal })));
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const ProfileSetupEnhanced = lazy(() =>
  loadProfileSetup().then((m) => ({ default: m.ProfileSetupEnhanced }))
);
const WelcomeScene = lazy(() => loadWelcome().then((m) => ({ default: m.WelcomeScene })));
const PaymentTierCard = lazy(() =>
  loadPaymentTier().then((m) => ({ default: m.PaymentTierCard }))
);
const PaymentGateway = lazy(() => loadPaymentGateway().then((m) => ({ default: m.PaymentGateway })));

/**
 * Stage transitions swap one lazy screen for the next. Without warming the
 * next chunk first, the swap suspends and the screen goes empty while the new
 * chunk downloads (seconds on mobile data) — a blank screen exactly where the
 * user expects the next screen. Warm the guaranteed next steps while the
 * arrival is already on screen.
 */
const prefetchNextStages = () => {
  const warm = (fn: () => Promise<unknown>) => {
    fn().catch(() => {
      /* a failed prefetch is harmless: the real render retries it */
    });
  };
  warm(loadPortal);
  // Everything after the portal is behind a user action; load it on idle so a
  // tap never lands on an empty screen.
  const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
  idle(() => {
    warm(loadProfileSetup);
    warm(loadPaymentTier);
    warm(loadPaymentGateway);
    warm(loadWelcome);
  });
};

import { ParticleField } from "@/components/ParticleField";
import { CursorTrail } from "@/components/CursorTrail";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { GeoData, detectGeo } from "@/lib/geo";
import { checkProfileCompletion, Profile } from "@/lib/profile-utils";

type Stage =
  | "arrival"
  | "portal"
  | "profile"
  | "payment-tier"
  | "payment-gateway"
  | "welcome"
  | "dashboard";

const Index = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>("arrival");
  const [user, setUser] = useState<User | null>(null);
  const [hasProfile, setHasProfile] = useState(false);
  const [geoData, setGeoData] = useState<GeoData | null>(null);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [arrivalComplete, setArrivalComplete] = useState(false);
  const [existingProfile, setExistingProfile] = useState<Partial<Profile> | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  // Returning paid users: skip arrival + welcome entirely
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (cancelled) return;
        if (session?.user) {
          const { data } = await supabase
            .from("profiles")
            .select("payment_completed, display_name, country")
            .eq("id", session.user.id)
            .maybeSingle();
          if (cancelled) return;
          if (data?.payment_completed) {
            try {
              localStorage.setItem(`blackpal-welcome-seen:${session.user.id}`, "1");
              localStorage.setItem(`blackpal-profile-100:${session.user.id}`, "1");
            } catch {}
            navigate("/dashboard", { replace: true });
            return;
          }
        }
      } catch {
        /* fall through to normal flow */
      } finally {
        if (!cancelled) setBootstrapping(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // Warm the next stage chunks while the arrival frame is already painted, so a
  // stage swap never lands on an empty screen on mobile data.
  useEffect(() => {
    prefetchNextStages();
  }, []);

  useEffect(() => {
    if (!arrivalComplete || bootstrapping) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkProfile(session.user.id);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkProfile(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [arrivalComplete, bootstrapping]);

  const checkProfile = async (userId: string) => {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();

    if (!error && data) {
      setHasProfile(true);
      setExistingProfile(data);
      setPaymentComplete(!!data.payment_completed);

      // Paid users never see welcome/confetti again
      if (data.payment_completed) {
        try {
          localStorage.setItem(`blackpal-welcome-seen:${userId}`, "1");
          localStorage.setItem(`blackpal-profile-100:${userId}`, "1");
        } catch {}
        navigate("/dashboard", { replace: true });
        return;
      }

      const completionStatus = checkProfileCompletion(data);

      if (completionStatus.readyForPayment) {
        const storedGeo: GeoData = {
          country: data.country || "",
          continent: data.continent || "",
          countryCode: data.country || "",
          paymentTier: data.payment_tier || "INTERNATIONAL",
          amountUSD:
            data.payment_tier === "NIGERIA" ? 20 : data.payment_tier === "AFRICA" ? 100 : 200,
          isNigeria: data.is_nigeria || false,
          isAfrica: data.is_africa || false,
        };
        setGeoData(storedGeo);
        setStage("payment-tier");
      } else {
        const geoInfo = await detectGeo();
        setGeoData(geoInfo);
        setStage("profile");
      }
    } else {
      setHasProfile(false);
      setExistingProfile(null);
      const geoInfo = await detectGeo();
      setGeoData(geoInfo);
      setStage("profile");
    }
  };

  const handleAuthSuccess = () => {
    // Auth state listener will handle the rest
  };

  const handleProfileComplete = (profileGeoData: GeoData) => {
    setGeoData(profileGeoData);
    setStage("payment-tier");
  };

  const handlePaymentMethodSelect = (method: string) => {
    console.log("Selected payment method:", method);
    setPaymentComplete(true);
    // First-time only after payment
    setStage("welcome");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {stage !== "arrival" && <ParticleField />}
        <CursorTrail />
      </div>

      {stage === "arrival" && (
        <ArrivalAnimation
          onComplete={() => {
            setArrivalComplete(true);
            setStage("portal");
          }}
        />
      )}

      {stage === "portal" && <GlassPortal onSuccess={handleAuthSuccess} />}

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        }
      >
        {stage === "profile" && user && (
          <ProfileSetupEnhanced
            userId={user.id}
            existingProfile={existingProfile}
            geoData={geoData}
            onComplete={handleProfileComplete}
          />
        )}

        {stage === "payment-tier" && geoData && (
          <PaymentTierCard geoData={geoData} onContinue={() => setStage("payment-gateway")} />
        )}

        {stage === "payment-gateway" && geoData && (
          <PaymentGateway
            geoData={geoData}
            userId={user?.id}
            onMethodSelect={handlePaymentMethodSelect}
            onBack={() => setStage("payment-tier")}
          />
        )}

        {stage === "welcome" && user && hasProfile && paymentComplete && (
          <WelcomeScene
            name={user.user_metadata?.name || "User"}
            onEnter={() => {
              try {
                localStorage.setItem(`blackpal-welcome-seen:${user.id}`, "1");
                localStorage.setItem(`blackpal-profile-100:${user.id}`, "1");
              } catch {}
              navigate("/dashboard", { replace: true });
            }}
          />
        )}
      </Suspense>
    </div>
  );
};

export default Index;
