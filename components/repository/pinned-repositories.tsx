"use client";
import React, { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, GitFork, ExternalLink, Pin } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ErrorMessage } from "@/components/ui/error-message";
import { getLanguageColor, formatNumber } from "@/lib/formatting";
import styles from "./Repository.module.css";
import type { GitHubRepository } from "@/types/github";

interface PinnedRepositoriesProps {
  repositories: GitHubRepository[];
  isLoading: boolean;
  error: string | null;
}

const PinnedRepositoryCard = ({
  repository,
}: {
  repository: GitHubRepository;
}) => {
  return (
    <Card className={styles.repositoryCard}>
      <CardContent className={styles.repositoryContent}>
        <div className={styles.header}>
          <div className={styles.title}>
            <Pin className="h-4 w-4 text-gray-400" />
            <a
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.repositoryLink}
            >
              {repository.name}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <Badge variant="outline" className="text-xs">
            {repository.private ? "Private" : "Public"}
          </Badge>
        </div>

        {repository.description ? (
          <p className={styles.repositoryDescription}>
            {repository.description}
          </p>
        ) : (
          <p className={styles.repositoryNoDescription}>
            No description available
          </p>
        )}

        {repository.fork && (
          <div className={styles.repositoryForkInfo}>
            <GitFork className="h-3 w-3" />
            <span>Forked from {repository.full_name.split("/")[0]}</span>
          </div>
        )}

        <div className={styles.repositoryStats}>
          <div className={styles.repositoryStatsGroup}>
            {repository.language && (
              <div className={styles.repositoryStat}>
                <span
                  className={`${styles.languageDot} ${getLanguageColor(
                    repository.language
                  )}`}
                />
                <span className={styles.languageText}>
                  {repository.language}
                </span>
              </div>
            )}

            {repository.stargazers_count > 0 && (
              <div className={styles.repositoryStat}>
                <Star className="h-3 w-3" />
                <span className={styles.statText}>
                  {formatNumber(repository.stargazers_count)}
                </span>
              </div>
            )}

            {repository.forks_count > 0 && (
              <div className={styles.repositoryStat}>
                <GitFork className="h-3 w-3" />
                <span className={styles.statText}>
                  {formatNumber(repository.forks_count)}
                </span>
              </div>
            )}
          </div>

          {repository.topics && repository.topics.length > 0 && (
            <div className={styles.topicsContainer}>
              {repository.topics.slice(0, 2).map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="text-xs px-2 py-0"
                >
                  {topic}
                </Badge>
              ))}
              {repository.topics.length > 2 && (
                <Badge variant="secondary" className="text-xs px-2 py-0">
                  +{repository.topics.length - 2}
                </Badge>
              )}
            </div>
          )}
        </div>

        {repository.homepage && (
          <div className={styles.homepageLink}>
            <a
              href={repository.homepage}
              target="_blank"
              rel="noopener noreferrer"
            >
              🔗 {repository.homepage}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const LoadingSkeleton = () => (
  <div className={styles.loadingContainer}>
    {[...Array(6)].map((_, i) => (
      <Card key={i} className={styles.skeletonCard}>
        <CardContent className={styles.skeletonContent}>
          <div className={styles.skeletonSpace}>
            <div className={styles.skeletonRow}>
              <div className={styles.skeletonDot} />
              <div
                className={`${styles.skeletonLine} ${styles.skeletonLineShort}`}
              />
            </div>
            <div
              className={`${styles.skeletonLine} ${styles.skeletonLineMedium}`}
            />
            <div className={styles.skeletonGroup}>
              <div className={styles.skeletonBadge} />
              <div className={styles.skeletonBadgeSmall} />
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

const EmptyRepositories = () => (
  <Card>
    <CardContent className={styles.emptyContent}>
      <Pin className={styles.emptyIcon} />
      <h3 className={styles.emptyTitle}>No pinned repositories</h3>
      <p className={styles.emptyText}>
        Pin repositories to showcase your best work
      </p>
    </CardContent>
  </Card>
);

export const PinnedRepositories = React.memo(function PinnedRepositories({
  repositories,
  isLoading,
  error,
}: PinnedRepositoriesProps) {
  const [showAll, setShowAll] = useState(false);

  const allSortedRepos = useMemo(() => {
    return [...repositories].sort((a, b) => {
      const starsA = a.stargazers_count || 0;
      const starsB = b.stargazers_count || 0;
      if (starsA !== starsB) return starsB - starsA;

      const dateA = new Date(a.updated_at).getTime();
      const dateB = new Date(b.updated_at).getTime();
      return dateB - dateA;
    });
  }, [repositories]);

  const pinnedRepos = showAll ? allSortedRepos : allSortedRepos.slice(0, 6);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <Pin className="h-5 w-5" />
            Pinned repositories
          </h2>
          <Button
            variant="ghost"
            size="sm"
            style={{ color: "#58a6ff" }}
            disabled
          >
            <LoadingSpinner size="sm" className="mr-2" />
            Loading...
          </Button>
        </div>
        {LoadingSkeleton()}
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <Pin className="h-5 w-5" />
            Pinned repositories
          </h2>
        </div>
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <Pin className="h-5 w-5" />
          Pinned repositories
          {pinnedRepos.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {pinnedRepos.length}
            </Badge>
          )}
        </h2>
        <Button variant="ghost" size="sm" style={{ color: "#58a6ff" }}>
          Customize your pins
        </Button>
      </div>

      {pinnedRepos.length > 0 ? (
        <>
          <div className={styles.scrollableContainer}>
            <div className={styles.gridContainer}>
              {pinnedRepos.map((repo) => (
                <PinnedRepositoryCard key={repo.id} repository={repo} />
              ))}
            </div>
          </div>

          {allSortedRepos.length > 6 && (
            <div className={styles.showMoreContainer}>
              <Button
                variant="outline"
                onClick={() => setShowAll(!showAll)}
                className={styles.showMoreButton}
              >
                {showAll
                  ? "Show less"
                  : `Show all ${allSortedRepos.length - 6} repositories`}
              </Button>
            </div>
          )}
        </>
      ) : (
        <EmptyRepositories />
      )}
    </div>
  );
});
