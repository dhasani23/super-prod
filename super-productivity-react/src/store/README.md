# Redux Toolkit Store Architecture

This directory contains the Redux Toolkit store configuration, mirroring the NgRx architecture from the Angular application.

## Structure

```
store/
├── index.ts                 # Root store configuration with configureStore
├── rootState.ts            # TypeScript interfaces for all state slices
├── slices/                 # Redux Toolkit slices (replaces NgRx reducers + actions)
│   ├── projectSlice.ts
│   ├── taskSlice.ts
│   ├── tagSlice.ts
│   ├── configSlice.ts
│   ├── workContextSlice.ts
│   ├── noteSlice.ts
│   ├── layoutSlice.ts
│   ├── boardsSlice.ts
│   ├── plannerSlice.ts
│   ├── appStateSlice.ts
│   ├── timeTrackingSlice.ts
│   └── menuTreeSlice.ts
├── selectors/              # Memoized selectors (replaces NgRx selectors)
│   ├── projectSelectors.ts
│   ├── taskSelectors.ts
│   ├── tagSelectors.ts
│   └── workContextSelectors.ts
├── thunks/                 # Async thunks (replaces NgRx effects)
│   ├── projectThunks.ts
│   ├── taskThunks.ts
│   ├── tagThunks.ts
│   ├── configThunks.ts
│   ├── workContextThunks.ts
│   └── noteThunks.ts
└── middleware/             # Custom middleware (future use)
```

## Usage

### In Components

```typescript
import { useAppSelector, useAppDispatch } from '../store';
import { selectAllTasks } from '../store/selectors';
import { addTask } from '../store/slices/taskSlice';

function MyComponent() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectAllTasks);
  
  const handleAddTask = () => {
    dispatch(addTask({ title: 'New Task' }));
  };
  
  return <div>{/* ... */}</div>;
}
```

### Redux DevTools

The store is configured with Redux DevTools enabled in development mode. Install the [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools) to inspect state and actions.

## Migration Status

- ✅ Store architecture established
- ✅ All feature slices created with placeholder reducers
- ✅ Basic selectors created for core features
- ✅ Async thunk structure established
- ⏳ Full reducer implementations (pending model migration)
- ⏳ Complete selector implementations (pending feature migration)
- ⏳ Async thunk implementations (pending persistence layer migration)

## Notes

- Each slice is currently a skeleton with TODO markers
- Implementations will be filled in during subsequent migration steps
- State shape matches Angular NgRx structure for data compatibility
- Uses Redux Toolkit's Immer for immutable updates
