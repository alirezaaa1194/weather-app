# Task: Refactor Footer Component to Follow MUI Best Practices

Hello!

This is a technical assessment project I developed as part of a job application. The project is built with React, Vite, TypeScript, Material UI (MUI), Axios, and TanStack Query.

After submitting the project to the company's Technical Manager, I received the following feedback:

> Unfortunately, MUI components have not been used.
> As much as possible, the use of CSS files and standard HTML elements should have been avoided.
> If you could send us the corrected version, we will coordinate on the next steps.

I would like to address this feedback and refactor the project to follow their expectations and MUI best practices.

## Current Task

For now, refactor ONLY the Footer component located at:

`src/shared/layouts/DashboardLayout/components/Footer/Footer.tsx`

Do not modify other components. I will provide the next components for refactoring separately.

## Requirements

1. Replace standard HTML elements with their appropriate MUI components wherever applicable.
   - Use `Box`, `Stack`, `Typography`, and other suitable MUI components.
   - Preserve semantic HTML where appropriate by using MUI's `component` prop.

2. Move component-specific CSS styling into MUI's `sx` prop or `styled()` API, wherever appropriate.

3. Remove the Footer's dedicated CSS file if all its styles can be properly migrated to MUI.

4. **Preserve the existing UI exactly.**
   - Maintain the current layout, spacing, dimensions, colors, gradients, typography, and responsive behavior.
   - Do not introduce visual changes or redesign the component.

5. Preserve all existing functionality and business logic, including:
   - Translations using `react-i18next`.
   - Date formatting using the existing `formatDateTime` utility.
   - The current language handling.
   - The existing logo and its path.

## Theme and Global Styles

The project already has MUI theme configurations located in:

`src/app/theme`

It also has global style files located in:

`src/app/styles`

Please inspect the existing theme configuration before making changes.

I specifically want to follow MUI's styling architecture as much as possible.

- Reuse existing theme colors, typography, spacing, and other design tokens.
- If necessary, migrate the color definitions in `src/app/styles/colors.css` into the appropriate MUI theme configuration.
- Avoid duplicating color definitions between CSS variables and the MUI theme.
- If the existing theme already supports light and dark modes, preserve both modes.
- Do not introduce unnecessary theme changes or break existing components.

## Code Quality

- Follow React, TypeScript, and MUI best practices.
- Keep the implementation clean, readable, and maintainable.
- Avoid unnecessary abstractions and overengineering.
- Do not change project dependencies or upgrade package versions.
- Do not modify unrelated files.
- Ensure the final implementation is compatible with the project's existing MUI version.

## Final Verification

After completing the refactor:

1. Run TypeScript checks and the available lint/build commands.
2. Fix any errors introduced by your changes.
3. List all modified, created, and deleted files.
4. Briefly explain what was changed and why.

**Important:** Do not start refactoring other components. Complete only the Footer component and its directly related styling/theme changes.