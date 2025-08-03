"use client";
import { SearchView } from "@/components/search/search-view";
import { useUserSearch } from "@/hooks/use-user-search";
import styles from "@/styles/pages/Home.module.css";

export default function HomePage() {
  const { users, isSearching, searchError, searchUsers } = useUserSearch();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.maxWidth}>
          <SearchView
            users={users}
            isSearching={isSearching}
            searchError={searchError}
            onSearch={searchUsers}
          />
        </div>
      </div>
    </div>
  );
}
