"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code2 } from "lucide-react";
import { getLanguageColor } from "@/lib/formatting";
import styles from "./Repository.module.css";
import type { GitHubRepository } from "@/types/github";

interface LanguageStatsProps {
  repositories: GitHubRepository[];
  isLoading: boolean;
}

interface LanguageData {
  name: string;
  count: number;
  percentage: number;
  totalBytes: number;
  color: string;
}

export function LanguageStats({ repositories, isLoading }: LanguageStatsProps) {
  const [showAll, setShowAll] = useState(false);

  const languageStats = useMemo(() => {
    if (!repositories.length) return [];

    // Count languages from repositories
    const languageCount: Record<string, number> = {};
    const languageBytes: Record<string, number> = {};

    repositories.forEach((repo) => {
      if (repo.language) {
        languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
        // Simulate bytes based on repository size (GitHub API doesn't provide language bytes in repo list)
        languageBytes[repo.language] =
          (languageBytes[repo.language] || 0) + (repo.size || 0);
      }
    });

    const totalRepos = Object.values(languageCount).reduce(
      (sum, count) => sum + count,
      0
    );
    const totalBytes = Object.values(languageBytes).reduce(
      (sum, bytes) => sum + bytes,
      0
    );

    const stats: LanguageData[] = Object.entries(languageCount)
      .map(([name, count]) => ({
        name,
        count,
        percentage: (count / totalRepos) * 100,
        totalBytes: languageBytes[name] || 0,
        color: getLanguageColor(name),
      }))
      .sort((a, b) => b.count - a.count);

    return stats;
  }, [repositories]);

  const displayedLanguages = showAll
    ? languageStats
    : languageStats.slice(0, 5);
  const topLanguage = languageStats[0];

  // Perubahan class names untuk loading state
  if (isLoading) {
    return (
      <Card className={styles.languageContainer}>
        <CardHeader>
          <CardTitle className={styles.languageTitle}>
            <Code2 className="h-4 w-4" />
            Languages
          </CardTitle>
        </CardHeader>
        <CardContent className={styles.languageContent}>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={styles.languageItem}>
              <div className={styles.languageInfo}>
                <span className={styles.languageDot} />
                <div className={styles.languageStats}>
                  <div className={styles.languageName} />
                  <div className={styles.languageStats} />
                </div>
              </div>
              <div className={styles.languageProgressBar}>
                <div className={styles.languageProgressFill} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  // Perubahan untuk empty state
  if (languageStats.length === 0) {
    return (
      <Card className={styles.languageContainer}>
        <CardHeader>
          <CardTitle className={styles.languageTitle}>
            <Code2 className="h-4 w-4" />
            Languages
          </CardTitle>
        </CardHeader>
        <CardContent className={styles.languageContent}>
          <div className={styles.emptyContent}>
            <Code2 className={styles.emptyIcon} />
            <p className={styles.emptyText}>No languages detected</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Perubahan untuk rendering utama
  return (
    <Card className={styles.languageContainer}>
      <CardHeader>
        <CardTitle className={styles.languageHeader}>
          <div className={styles.languageTitle}>
            <Code2 className="h-4 w-4" />
            Languages
          </div>
          {topLanguage && (
            <Badge variant="secondary" className={styles.languageBadge}>
              {topLanguage.name} {topLanguage.percentage.toFixed(1)}%
            </Badge>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className={styles.languageContent}>
        <div className={styles.languageContent}>
          {displayedLanguages.map((lang) => (
            <div key={lang.name} className={styles.languageItem}>
              <div className={styles.languageItemHeader}>
                <div className={styles.languageInfo}>
                  <span className={`${styles.languageDot} ${lang.color}`} />
                  <span className={styles.languageName}>{lang.name}</span>
                </div>
                <div className={styles.languageStats}>
                  <span>{lang.percentage.toFixed(1)}%</span>
                  <span>({lang.count} repos)</span>
                </div>
              </div>

              <div className={styles.languageProgressBar}>
                <div
                  className={`${styles.languageProgressFill} ${lang.color}`}
                  style={{ width: `${lang.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {languageStats.length > 5 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            className={styles.languageShowMore}
          >
            {showAll
              ? "Show less"
              : `Show ${languageStats.length - 5} more languages`}
          </Button>
        )}

        <div className={styles.languageStatsContainer}>
          <div className={styles.languageStatsGrid}>
            <div>
              <div className={styles.languageStatValue}>
                {languageStats.length}
              </div>
              <div className={styles.languageStatLabel}>Languages</div>
            </div>
            <div>
              <div className={styles.languageStatValue}>
                {repositories.length}
              </div>
              <div className={styles.languageStatLabel}>Repositories</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
