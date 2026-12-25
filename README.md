# Development requirements

Use pnpm 10.10.0 for this workspace. The release workflow runs on Node.js 24.x.
The `components-docs` project requires Node.js `^20.0.0 || >=22.0.0`.
Vitest requires Node.js `^20.0.0 || ^22.0.0 || >=24.0.0`.

# How to add a dependency to a sub-project

pnpm add <package-name> --filter <sub-project-folder-name>
pnpm add react --filter react-utils

# How to auto release

First pull a new branch from main and make your code changes.
Then run the **npm run changeset** command, select the sub-projects that have been changed.
Then press enter to skip the major and minor selections and select the patch version.
After writing the update Summary, run the **npm run version** command.
Finally, just commit the PR to the main branch and wait for the bot to execute the release. 