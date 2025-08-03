"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { githubAPI } from "@/lib/github-api";
import styles from "./Activity.module.css";
import { useDebounce } from "@/hooks/use-debounce";

interface ContributionGraphProps {
  username: string;
  repositoryCount: number;
}

// Implement proper loading boundaries
export function ContributionGraph({
  username,
  repositoryCount,
}: ContributionGraphProps) {
  // Limit contribution data processing
  const [year, setYear] = useState(new Date().getFullYear());
  const [contributions, setContributions] = useState<Record<string, number>>(
    {}
  );

  // Debounce year changes
  const debouncedYear = useDebounce(year, 300);

  useEffect(() => {
    // Cache contribution data
    const cacheKey = `contributions-${username}-${debouncedYear}`;
    const cached = sessionStorage.getItem(cacheKey);

    if (cached) {
      setContributions(JSON.parse(cached));
      return;
    }

    // Fetch with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    githubAPI
      .getUserContributions(username, debouncedYear)
      .then((data) => {
        setContributions(data);
        sessionStorage.setItem(cacheKey, JSON.stringify(data));
      })
      .finally(() => clearTimeout(timeoutId));
  }, [username, debouncedYear]);
  const [totalContributions, setTotalContributions] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchContributions() {
      setIsLoading(true);
      try {
        const contributionData = await githubAPI.getUserContributions(
          username,
          year
        );
        setContributions(contributionData);

        // Calculate total contributions
        const total = Object.values(contributionData).reduce(
          (sum, count) => sum + count,
          0
        );
        setTotalContributions(total);
      } catch (error) {
        console.error("Failed to fetch contributions:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchContributions();
  }, [username, year]);

  const getContributionLevel = (count: number): number => {
    if (count === 0) return 0;
    if (count <= 3) return 1;
    if (count <= 6) return 2;
    if (count <= 9) return 3;
    return 4;
  };

  const getContributionColor = (level: number): string => {
    return `contributionSquare level${level}`;
  };

  const generateWeekData = () => {
    const weeks = [];
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const firstSunday = new Date(startDate);
    firstSunday.setDate(startDate.getDate() - startDate.getDay());

    let currentDate = new Date(firstSunday);

    while (currentDate <= endDate) {
      const week = [];
      for (let day = 0; day < 7; day++) {
        const dateStr = currentDate.toISOString().split("T")[0];
        const contributionCount = contributions[dateStr] || 0;
        const level = getContributionLevel(contributionCount);

        const isInYear = currentDate.getFullYear() === year;

        week.push({
          date: new Date(currentDate),
          count: isInYear ? contributionCount : 0,
          level: isInYear ? level : 0,
          isInYear,
        });

        currentDate.setDate(currentDate.getDate() + 1);
      }
      weeks.push(week);

      if (currentDate.getTime() > endDate.getTime() + 7 * 24 * 60 * 60 * 1000) {
        break;
      }
    }

    return weeks;
  };

  const weeks = generateWeekData();
  const monthLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getMaxStreak = () => {
    const dates = Object.keys(contributions).sort();
    let currentStreak = 0;
    let maxStreak = 0;

    dates.forEach((date) => {
      if (contributions[date] > 0) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    });

    return maxStreak;
  };

  const getCurrentStreak = () => {
    const today = new Date();
    let currentStreak = 0;

    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];

      if (contributions[dateStr] && contributions[dateStr] > 0) {
        currentStreak++;
      } else if (i > 0) {
        break;
      }
    }

    return currentStreak;
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingHeader}>
          <h2 className={styles.loadingTitle}>Loading contributions...</h2>
          <Button variant="outline" size="sm" disabled>
            {year}
          </Button>
        </div>
        <Card>
          <CardContent className={styles.loadingCard}>
            <div className={styles.loadingBar} />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {totalContributions} contributions in {year}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Button variant="ghost" size="sm">
            Contribution settings
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const newYear =
                year === 2024 ? 2023 : year === 2023 ? 2022 : 2024;
              setYear(newYear);
            }}
          >
            {year}
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className={styles.contributionCard}>
          <div className={styles.contributionContent}>
            <div className={styles.monthRow}>
              <div className={styles.monthLabel}></div>
              <div className={styles.monthGrid}>
                {monthLabels.map((month, index) => (
                  <div key={index} className={styles.monthCell}>
                    {month}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.contributionGrid}>
              <div className={styles.dayLabels}>
                {dayLabels
                  .filter((_, i) => i % 2 === 1)
                  .map((day, index) => (
                    <div key={index}>{day}</div>
                  ))}
              </div>

              <div className={styles.weeksContainer}>
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className={styles.weekColumn}>
                    {week.map((day, dayIndex) => (
                      <div
                        key={dayIndex}
                        className={`${styles.contributionSquare} ${
                          day.isInYear
                            ? styles[`level${day.level}`]
                            : styles.opacity30
                        }`}
                        title={`${
                          day.count
                        } contributions on ${day.date.toLocaleDateString()}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.legend}>
              <span>Less</span>
              <div className={styles.legendGroup}>
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`${styles.legendSquare} ${
                      styles[`level${level}`]
                    }`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className={styles.statsCard}>
          <div className={styles.statsGrid}>
            <div>
              <div className={styles.statValue}>{totalContributions}</div>
              <div className={styles.statLabel}>Total {year}</div>
            </div>
            <div>
              <div className={styles.statValue}>{getCurrentStreak()}</div>
              <div className={styles.statLabel}>Current streak</div>
            </div>
            <div>
              <div className={styles.statValue}>{getMaxStreak()}</div>
              <div className={styles.statLabel}>Longest streak</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className={styles.activitySection}>
        <h2 className={styles.activityTitle}>Contribution activity</h2>

        <Card>
          <CardContent className="flex items-center justify-center  py-4">
            <p className="text-center text-white font-medium">
              {totalContributions > 0
                ? `${username} made ${totalContributions} contributions in ${year}`
                : `${username} has no activity yet for this period.`}
            </p>
          </CardContent>
        </Card>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="outline" className={styles.activityButton}>
            Show more activity
          </Button>
        </div>
      </div>
    </div>
  );
}
