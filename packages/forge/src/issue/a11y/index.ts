import { toKebabCase } from "@yamada-ui/utils"
import {
  octokit,
  retryOnRateLimit,
  retryOnRateLimitWithPaging,
} from "@yamada-ui/workspace/octokit"
import { Command } from "commander"
import { execFile } from "node:child_process"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { promisify } from "node:util"
import ora from "ora"
import c from "picocolors"
import stripAnsi from "strip-ansi"

const execFileAsync = promisify(execFile)

const OWNER_NAME = "yamada-ui"
const REPO_NAME = "yamada-ui"
const STORYBOOK_ENDPOINT = "https://yamada-ui.github.io/yamada-ui"

type Issue = Awaited<
  ReturnType<typeof octokit.issues.listForRepo>
>["data"][number]

interface Snapshot {
  added: number
  didUpdate: boolean
  failure: boolean
  filesAdded: number
  filesRemoved: number
  filesRemovedList: any[]
  filesUnmatched: number
  filesUpdated: number
  matched: number
  total: number
  unchecked: number
  uncheckedKeysByFile: any[]
  unmatched: number
  updated: number
}

interface FailureDetail {
  message: string
}

interface AssertionResult {
  ancestorTitles: string[]
  duration: number
  failureDetails: FailureDetail[]
  failureMessages: string[]
  fullName: string
  invocations: number
  location: null
  numPassingAsserts: number
  retryReasons: any[]
  status: string
  title: string
}

interface TestResult {
  assertionResults: AssertionResult[]
  endTime: number
  message: string
  name: string
  startTime: number
  status: string
  summary: string
}

interface Report {
  numFailedTests: number
  numFailedTestSuites: number
  numPassedTests: number
  numPassedTestSuites: number
  numPendingTests: number
  numPendingTestSuites: number
  numRuntimeErrorTestSuites: number
  numTodoTests: number
  numTotalTests: number
  numTotalTestSuites: number
  openHandles: any[]
  snapshot: Snapshot
  startTime: number
  success: boolean
  testResults: TestResult[]
  wasInterrupted: boolean
}

async function getIssues() {
  const issues = await retryOnRateLimitWithPaging(async (params) =>
    octokit.issues.listForRepo({
      labels: "test,a11y",
      owner: OWNER_NAME,
      repo: REPO_NAME,
      state: "open",
      ...params,
    }),
  )

  return issues
    .filter(({ pull_request }) => !pull_request)
    .reduce<{ [key: string]: Issue }>((prev, issue) => {
      const name = issue.body?.match(/^name: ([^\s]+)/m)?.[1]

      if (!name) return prev

      prev[name] = issue

      return prev
    }, {})
}

async function createReport() {
  await execFileAsync("pnpm", [
    "-C",
    path.resolve("..", "react"),
    "test:a11y",
  ]).catch((e) => e)
}

async function getReport() {
  const data = await readFile(
    path.resolve("..", "react", "report.json"),
    "utf-8",
  )

  try {
    return JSON.parse(data) as Report
  } catch (error) {
    throw new Error("Failed to parse report.json", { cause: error })
  }
}

async function getTitle(file: string) {
  const source = await readFile(file, "utf-8")

  return source.match(/^\s*title: "([^"]+)"/m)?.[1]
}

async function getFailures({ testResults }: Report) {
  const failures: { [key: string]: { [key: string]: string[] } } = {}

  for (const { name, assertionResults } of testResults) {
    const group = await getTitle(name)

    if (!group) continue

    for (const { failureMessages, title } of assertionResults) {
      if (!failureMessages.length) continue

      const failureMessage = stripAnsi(failureMessages[0]!)
      const timeout =
        failureMessage.startsWith("Error:") &&
        failureMessage.includes("Test timed out")

      if (timeout) continue
      if (!group.startsWith("Components") && !group.startsWith("Hooks"))
        continue

      let categoryName = group
      let storyName = title

      const categoryNames = group.split(" / ")

      if (categoryNames.length > 2) {
        categoryName = categoryNames.slice(0, -1).join(" / ")
        storyName = categoryNames.at(-1) + " / " + storyName
      }

      const details = failureMessage
        .split("Expected the HTML found at")
        .filter((detail) => detail.includes("Received:"))
        .map((detail) => detail.trim().replace(/^.*(?=Received:)/s, ""))

      if (!details.length) continue

      failures[categoryName] ??= {}
      failures[categoryName]![storyName] = details
    }
  }

  return failures
}

function createBody(
  categoryName: string,
  name: string,
  stories: { [key: string]: string[] },
) {
  const count = Object.values(stories).reduce(
    (prev, details) => prev + details.length,
    0,
  )

  return [
    `name: ${name}`,
    "",
    "### Description",
    `${count} accessibility ${count === 1 ? "violation was" : "violations were"} found in the \`${name}\`.`,
    "",
    "### Target stories",
    "",
    ...Object.entries(stories).flatMap(([storyName, details]) =>
      details.map((detail) => {
        const title = categoryName + " / " + storyName

        let transformedCategoryName = categoryName
        let transformedStoryName = storyName

        const storyNames = storyName.split(" / ")

        if (storyNames.length > 1) {
          transformedStoryName = storyNames.at(-1)!
          transformedCategoryName =
            transformedCategoryName +
            " / " +
            storyNames.slice(0, -1).join(" / ")
        }

        const link =
          STORYBOOK_ENDPOINT +
          `/?path=/story/${transformedCategoryName.replaceAll(" / ", "-").toLowerCase()}--${toKebabCase(transformedStoryName)}`

        return [`#### [${title}](${link})`, "", detail, ""].join("\n")
      }),
    ),
    "### Additional Information",
    "While it's ideal to cover all tests, if there are too many lines to work on, please create a PR within your capacity.",
    "Any deficiencies not covered by the PR will be automatically created as issues.",
  ].join("\n")
}

function main() {
  const program = new Command()
  const spinner = ora()

  program
    .option("--no-report", "do not create a report")
    .action(async ({ report: runReport = true }) => {
      const start = process.hrtime.bigint()

      spinner.start(`Getting issues`)

      const issues = await getIssues()

      spinner.succeed(`Got issues`)

      if (runReport) {
        spinner.start("Creating report")

        await createReport()

        spinner.succeed("Created report")
      }

      spinner.start("Getting report")

      const report = await getReport()
      const failures = await getFailures(report)

      spinner.succeed("Got report")

      spinner.start(`Creating issues`)

      await Promise.all(
        Object.entries(failures).map(async ([categoryName, stories]) => {
          const name = categoryName.split(" / ").at(-1)!

          const issue = issues[name]
          const body = createBody(categoryName, name, stories)

          if (issue) {
            if (issue.body === body) {
              return spinner.info(
                `Skipped issue ${issue.number} ${categoryName}`,
              )
            } else {
              await retryOnRateLimit(() =>
                octokit.issues.update({
                  body,
                  issue_number: issue.number,
                  owner: OWNER_NAME,
                  repo: REPO_NAME,
                }),
              )

              return spinner.info(
                `Updated issue ${issue.number} ${categoryName}`,
              )
            }
          } else {
            await retryOnRateLimit(() =>
              octokit.issues.create({
                type: "Task",
                body,
                labels: ["a11y", "test", "good first issue"],
                owner: OWNER_NAME,
                repo: REPO_NAME,
                title: `Enhance a11y for \`${name}\``,
              }),
            )

            return spinner.info(`Created issue ${categoryName}`)
          }
        }),
      )

      spinner.succeed(`Created issues`)

      const end = process.hrtime.bigint()
      const duration = (Number(end - start) / 1e9).toFixed(2)

      console.log("\n", c.green(`Done in ${duration}s`))
    })

  program.parse()
}

main()
