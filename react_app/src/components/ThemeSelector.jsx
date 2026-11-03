import React, { useState } from 'react';

const THEME_KEY = 'gregg_dict01_theme';

const ThemeSelector = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'system'
  );

  function changeTheme(event) {
    const preference = event.target.value;
    setTheme(preference);
    document.documentElement.dataset.theme = preference;
    try {
      localStorage.setItem(THEME_KEY, preference);
    } catch {
      // The selector still works when browser storage is unavailable.
    }
  }

  return (
    <label className="mt-3 flex items-center justify-center gap-2 text-sm">
      Theme
      <select
        className="rounded bg-surface px-1 py-0.5 text-muted"
        value={theme}
        onChange={changeTheme}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
};

export default ThemeSelector;
