/** Hard repository boundary for shared GitHub connector installations. */
export function isFactoryRepository(
  repository: { owner?: unknown; name?: unknown },
  target: string
): boolean {
  const actual =
    `${String(repository.owner ?? "")}/${String(repository.name ?? "")}`.toLowerCase();
  return actual === target.trim().toLowerCase();
}
