import { notFound } from "next/navigation";
import { githubAPI } from "@/lib/github-api";
import { UserProfile } from "@/components/profile/user-profile";
import { PinnedRepositories } from "@/components/repository/pinned-repositories";
import { ContributionGraph } from "@/components/activity/contribution-graph";
import { RecentActivity } from "@/components/activity/recent-activity";
import { LanguageStats } from "@/components/repository/language-stats";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import styles from "@/styles/pages/UserDetailPage.module.css";

interface UserDetailPageProps {
  params: {
    username: string;
  };
}

// Pre-fetch data on server side
export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { username } = params;

  // Parallel fetch with timeout
  const [user, repositories] = await Promise.all([
    githubAPI.getUserDetails(username),
    githubAPI.getUserRepositories(username),
  ]);

  if (!user) {
    notFound();
  }

  // Limit repositories data
  const limitedRepos = repositories.slice(0, 30);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.container}>
        <div className={styles.backButtonContainer}>
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
          </Link>
        </div>

        <div className={styles.contentWrapper}>
          <div className={styles.gridContainer}>
            {/* Left Sidebar - User Profile */}
            <div className={styles.sidebarColumn}>
              <div className={styles.sidebar}>
                <UserProfile user={user} />
                <LanguageStats repositories={repositories} isLoading={false} />
                <RecentActivity username={user.login} />
              </div>
            </div>

            {/* Main Content - Repositories & Activity */}
            <div className={styles.mainColumn}>
              <div className={styles.mainContent}>
                <PinnedRepositories
                  repositories={repositories}
                  isLoading={false}
                  error={null}
                />

                <ContributionGraph
                  username={user.login}
                  repositoryCount={repositories.length}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
