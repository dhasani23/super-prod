import type { IssueIntegrationCfgs, IssueProviderKey } from './issue/issue.model';
import type {
  WorkContextAdvancedCfgKey,
  WorkContextCommon,
} from './workContext.model';
import type { EntityState } from './entity-state.model';
// Import the unified Project type from plugin-api
import type { Project as PluginProject } from '@super-productivity/plugin-api';

export type RoundTimeOption = '5M' | 'QUARTER' | 'HALF' | 'HOUR' | null | undefined;

export interface ProjectBasicCfg {
  title: string;
  // TODO remove maybe
  isArchived?: boolean;
  isHiddenFromMenu?: boolean;
  isEnableBacklog?: boolean;
  taskIds: string[];
  backlogTaskIds: string[];
  noteIds: string[];
}

// Omit conflicting properties from PluginProject when extending
export interface ProjectCopy
  extends
    Omit<PluginProject, 'advancedCfg' | 'theme'>,
    ProjectBasicCfg,
    WorkContextCommon {
  // Additional app-specific fields
  issueIntegrationCfgs?: IssueIntegrationCfgs;
}

export type Project = Readonly<ProjectCopy>;

export type ProjectCfgFormKey =
  | WorkContextAdvancedCfgKey
  | IssueProviderKey
  | 'basic'
  | 'theme';

export type ProjectState = EntityState<Project>;
