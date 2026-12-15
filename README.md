# Bread Pitt


## Prop drilling
- Passing a prop through components that do not use it, to reach one that does
- A page cannot receive a prop from its layout


## Context
- A context is an object that holds a value any component inside it can read
- `createContext` runs once, at the top of the file, outside any component
- The arguement to `createContext` is the default, used when nothing provides a value



## Provider
- A provider is a component that supplies a context value to everything inside it
- IT takes `children`, typed `React.ReactNode`, the same as a layout
- `createContext(...)` sets the default. The `value` prop sets what is actually read


## usePathname
-  `usePathname()` from `next/navigation` hands back the current path as a string
- It re-runs the component when the path changes