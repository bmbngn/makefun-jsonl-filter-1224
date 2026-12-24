# JSONL object filter (Node 22)

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bmbngn/makefun-jsonl-filter-1224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bmbngn/makefun-jsonl-filter-1224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

Scans the input as raw bytes split only at LF, keeps lines that
`JSON.parse` (exact RFC 8259 grammar) accepts as a top-level object,
and copies those lines byte for byte — never re-serialized.
