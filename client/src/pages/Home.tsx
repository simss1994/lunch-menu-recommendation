import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles, RefreshCw } from "lucide-react";
import type { MenuItem, RecommendationHistory, Category } from "@shared/schema";
import { categories } from "@shared/schema";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [currentRecommendation, setCurrentRecommendation] = useState<MenuItem | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [errorType, setErrorType] = useState<"404" | "general" | null>(null);

  const { data: history = [], isLoading: historyLoading, isError: historyError, isFetching: historyFetching, refetch: refetchHistory } = useQuery<RecommendationHistory[]>({
    queryKey: ["/api/history"],
  });

  const recommendMutation = useMutation({
    mutationFn: async () => {
      const category = selectedCategory === "all" ? undefined : selectedCategory;
      const response = await apiRequest("POST", "/api/recommend", { category });
      const data = await response.json();
      return data as MenuItem;
    },
    onSuccess: (data) => {
      setErrorType(null);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentRecommendation(data);
        setIsAnimating(false);
      }, 300);
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
    onError: (error: Error) => {
      console.error("Recommendation error:", error);
      if (error.message.startsWith("404")) {
        setErrorType("404");
      } else {
        setErrorType("general");
      }
    },
  });

  const handleRecommend = () => {
    recommendMutation.mutate();
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background with texture */}
      <div className="fixed inset-0 -z-10 page-background" />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 
              className="text-4xl md:text-5xl font-bold mb-2 gradient-text-hero"
              data-testid="text-app-title"
            >
              오늘 뭐 먹지?
            </h1>
            <p className="text-muted-foreground text-sm md:text-base" data-testid="text-app-subtitle">
              점심 메뉴 고민 끝! 랜덤으로 추천받아보세요
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Category Filter */}
        <section className="mb-8" aria-label="카테고리 필터">
          <div className="flex flex-wrap gap-3 justify-center">
            <CategoryButton
              active={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              label="전체"
              color="default"
            />
            {categories.map((cat) => (
              <CategoryButton
                key={cat}
                active={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                label={cat}
                color={getCategoryColor(cat)}
              />
            ))}
          </div>
        </section>

        {/* Main Recommendation Card */}
        <section className="mb-12" aria-label="메뉴 추천">
          <div className="relative mx-auto max-w-md rounded-2xl p-8 md:p-12 transition-all duration-300 skeuomorphic-card">
            {/* Inner highlight */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none skeuomorphic-card-inner-highlight" />

            <div className="relative z-10">
              {recommendMutation.isPending ? (
                <div className="text-center" data-testid="loading-recommendation">
                  <RefreshCw className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
                  <p className="text-muted-foreground text-lg">
                    메뉴를 고르는 중...
                  </p>
                </div>
              ) : recommendMutation.isError && errorType === "404" ? (
                <div className="text-center" data-testid="error-state-404">
                  <p className="text-destructive text-lg font-medium mb-2">
                    선택한 카테고리에 메뉴가 없습니다
                  </p>
                  <p className="text-muted-foreground text-sm">
                    다른 카테고리를 선택하거나 "전체"에서 추천받아보세요
                  </p>
                </div>
              ) : recommendMutation.isError ? (
                <div className="text-center" data-testid="error-state">
                  <p className="text-destructive text-lg font-medium mb-2">
                    추천에 실패했습니다
                  </p>
                  <p className="text-muted-foreground text-sm">
                    잠시 후 다시 시도해주세요
                  </p>
                </div>
              ) : currentRecommendation ? (
                <div className={`text-center transition-all duration-300 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <div 
                    className={`inline-block px-4 py-1.5 rounded-full mb-6 text-sm font-medium text-white category-badge ${getCategoryBgClass(currentRecommendation.category as Category)}`}
                    data-testid={`badge-category-${currentRecommendation.category}`}
                  >
                    {currentRecommendation.category}
                  </div>
                  <h2 
                    className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
                    data-testid="text-recommended-menu"
                  >
                    {currentRecommendation.name}
                  </h2>
                  {currentRecommendation.description && (
                    <p className="text-muted-foreground text-sm md:text-base" data-testid="text-menu-description">
                      {currentRecommendation.description}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center">
                  <Sparkles className="w-16 h-16 mx-auto mb-4 text-primary opacity-50" />
                  <p className="text-muted-foreground text-lg" data-testid="text-empty-state">
                    추천받기 버튼을 눌러보세요!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Recommend Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={handleRecommend}
              disabled={recommendMutation.isPending}
              data-testid="button-recommend"
              className={`group relative px-8 py-4 rounded-2xl text-lg font-bold text-white transition-all duration-150 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed skeuomorphic-button-primary ${recommendMutation.isPending ? 'pressed' : ''}`}
            >
              <span className="flex items-center gap-2" data-testid={recommendMutation.isPending ? "loading-state" : "idle-state"}>
                <RefreshCw className={`w-5 h-5 ${recommendMutation.isPending ? 'animate-spin' : ''}`} />
                {recommendMutation.isPending ? "추천 중..." : "메뉴 추천받기"}
              </span>
              {!recommendMutation.isPending && (
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none skeuomorphic-card-inner-highlight" />
              )}
            </button>
          </div>
        </section>

        {/* History Section */}
        {historyLoading ? (
          <div className="text-center py-8" data-testid="loading-history">
            <p className="text-muted-foreground">히스토리를 불러오는 중...</p>
          </div>
        ) : historyError ? (
          <div className="text-center py-8" data-testid="error-history">
            <p className="text-destructive mb-3">히스토리를 불러오는데 실패했습니다</p>
            <button
              onClick={() => refetchHistory()}
              disabled={historyFetching}
              data-testid="button-retry-history"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground transition-all active:scale-95 disabled:opacity-70 skeuomorphic-button-secondary"
            >
              {historyFetching ? (
                <>
                  <RefreshCw className="w-4 h-4 inline mr-2 animate-spin" />
                  재시도 중...
                </>
              ) : (
                "다시 시도"
              )}
            </button>
          </div>
        ) : history.length > 0 && (
          <section aria-label="추천 히스토리">
            <h3 className="text-xl font-bold mb-4 text-foreground" data-testid="text-history-title">
              최근 추천 메뉴
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {history.slice(0, 6).map((item, index) => (
                <div
                  key={item.id}
                  data-testid={`card-history-${index}`}
                  className="rounded-xl p-4 transition-all duration-200 hover:scale-[1.02] history-card"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground" data-testid={`text-history-menu-${index}`}>
                        {item.menuName}
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-history-category-${index}`}>
                        {item.category}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`text-history-time-${index}`}>
                      {new Date(item.recommendedAt).toLocaleDateString('ko-KR', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

interface CategoryButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
  color: string;
}

function CategoryButton({ active, onClick, label, color }: CategoryButtonProps) {
  const getBgClass = (cat: string): string => {
    if (!active) return "";
    if (color === "default") return "skeuomorphic-button-primary";
    
    const bgClasses: Record<string, string> = {
      "var(--category-korean)": "category-bg-korean",
      "var(--category-chinese)": "category-bg-chinese",
      "var(--category-japanese)": "category-bg-japanese",
      "var(--category-western)": "category-bg-western",
      "var(--category-snack)": "category-bg-snack",
      "var(--category-cafe)": "category-bg-cafe",
    };
    
    return bgClasses[color] || "";
  };

  return (
    <button
      onClick={onClick}
      data-testid={`button-category-${label}`}
      className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-150 active:scale-95 ${
        active 
          ? `text-white category-button-active ${getBgClass(color)}` 
          : "text-foreground category-button-inactive"
      }`}
    >
      {label}
    </button>
  );
}

function getCategoryColor(category: Category): string {
  const colors: Record<Category, string> = {
    한식: "var(--category-korean)",
    중식: "var(--category-chinese)",
    일식: "var(--category-japanese)",
    양식: "var(--category-western)",
    분식: "var(--category-snack)",
    카페: "var(--category-cafe)",
  };
  return colors[category];
}

function getCategoryBgClass(category: Category): string {
  const classes: Record<Category, string> = {
    한식: "bg-emerald-500",
    중식: "bg-red-500",
    일식: "bg-orange-500",
    양식: "bg-violet-500",
    분식: "bg-pink-500",
    카페: "bg-indigo-500",
  };
  return classes[category];
}
