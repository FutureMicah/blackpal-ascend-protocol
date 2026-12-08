import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Lock, Play, Award, Search, Filter, BarChart3, GitBranch } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CinematicModal } from "@/components/CinematicModal";
import { AchievementShare as SocialShare } from "@/components/AchievementShare";
import { FloatingNav } from "@/components/FloatingNav";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: string;
  category: string;
  xp_reward: number;
  cinematic_id: string | null;
  unlocked: boolean;
  awarded_at?: string;
  progress?: number;
  unlock_condition?: any;
}

const Achievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [filteredAchievements, setFilteredAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [rarityFilter, setRarityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [showCinematic, setShowCinematic] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/");
        return;
      }
      setUserId(user.id);

      // Fetch user profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, xp_points")
        .eq("id", user.id)
        .single();
      
      setUserProfile(profile);

      // Fetch all achievements
      const { data: allAchievements, error: achievementsError } = await supabase
        .from("achievements")
        .select("*")
        .order("category", { ascending: true });

      if (achievementsError) throw achievementsError;

      // Fetch user's unlocked achievements
      const { data: userAchievements, error: userError } = await supabase
        .from("user_achievements")
        .select("achievement_id, awarded_at, progress, cinematic_watched")
        .eq("user_id", user.id);

      if (userError) throw userError;

      // Merge data
      const mergedAchievements = allAchievements?.map((achievement) => {
        const userAchievement = userAchievements?.find(
          (ua) => ua.achievement_id === achievement.id
        );

        // Extract progress as number
        let progressValue = 0;
        let hasProgress = false;
        if (userAchievement?.progress && typeof userAchievement.progress === 'object') {
          progressValue = Number((userAchievement.progress as any).current) || 0;
          hasProgress = true;
        }

        // An achievement is only unlocked once it is actually awarded. A row that
        // carries partial progress but no award date is still in progress, otherwise
        // the card claims "Unlocked" with an empty date and hides its progress bar.
        const target = Number((achievement.unlock_condition as any)?.target);
        const targetMet = hasProgress && Number.isFinite(target) && target > 0 && progressValue >= target;

        return {
          ...achievement,
          unlocked: !!userAchievement && (!!userAchievement.awarded_at || targetMet || !hasProgress),
          awarded_at: userAchievement?.awarded_at,
          progress: progressValue,
          unlock_condition: achievement.unlock_condition,
        };
      }) || [];

      setAchievements(mergedAchievements);
      setFilteredAchievements(mergedAchievements);
    } catch (error) {
      console.error("Error loading achievements:", error);
      toast({
        title: "Error",
        description: "Failed to load achievements",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter achievements
  useEffect(() => {
    let filtered = [...achievements];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (a) =>
          a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter((a) => a.category === categoryFilter);
    }

    // Rarity filter
    if (rarityFilter !== "all") {
      filtered = filtered.filter((a) => (a.rarity || "").toLowerCase() === rarityFilter);
    }

    // Status filter
    if (statusFilter === "unlocked") {
      filtered = filtered.filter((a) => a.unlocked);
    } else if (statusFilter === "locked") {
      filtered = filtered.filter((a) => !a.unlocked);
    }

    setFilteredAchievements(filtered);
  }, [achievements, searchQuery, categoryFilter, rarityFilter, statusFilter]);

  const getRarityColor = (rarity: string) => {
    switch ((rarity || "").toLowerCase()) {
      case "legendary":
        return "bg-gradient-to-r from-amber-500 to-orange-600";
      case "epic":
        return "bg-gradient-to-r from-purple-500 to-pink-600";
      case "rare":
        return "bg-gradient-to-r from-blue-500 to-cyan-600";
      case "uncommon":
        return "bg-gradient-to-r from-green-500 to-emerald-600";
      default:
        return "bg-muted";
    }
  };

  const getProgressFromCondition = (achievement: Achievement): number => {
    if (achievement.unlocked) return 100;

    // Deterministic progress: use the stored counter against the unlock target so
    // the bar never changes between renders. No target means we cannot measure it.
    const current = typeof achievement.progress === "number" ? achievement.progress : 0;
    const target = Number(achievement.unlock_condition?.target);
    if (!Number.isFinite(target) || target <= 0) return 0;

    return Math.max(0, Math.min(99, Math.round((current / target) * 100)));
  };

  const replayCinematic = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setShowCinematic(true);
  };

  const groupedAchievements = filteredAchievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = [];
    }
    acc[achievement.category].push(achievement);
    return acc;
  }, {} as Record<string, Achievement[]>);

  if (loading) {
    return (
      <div className="min-h-[100dvh] bg-background pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:pb-8 md:pt-24">
        <div className="max-w-7xl mx-auto space-y-4 px-4 py-5 sm:p-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-52 sm:h-64" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const unlockedPercent = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;
  const categories = Array.from(new Set(achievements.map(a => a.category)));
  const rarities = Array.from(new Set(achievements.map(a => (a.rarity || "").toLowerCase()).filter(Boolean)));

  return (
    <div className="min-h-[100dvh] bg-background rebrand-achievements pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:pb-8 md:pt-24">
      <FloatingNav />
      <CinematicModal
        open={showCinematic}
        onOpenChange={setShowCinematic}
        achievement={selectedAchievement}
      />
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/20 to-accent/20 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className="self-start -ml-2 h-9 px-2 text-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>

            <div className="grid grid-cols-2 gap-2 w-full sm:flex sm:w-auto">
              <Button
                variant="outline"
                onClick={() => navigate("/achievements/stats")}
                className="h-9 px-2 text-xs sm:text-sm sm:px-4"
              >
                <BarChart3 className="mr-1.5 h-4 w-4 shrink-0" />
                <span className="truncate">Statistics</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/achievements/paths")}
                className="h-9 px-2 text-xs sm:text-sm sm:px-4"
              >
                <GitBranch className="mr-1.5 h-4 w-4 shrink-0" />
                <span className="truncate">Paths</span>
                <span className="hidden sm:inline">&nbsp;&amp; Challenges</span>
              </Button>
            </div>
          </div>

          <div className="space-y-1 sm:space-y-2">
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">Achievement Vault</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Track your progress and unlock legendary rewards
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-xl sm:text-2xl font-bold">
                {unlockedCount}/{totalCount}
              </span>
              <span className="text-sm sm:text-base text-muted-foreground">Unlocked</span>
            </div>
            <Progress value={unlockedPercent} className="w-full sm:flex-1 sm:max-w-md order-last sm:order-none" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 space-y-2 sm:space-y-4">
        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground sm:mb-4">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
          {/* Search */}
          <div className="relative col-span-3 md:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search achievements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="text-xs px-2 sm:text-sm sm:px-3">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Rarity filter */}
          <Select value={rarityFilter} onValueChange={setRarityFilter}>
            <SelectTrigger className="text-xs px-2 sm:text-sm sm:px-3">
              <SelectValue placeholder="All Rarities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Rarities</SelectItem>
              {rarities.map((rarity) => (
                <SelectItem key={rarity} value={rarity}>
                  {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Status filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="text-xs px-2 sm:text-sm sm:px-3">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="unlocked">Unlocked</SelectItem>
              <SelectItem value="locked">Locked</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Achievement Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6 pt-2 space-y-8 sm:space-y-12">
        {filteredAchievements.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border/60 py-12 text-center">
            <Award className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-semibold">No achievements match these filters</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setRarityFilter("all");
                setStatusFilter("all");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
        {Object.entries(groupedAchievements).map(([category, categoryAchievements]) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 capitalize flex items-center gap-2">
              <span className="w-1 h-6 sm:h-8 bg-primary rounded-full" />
              {category}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {categoryAchievements.map((achievement, index) => {
                const progress = getProgressFromCondition(achievement);
                
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card
                      className={`relative overflow-hidden transition-all duration-300 ${
                        achievement.unlocked
                          ? "md:hover:scale-105 hover:shadow-xl cursor-pointer"
                          : "opacity-75"
                      }`}
                    >
                      {/* Rarity Accent */}
                      <div className={`h-2 ${getRarityColor(achievement.rarity)}`} />

                      <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                        {/* Icon & Lock */}
                        <div className="flex items-start justify-between">
                          <div className="relative">
                            <div
                              className={`text-5xl sm:text-6xl ${
                                achievement.unlocked ? "" : "grayscale blur-sm"
                              }`}
                            >
                              {achievement.icon}
                            </div>
                            {!achievement.unlocked && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Lock className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground" />
                              </div>
                            )}
                          </div>

                          <Badge variant={achievement.unlocked ? "default" : "secondary"} className="shrink-0">
                            {achievement.rarity}
                          </Badge>
                        </div>

                        {/* Title & Description */}
                        <div className="space-y-1 sm:space-y-2">
                          <h3 className="font-bold text-lg sm:text-xl leading-snug break-words">{achievement.name}</h3>
                          <p className="text-sm text-muted-foreground break-words">
                            {achievement.description}
                          </p>
                        </div>

                        {/* Progress or Award Date */}
                        {achievement.unlocked ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                              <Award className="h-4 w-4 shrink-0" />
                              <span className="truncate">
                                Unlocked{" "}
                                {achievement.awarded_at &&
                                  new Date(achievement.awarded_at).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                              <span>+{achievement.xp_reward} XP</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {achievement.cinematic_id && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="flex-1 min-w-[7rem]"
                                  onClick={() => replayCinematic(achievement)}
                                >
                                  <Play className="mr-2 h-4 w-4 shrink-0" />
                                  Replay
                                </Button>
                              )}
                              {userProfile && (
                              <SocialShare
                                achievement={achievement}
                                userStats={{
                                  displayName: userProfile.display_name,
                                  xpPoints: userProfile.xp_points || 0,
                                  achievementCount: achievements.filter(a => a.unlocked).length
                                }}
                              />
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-semibold">{progress}%</span>
                            </div>
                            <Progress value={progress} />
                          </div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
