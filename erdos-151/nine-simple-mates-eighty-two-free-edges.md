# Nine simple mates exclude the degree-nine no-touch obstruction through 89 edges

Suppose G has order at least 40, maximum degree nine, and at most 89 free edges (edges in no triangle), none meeting a degree-nine vertex. **If one degree-nine center has nine simple mates, G has a safe ten-set** (one containing no ambient maximal clique of size at least two). A simple mate is an exterior vertex whose only contact with the neighborhood is a free edge. In the absence of a safe set their parents are necessarily distinct. This eliminates an entire family of possible counterexamples beyond the [unconditional-in-the-no-touch-class cap of 78](https://github.com/eliottcassidy2000/math/blob/961a2fca5d161a490af28da454bd0bad2bf3e15b/research/erdos151_no_touch_seventy_eight_weighted_cycle_blockers_20261214.md); it does not raise the unconditional cap.

With nine simple parents, every double-free support forces a free edge between the associated mates, so the support graph H itself is triangle-free. A free edge between two representative outsiders can occur in **at most one** four-cycle exchange: their two disjoint supports must be opposite edges, and if both ways to complete them were possible their four endpoints would induce K4 in H. (The generic allowance of two ignores triangle-freeness.) For a representative–mate blocker on support ab and simple parent r, triangle-freeness prevents r from seeing both a and b. If it sees neither, there is no affected cycle. If it sees one, each cycle uses a distinct fourth vertex from its at most four other neighbors. Every cycle has exactly four simple mates, so this blocker costs at most 4/4. Thus every uncharged exterior edge costs at most one unit rather than two. This is a price on blockers, not an assumption of independence of overlapping cycles.

The earlier exact contact ledger is unchanged. The only edits to its JavaScript are:
1. Replace the row inclusion cutoff 78 by 89.
2. Initialize `wt` to `w===9?1:2` instead of `2`.
3. Replace the final three lines, starting at the ledger-shape assertion, by:
```js
const full=rows.filter(o=>o.w===9);
if(full.length!==24||full.some(o=>o.A!==9||bound(o,89)!==null))
  throw Error("nine-mate ledger");
```
This has been replayed. The new blocker bound is integral. The existing ordinary-outsider cover-point swap remains valid for the earliest nine-mate row, and Mantel excludes more than 20 supports as before.

The reuse principle: keep the two possible completions of a pair of disjoint supports separate. Their joint existence is a stronger subgraph than either completion alone. Banning the joint pattern lowers every blocker bill, without weakening the original supply estimate.
