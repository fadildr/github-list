"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GitBranch,
  GitCommit,
  GitPullRequest,
  Star,
  GitFork,
  Bug,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { githubAPI } from "@/lib/github-api";
import { formatRelativeDate } from "@/lib/formatting";
import styles from "./Activity.module.css";

interface RecentActivityProps {
  username: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  actor: {
    login: string;
    avatar_url: string;
  };
  repo: {
    name: string;
    url: string;
  };
  created_at: string;
  payload: any;
}

export function RecentActivity({ username }: RecentActivityProps) {
  const [activities, setActivities] = useState<GitHubEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchActivities() {
      setIsLoading(true);
      try {
        const events = await githubAPI.getUserEvents(username);
        setActivities(events.slice(0, 10)); // Show only recent 10 activities
      } catch (error) {
        console.error("Failed to fetch activities:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchActivities();
  }, [username]);

  const getEventIcon = (eventType: string) => {
    const icons = {
      PushEvent: <GitCommit className={styles.activityIcon} />,
      CreateEvent: <GitBranch className={styles.activityIcon} />,
      PullRequestEvent: <GitPullRequest className={styles.activityIcon} />,
      IssuesEvent: <Bug className={styles.activityIcon} />,
      WatchEvent: <Star className={styles.activityIcon} />,
      ForkEvent: <GitFork className={styles.activityIcon} />,
      ReleaseEvent: <GitBranch className={styles.activityIcon} />,
    };
    return (
      icons[eventType as keyof typeof icons] || (
        <GitCommit className={styles.activityIcon} />
      )
    );
  };

  const formatEventMessage = (event: GitHubEvent) => {
    switch (event.type) {
      case "PushEvent":
        const commits = event.payload?.commits || [];
        return `pushed ${commits.length} commit${
          commits.length !== 1 ? "s" : ""
        } to ${event.repo.name}`;
      case "CreateEvent":
        return `created ${event.payload?.ref_type} in ${event.repo.name}`;
      case "PullRequestEvent":
        const action = event.payload?.action;
        const prNumber = event.payload?.pull_request?.number;
        return `${action} pull request #${prNumber} in ${event.repo.name}`;
      case "IssuesEvent":
        const issueAction = event.payload?.action;
        const issueNumber = event.payload?.issue?.number;
        return `${issueAction} issue #${issueNumber} in ${event.repo.name}`;
      case "WatchEvent":
        return `starred ${event.repo.name}`;
      case "ForkEvent":
        return `forked ${event.repo.name}`;
      case "ReleaseEvent":
        const releaseName = event.payload?.release?.name;
        return `released ${releaseName} in ${event.repo.name}`;
      default:
        return `${event.type.replace("Event", "").toLowerCase()} in ${
          event.repo.name
        }`;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader className={styles.recentHeader}>
          <CardTitle className={styles.recentTitle}>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className={styles.recentContent}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className={styles.recentLoadingContainer}>
              <div className={styles.recentLoadingAvatar} />
              <div className={styles.recentLoadingContent}>
                <div className={styles.recentLoadingLine1} />
                <div className={styles.recentLoadingLine2} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader className={styles.recentHeader}>
          <CardTitle className={styles.recentTitle}>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className={styles.recentContent}>
          <div className={styles.recentEmptyContainer}>
            <Calendar className={styles.recentEmptyIcon} />
            <p className={styles.recentEmptyText}>No recent activity found</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className={styles.recentHeader}>
        <CardTitle className={styles.recentTitle}>Recent Activity</CardTitle>
        <Badge variant="secondary" className={styles.recentBadge}>
          {activities.length} events
        </Badge>
      </CardHeader>
      <CardContent className={styles.recentContent}>
        <div className={styles.recentActivityList}>
          {activities.map((activity) => (
            <div key={activity.id} className={styles.recentActivityItem}>
              {getEventIcon(activity.type)}
              <div className={styles.recentActivityContent}>
                <p className={styles.recentActivityTitle}>
                  <strong>{activity.actor.login}</strong>{" "}
                  {formatEventMessage(activity)}
                </p>
                <div className={styles.recentActivityMeta}>
                  <span className={styles.recentActivityTime}>
                    {formatRelativeDate(activity.created_at)}
                  </span>
                  <a
                    href={`https://github.com/${activity.repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.recentActivityLink}
                  >
                    View repository
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {activity.type === "PushEvent" && activity.payload?.commits && (
                  <div className={styles.recentActivityDetails}>
                    <div className={styles.recentActivityBox}>
                      <div className={styles.recentActivityFiles}>
                        {activity.payload.commits
                          .slice(0, 3)
                          .map((commit: any, index: number) => (
                            <div key={index} className={styles.recentActivityFile}>
                              {commit.message}
                            </div>
                          ))}
                        {activity.payload.commits.length > 3 && (
                          <div>
                            ... and {activity.payload.commits.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className={styles.recentActivityRepo}>
                  <strong>Repository:</strong> {activity.repo.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
