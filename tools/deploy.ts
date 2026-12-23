// Publishes dist/ as a new commit on the gh-pages branch, without touching the current branch or its files.
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

const BRANCH = 'gh-pages'
const INDEX = path.resolve('node_modules/.tmp/deploy-index')

const git = (...args: Array<string>) =>
  execFileSync('git', args, { encoding: 'utf8', env: { ...process.env, GIT_INDEX_FILE: INDEX }, stdio: ['ignore', 'pipe', 'inherit'] }).trim()

if (!existsSync('dist/index.html')) throw new Error('dist is empty: run npm run build first')

rmSync(INDEX, { force: true })
// Line endings stay as built, and ignore rules do not apply to the built files
git('-c', 'core.autocrlf=false', '--work-tree=dist', 'add', '--all', '--force', '.')
const tree = git('write-tree')
rmSync(INDEX, { force: true })

const isPublished = git('ls-remote', '--heads', 'origin', BRANCH) !== ''
if (isPublished) git('fetch', '--quiet', 'origin', BRANCH)
const parent = isPublished ? git('rev-parse', 'FETCH_HEAD') : null

if (parent && git('rev-parse', `${parent}^{tree}`) === tree) {
  console.info('Nothing has changed since the last deployment')
} else {
  const commit = git('commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `deploy: ${git('rev-parse', '--short', 'HEAD')}`)
  git('push', 'origin', `${commit}:refs/heads/${BRANCH}`)
  console.info(`Published ${commit.slice(0, 7)} to ${BRANCH}`)
}
