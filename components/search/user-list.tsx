"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { GitHubUser } from "@/types/github";
import { User, ExternalLink, MapPin, Users } from "lucide-react";
import Link from "next/link";
import styles from "./UserList.module.css";

interface UserListProps {
  users: GitHubUser[];
  isLoading: boolean;
}

export function UserList({ users, isLoading }: UserListProps) {
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        {[...Array(3)].map((_, i) => (
          <Card key={i} className={styles.loadingCard}>
            <CardContent className={styles.loadingContent}>
              <div className={styles.loadingFlex}>
                <div className={styles.loadingAvatar} />
                <div className={styles.loadingTextContainer}>
                  <div className={styles.loadingLine1} />
                  <div className={styles.loadingLine2} />
                  <div className={styles.loadingLine3} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        Search Results ({users.length} users found)
      </h2>
      <div className={styles.grid}>
        {users.map((user) => (
          <Card key={user.id} className={styles.card}>
            <CardContent className={styles.cardContent}>
              <div className={styles.flexContainer}>
                <div className={styles.flexStart}>
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={user.avatar_url || "/placeholder.svg"}
                      alt={user.login}
                    />
                    <AvatarFallback>
                      <User className="h-8 w-8" />
                    </AvatarFallback>
                  </Avatar>
                  <div className={styles.userInfo}>
                    <h3 className={styles.username}>{user.login}</h3>
                    {user.name && (
                      <p className={styles.userFullName}>{user.name}</p>
                    )}
                    <div className={styles.statsContainer}>
                      {user.public_repos !== undefined && (
                        <div className={styles.statItem}>
                          <span>{user.public_repos} repositories</span>
                        </div>
                      )}

                      {user.followers !== undefined && (
                        <div className={styles.statItem}>
                          <Users className="h-3 w-3" />
                          <span>{user.followers} followers</span>
                        </div>
                      )}

                      {user.location && (
                        <div className={styles.statItem}>
                          <MapPin className="h-3 w-3" />
                          <span>{user.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.actionButtons}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(user.html_url, "_blank");
                    }}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Link href={`/user/${user.login}`} passHref>
                    <Button onClick={(e) => e.stopPropagation()}>
                      View Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
