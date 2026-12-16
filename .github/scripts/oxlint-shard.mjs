import { execFileSync, spawnSync } from "node:child_process"
import path from "node:path"

const [directory, shardArg, totalArg] = process.argv.slice(2)
const shard = Number(shardArg)
const total = Number(totalArg)

if (
  !directory ||
  !Number.isInteger(shard) ||
  !Number.isInteger(total) ||
  total < 1 ||
  shard < 0 ||
  shard >= total
)
  throw new Error("usage: oxlint-shard.mjs <directory> <shard> <total>")

const files = execFileSync("git", ["ls-files", "-z", "--", directory], {
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean)
  .filter((file) => /\.(?:[cm]?[jt]sx?)$/.test(file))
  .sort()
  .map((file) => path.relative(directory, file))

const shardFiles = files.filter((_, index) => index % total === shard)

if (shardFiles.length === 0) {
  console.log(`oxlint shard ${shard}/${total}: no files`)
  process.exit(0)
}

console.log(
  `oxlint shard ${shard}/${total}: ${shardFiles.length}/${files.length} files`,
)

const result = spawnSync(
  "pnpm",
  ["exec", "oxlint", "--max-warnings=0", ...shardFiles],
  { cwd: directory, stdio: "inherit" },
)

process.exit(result.status ?? 1)
