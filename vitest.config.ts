import { configDefaults, defineConfig } from 'vitest/config';

// Skip local tool folders (they can hold a nested git worktree with its own copy of the tests).
export default defineConfig({
  test: { exclude: [...configDefaults.exclude, '.?laude/**', '.gstack/**'] },
});
