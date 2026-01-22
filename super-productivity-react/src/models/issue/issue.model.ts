// Issue model - temporarily stubbed for initial migration
// Full implementation will be migrated during issue integration step

export type IssueProviderKey = 
  | 'JIRA'
  | 'GITHUB'
  | 'GITLAB'
  | 'CALDAV'
  | 'OPEN_PROJECT'
  | 'GITEA'
  | 'REDMINE'
  | 'TRELLO'
  | 'LINEAR'
  | 'CLICKUP'
  | 'CALENDAR';

export interface IssueIntegrationCfgs {
  [key: string]: any;
}

export interface IssueData {
  id: string;
  title: string;
  body?: string;
  [key: string]: any;
}
