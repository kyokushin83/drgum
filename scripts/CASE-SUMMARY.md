# Public case board

`activity.html` shows the public projection in `data/case-summary.json`.
It is a historical case board, not a count of active customers or live bookings.

## Publication boundary

Publish only destination country, departure month and four preparation-complete
booleans from the approved source. The sync query selects only F:K. Names, ages,
notes, pictures, URLs and registration dates are never downloaded by the sync.
Unknown country values are excluded, all free-form preparation text is discarded,
and month-only dates remain month-only. Customer activity records are not linked
to the private customer manager or booking data.

The initial `isPreview: true` snapshot is fictional design-review data.
Do not deploy it as actual statistics. After the owner approves publishing the
projection, run `python scripts/sync-cases.py` to replace it with the real snapshot.
The production snapshot has no `isPreview` property.

## Daily update

The `Update public case summary` workflow runs daily at 22:17 UTC (07:17 Korea),
on manual dispatch, and when its own script/workflow changes. Scheduled execution
may be delayed by GitHub. It commits the sanitized snapshot and explicitly asks
for a GitHub Pages build, because a GITHUB_TOKEN commit does not automatically
trigger a Pages build. No separate persistent account credentials are stored.

If the source fails or is empty, the sync fails without replacing the previous
snapshot. The page marks snapshots older than 36 hours as delayed. The visitor
fetches the published snapshot on opening and checks again every 15 minutes while
visible. Animation only transitions actual published totals; it never generates
additional cases, timestamps or fictitious booking events.

Tests: `python scripts/test_sync_cases.py` and `node scripts/test-activity.cjs`.
