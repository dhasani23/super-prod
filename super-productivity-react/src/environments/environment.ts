// React version environment configuration
export const environment = {
  production: import.meta.env.VITE_PRODUCTION === 'true',
  stage: import.meta.env.VITE_STAGE === 'true',
  version: import.meta.env.VITE_VERSION || '17.0.0-RC.13',
};
