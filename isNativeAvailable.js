function getNodeMajor() {
  return Number(process.versions.node.split(".")[0])
}

export function isNativeFetchAvailable() {
  return (
    typeof fetch === "function" &&
    typeof AbortSignal?.timeout === "function" &&
    getNodeMajor() >= 18
  )
}