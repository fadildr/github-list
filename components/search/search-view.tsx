"use client";
import { SearchInput } from "@/components/search/search-input";
import { UserList } from "@/components/search/user-list";
import { ErrorMessage } from "@/components/ui/error-message";
import styles from "./Search.module.css";
import type { GitHubUser } from "@/types/github";

interface SearchViewProps {
  users: GitHubUser[];
  isSearching: boolean;
  searchError: string | null;
  onSearch: (query: string) => void;
}

export const SearchView = ({
  users,
  isSearching,
  searchError,
  onSearch,
}: SearchViewProps) => (
  <div className={styles.searchViewContainer}>
    <header className={styles.searchHeader}>
      <h1 className={styles.searchTitle}>GitHub Explorer</h1>
      <p className={styles.searchSubtitle}>
        Search for GitHub users and explore their repositories
      </p>
    </header>

    <div className={styles.searchContent}>
      <SearchInput onSearch={onSearch} isLoading={isSearching} />

      {searchError && <ErrorMessage message={searchError} />}

      <UserList users={users} isLoading={isSearching} />
    </div>
  </div>
);
