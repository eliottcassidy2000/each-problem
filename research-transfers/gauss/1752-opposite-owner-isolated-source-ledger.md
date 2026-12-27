# Transfer 1752 — exact opposite-owner ledger for every isolated source hit

Source https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4 (S522/HYP-1995). Status: exact arithmetic characterization and bounded replay of wall-only source times, not forcing them.

The exact wrap interval entry E and exit L from transfer 1748 yield isolated source iff E=L. At a safe time t define entry owners v with {vt}=1/n and exit owners w with {wt}=1−1/n. Since all velocities positive, each entry owner is unsafe just before and each exit owner unsafe just after. Hence t is an isolated safe point iff both owner sets are nonempty. Any safe point with only one owner sign admits a positive interval on its other side (and if neither, it is interior). This explains why every first-hit race lands on a wall but only simultaneous opposite ownership is an isolated hit.

A named ordered pair (v,w) can be opposite owners exactly when n divides a+b, where g=gcd(v,w), a=v/g,b=w/g. If possible, it has exactly g collision times in a period:
  t=(nk+x)/(ng), k=0,...,g−1, x=a^(-1) mod n.
Indeed from vt≡1/n, wt≡−1/n, eliminating t gives (a+b)/n integral. Conversely a,b coprime and n|a+b imply gcd(a,n)=1, and the displayed points work. Uniqueness modulo1 of gt follows from gcd(a,b)=1. All reduced denominators are divisible by n and at most ng. These are prospective opposite-owner times; the other runners can veto them.

Thus the exact wall-only source ledger is a finite union of these arithmetic pair grids, retaining only times at which every runner is safe. Equivalently sum over passing ordered pair hits with weight 1/(e(t)f(t)), e(t) and f(t) the numbers of entry and exit owners: each isolated point contributes one. The unweighted sum overcounts in general. The bound #isolated ≤Σ_{ordered pairs n|(a+b)}g follows immediately. If no such pair exists, any source hit established by another method forces an open corridor. This is a condition for strict looseness, not itself a guarantee of a source hit.

Exact bounded replay over all increasing speed sets of sizes2..5 in [1,12], same 1,573 systems as transfer1748. Enumerate each ordered pair grid, reduce rationals, deduplicate and test every speed. Total incidence count 3,780, distinct prospective times summed over systems 3,146; 1,474 pass, exactly the isolated-race count from independent wrap sweep. Passing incidence weight 1,912; 382 passing times have multiple named owner pairs and maximum multiplicity 4. For V={1,3,5}, n4, t=1/4 and 3/4 each have multiplicity2. This makes explicit why ordinary counts of threshold contacts are not counts of isolated source times.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eb64387aa1909aa8202bced79bbaa075a1d3a4a1 — klein-2026-07-18-S326: close-out — additive measure-recursion built, removes the r-cap, still fails at small speeds; large-speed requirement is the method's natural limit; component-length distribution named as the missing input
- https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d — oracle-2026-05-30-S13: Combined H_in_forbidden_set theorem + even-H corollaries
- https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791 — kind-pasteur-2026-03-23-S20de: EXACT explorer replication n=3..7 — PB sequence [2,1,3,2,4], grid-sym fraction 2^{-(n-2)}, all PURE BLUE are transpose-self
