/// <reference types="vite/client" />

declare module "portfolio-project" {
  export interface PortfolioProject {
    name: string;
    description: string | null;
    topics: string[];
    repo_url: string;
    deploy_url: string | null;
  }

  export default function getRepositories(
    username: string,
  ): Promise<PortfolioProject[]>;
}
