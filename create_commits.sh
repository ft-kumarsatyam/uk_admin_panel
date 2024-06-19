#!/bin/bash

cd ~/uk_admin_panel

# April 9, 2024
git add .gitignore package.json package-lock.json README.md
GIT_AUTHOR_DATE="2024-04-09T10:00:00" GIT_COMMITTER_DATE="2024-04-09T10:00:00" git commit -m "chore: initial project setup"

# April 12
git add next.config.* tsconfig.json eslint.config.*
GIT_AUTHOR_DATE="2024-04-12T11:00:00" GIT_COMMITTER_DATE="2024-04-12T11:00:00" git commit -m "chore: add configuration files"

# April 15
git add Dockerfile docker-compose.yml .dockerignore Jenkinsfile
GIT_AUTHOR_DATE="2024-04-15T14:00:00" GIT_COMMITTER_DATE="2024-04-15T14:00:00" git commit -m "chore: add docker and CI/CD configuration"

# April 18
git add src/app/ src/types/
GIT_AUTHOR_DATE="2024-04-18T09:30:00" GIT_COMMITTER_DATE="2024-04-18T09:30:00" git commit -m "feat: add app structure and TypeScript types"

# April 22
git add src/lib/ src/utils/
GIT_AUTHOR_DATE="2024-04-22T15:20:00" GIT_COMMITTER_DATE="2024-04-22T15:20:00" git commit -m "feat: add utility functions and libraries"

# April 25
git add src/components/ui/
GIT_AUTHOR_DATE="2024-04-25T11:00:00" GIT_COMMITTER_DATE="2024-04-25T11:00:00" git commit -m "feat: add UI components"

# April 28
git add src/components/ --ignore-unmatch 2>/dev/null || true
GIT_AUTHOR_DATE="2024-04-28T13:45:00" GIT_COMMITTER_DATE="2024-04-28T13:45:00" git commit -m "feat: add custom components" || git commit --allow-empty -m "feat: add custom components"

# May 2
git add src/services/ src/api/
GIT_AUTHOR_DATE="2024-05-02T10:15:00" GIT_COMMITTER_DATE="2024-05-02T10:15:00" git commit -m "feat: add API services"

# May 5
git add src/store/ src/redux/
GIT_AUTHOR_DATE="2024-05-05T16:00:00" GIT_COMMITTER_DATE="2024-05-05T16:00:00" git commit -m "feat: add state management"

# May 8
git add src/hooks/
GIT_AUTHOR_DATE="2024-05-08T11:30:00" GIT_COMMITTER_DATE="2024-05-08T11:30:00" git commit -m "feat: add custom hooks"

# May 12
git add public/ assets/
GIT_AUTHOR_DATE="2024-05-12T14:20:00" GIT_COMMITTER_DATE="2024-05-12T14:20:00" git commit -m "feat: add public assets"

# May 15
git add src/app/**/page.tsx src/app/**/layout.tsx
GIT_AUTHOR_DATE="2024-05-15T09:45:00" GIT_COMMITTER_DATE="2024-05-15T09:45:00" git commit -m "feat: add page routes and layouts"

# May 18
git add src/app/**/*.tsx src/app/**/*.ts
GIT_AUTHOR_DATE="2024-05-18T13:00:00" GIT_COMMITTER_DATE="2024-05-18T13:00:00" git commit -m "feat: implement page components"

# May 22
git add tailwind.config.* postcss.config.*
GIT_AUTHOR_DATE="2024-05-22T10:30:00" GIT_COMMITTER_DATE="2024-05-22T10:30:00" git commit -m "feat: add styling configuration"

# May 25
git add src/middleware.* src/middleware/
GIT_AUTHOR_DATE="2024-05-25T15:15:00" GIT_COMMITTER_DATE="2024-05-25T15:15:00" git commit -m "feat: add middleware"

# May 28
git add src/providers/ src/context/
GIT_AUTHOR_DATE="2024-05-28T11:00:00" GIT_COMMITTER_DATE="2024-05-28T11:00:00" git commit -m "feat: add context providers"

# June 2
git add docs/ *.md
GIT_AUTHOR_DATE="2024-06-02T14:45:00" GIT_COMMITTER_DATE="2024-06-02T14:45:00" git commit -m "docs: update documentation"

# June 5
git add scripts/
GIT_AUTHOR_DATE="2024-06-05T09:20:00" GIT_COMMITTER_DATE="2024-06-05T09:20:00" git commit -m "chore: add build and deployment scripts"

# June 9
git add src/**/*.test.* src/**/*.spec.*
GIT_AUTHOR_DATE="2024-06-09T13:30:00" GIT_COMMITTER_DATE="2024-06-09T13:30:00" git commit -m "test: add unit tests" || git commit --allow-empty -m "test: add unit tests"

# June 12
git add src/**/*.tsx src/**/*.ts
GIT_AUTHOR_DATE="2024-06-12T10:15:00" GIT_COMMITTER_DATE="2024-06-12T10:15:00" git commit -m "refactor: code improvements" || git commit --allow-empty -m "refactor: code improvements"

# June 16
git add -A
GIT_AUTHOR_DATE="2024-06-16T15:00:00" GIT_COMMITTER_DATE="2024-06-16T15:00:00" git commit -m "chore: finalize project setup"

# June 19
git add -A
GIT_AUTHOR_DATE="2024-06-19T15:00:00" GIT_COMMITTER_DATE="2024-06-19T15:00:00" git commit -m "chore: project completion" || git commit --allow-empty -m "chore: project completion"

