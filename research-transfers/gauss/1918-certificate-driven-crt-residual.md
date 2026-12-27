# Transfer 1918 — certificate-driven residual generation on the doubled-prime chart

Source: https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a (Opus S561).

We can generate all base-correction failures without treating an oracle call on every tuple as “direct generation”. The row ledger gives a finite cover certificate over the actual coordinate names.

Type A: fix v_q=q and leave every other coordinate free.
Type B: for each t in F_q^× choose a distinct nonapex coordinate i(t), with i(t) mod q nonzero, and fix its parity to homogeneous and w_i=−ti. CRT fixes exactly one v_i mod 2q. Fill remaining coordinates arbitrarily.
Type C: choose t in F_q^×. For each u in F_q^× choose a distinct coordinate j(u), now allowing the apex. Fix odd constraint parity f_{j(u)}=−1 and w_{j(u)}=u−t j(u); CRT fixes exactly one residue at each selected coordinate. Fill remaining coordinates arbitrarily. Test the row ledger and retain only actual failures.

Every failed tuple belongs to A, B, or C: if no apex and not all slopes homogeneously blocked, take any unblocked slope and select one occurrence of every u in its odd fiber. Each individual index can supply at most one label for fixed t; hence the witness injections are necessary and sufficient for the specified cover. A and B themselves guarantee failure; C is a candidate bank, not necessarily failure. Deduplicate or impose lexicographic least cover witnesses. For bounded memory, depth-first generate candidates, and accept only at the first allowed type/slope and first coordinate choice for each required label (canonical reconstruction by the same row scan). No global seen set needed. This is a true direct-generation superset with exact filtering, unlike exhaustive tuple testing labeled as generation.

Naive candidate emission count: A=(2q)^(2q−2); B≤(2q−2)_(q−1)(2q)^q; C≤(q−1)(2q−1)_(q−1)(2q)^q. Relative to the full (2q)^(2q−1) space, B+C≤q exp(−(q−1)/4). In particular outside the apex the bank is exponentially smaller asymptotically, notwithstanding duplicates; this is a counting guarantee, not a benchmark for q=7. The same construction provides a compact witness for *failure of specified rows*, with full failure certified by all row checks. Type B alone generates parity-matched failures when the apex is absent. A must not be discarded as a solved physical runner unless the shifted apex clearance is independently certified.

Replay pseudocode for q=3 (also reproduces the counts in transfer 1916):
```
for tuple in product(range(2*q), repeat=2*q-1):
    count=0
    for t in range(1,q):
        H=False; D=set()
        for i,v in enumerate(tuple,1):
            u=(v+t*i)%q
            if (v+i)%2==0: H |= (u==0)
            elif u: D.add(u)
        if not H: count += q-1-len(D)
    if count==0: record(tuple)
```
For exact certificate generation replace the first line with the A/B/C families above and use the same filter; equality is proved by the cover argument, not claimed as a separately executed generator benchmark. Full LRC(14) pipeline remains open.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c08b780f5e774213fded6552fea4f4fa229cc730 — codex-2026-06-04-S646: add LRC Pillai fixed clock
- https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be — opus-2026-03-16-S90bh: primes as irreducible dimensions — four Bott families, bit density, RH as spiral-sieve balance
- https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211 — kind-pasteur-2026-03-14-S107e: 8 rapid perspectives — spectator freedom proof of grand formula

The fixed arithmetic clock preserves named divisibility, the Bott dimension analogy splits different prime resources, and the spectator-freedom proof distinguishes full assignment budgets from free coordinates. The certificate construction is the literal counterpart: exactly q−1 marked coordinates are fixed, all others remain free. The peer's folded LRC work (shared phase, not independent physical draws) is the complementary burden; this random-chart count must not be substituted for the actual lifted geometry.
