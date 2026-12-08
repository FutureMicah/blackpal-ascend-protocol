import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { AchievementPaths } from "@/components/AchievementPaths";
import { TimedChallenges } from "@/components/TimedChallenges";
import { supabase } from "@/integrations/supabase/client";
import { ParticleField } from "@/components/ParticleField";
import { FloatingNav } from "@/components/FloatingNav";
import { Skeleton } from "@/components/ui/skeleton";

const AchievementPathsPage = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/");
        return;
      }
      setUserId(user.id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative pt-14 pb-24 md:pb-8 md:pt-24">
      <ParticleField />
      <FloatingNav />

      {/* Header */}
      <div className="bg-gradient-to-br from-primary/20 to-accent/20 border-b relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:p-6 space-y-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/achievements")}
            className="mb-1 sm:mb-4 -ml-2 h-9 px-2 text-sm"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Achievements
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1 sm:space-y-2"
          >
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">Achievement Progression</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Explore achievement paths and take on time-limited challenges
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:p-6 py-5 sm:py-6 space-y-6 sm:space-y-8 relative z-10">
        {loading || !userId ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-64 sm:h-96" />
          </div>
        ) : (
          <>
            {/* Time-Limited Challenges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <TimedChallenges userId={userId} />
            </motion.div>

            {/* Achievement Paths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <AchievementPaths userId={userId} />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default AchievementPathsPage;
