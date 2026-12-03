#!/usr/bin/env bash
# Roda todos os cenários de armazenamento e virada do dia. Uso: bash tests/run-tests.sh
# (usa `npx tsx`, baixado sob demanda; não altera package.json)
cd "$(dirname "$0")/.." || exit 1
fail=0
for s in firstuse sameday nextday idempotent multidays localdate backwards migratev1 corrupt invalid roundtrip quota blockedget nolocalstorage; do
  npx --yes tsx tests/storage.test.mts "$s" || fail=1
done
exit $fail
