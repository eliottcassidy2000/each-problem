# Transfer 546 — S383: exact beat-sum antichain and global finite-height classification

Source [opus S383 / THM-1170](https://github.com/eliottcassidy2000/math/commit/3bf13641792aed0ea2c97bb08039ecbc792d0f73) observes an O(n²) critical denominator bank including sums, differences and peaks, and reports witness density on random boards. We sharpen the structural statement, preserve the distinction between active slopes and mere coincident denominators, and turn the full finite-height problem into an exact hitting-set census, with no assumption that a set is near a known founder.

**Completed classification:** every thirteen-element subset of {1,...,100} has strictly positive safe measure at 1/14 except dilates of A={1,...,13} or B={1,...,11,13,24}. Exactly 11 such dilates in this box; the only primitive tight sets are A,B. The global/unbounded problem is open. This finite-height statement is independent of the [six-neighborhood theorem](https://github.com/eliottcassidy2000/each-problem/commit/34e575fef3e7a68babbcefd608b77203650191e0) and [bounded spread seven-offset atlas](https://github.com/eliottcassidy2000/each-problem/commit/d986acbefe056f6c229a5f0c98a21d2e7af5d011). It covers all configurations of thirteen distinct positive speeds in the specified finite universe.

## 1. Only sum beats are needed; exact whole hill decomposition

Let f(t)=min_{v∈V}||vt|| for any finite nonempty set V of positive integers. Its zeros are the union of all speed grids. Between successive distinct zero sites x<y in [0,1], there is no zero of any individual wave. Each wave is the tent with endpoints at k_v/v and (k_v+1)/v, where k_v=floor(v t) for t strictly in this gap. Thus the lower envelope is

    f(t)=min(L(t),R(t)),
    L(t)=min_v(vt−k_v),  R(t)=min_v(k_v+1−vt).

L is strictly increasing and R is strictly decreasing; at x, L=0, and at y, R=0. There is precisely one local maximum in each gap. For level λ the exact safe interval is

    [ max_v((k_v+λ)/v), min_w((k_w+1−λ)/w) ],

if nonempty. Equivalently the peak height and actual time are

    h_gap = min_(a,b∈V) [ a(k_b+1)−b k_a ]/(a+b),
    t_peak = (k_a+k_b+1)/(a+b) for any minimizing ordered pair.

Proof: each lower bound must not exceed each upper bound, exactly λ≤the indicated fraction. At the minimum one lower and upper bound coincide, yielding the displayed peak. It lies inside the gap since the gap has positive clearance. This also handles a=b (a single triangular peak). At a true local maximum there is a positive and a negative active slope, so same-slope difference crossings do not furnish additional critical denominators. Only the at most n(n+1)/2 sum clocks matter, **91 not 169** at n=13. This does not say every point on a sum clock is an active peak.

The numerator is a positive integer multiple of gcd(a,b), so every h_gap≥1/((a+b)/gcd(a,b)) for some actual active pair. A tight level h_gap=1/14 needs a pair whose reduced sum is divisible by 14. At gcd d a peak denominator need not equal 14d; reduce the fraction literally. If the reduced sum of every pair is at most 13, the family has clearance ≥1/13. This is an explicit sufficient structural criterion, not a general classification.

The number of hills is exactly |union zeros in [0,1)| = Σ_{d dividing some v} φ(d), by reduced denominators. The number of strict safe components at threshold λ is the number of hills with height >λ. Equality-only peaks contribute zero mass, so witness-richness measured on a random family is not a uniform statement. The exact Fraction check independently verifies the peak formula against the pure sum-beat maximum on 100 random families, including actual active times and the gcd bound.

## 2. A universal Pareto blocker bank, exact all configurations

Fix a finite universe U=[1,H]. Define the closed blocker mask

    B(t) = {v ∈ U : 14||vt||≤1}.

A set V⊂U has no strict safe phase iff it intersects B(t) for every t. By the hill theorem it suffices to check the reduced rational phases p/q in (0,1/2], q≤2H. This includes all possible sum maxima of every V. No random phase sample or assumption about denominator abundance.

There is an exact independent continuum construction: sweep the threshold endpoints (14j±1)/(14v) of all v≤H, starting with every speed blocked at zero. At each simultaneous group of interior endpoints toggle the corresponding labeled bits; between events B is constant. At event times the closed mask contains neighboring open-cell masks; event-specific masks cannot be minimal. Thus the true inclusion-minimal blocker antichain equals the antichain of swept open-cell masks.

**The two antichains are identical, not just equivalent for 13-subsets.** For any minimal mask M occurring anywhere, take its complementary speed set W=U\M. It has a strict safe witness at that t. W is nonempty at a minimal mask (some speed is safe at its individual midpoint). Its maximum occurs at a sum beat q≤2H, where every speed of W is still strict safe. The beat mask at that point is contained in M. Minimality forces equality. Conversely each beat mask is a real phase mask and contains a continuum-minimal mask, which by the first argument is also in the beat bank. Removing duplicate masks and supersets is lossless for hitting sets of every size. Independent Python Fraction code checks equality of the full minimal lists at H=24,40,64,80,90,100; e.g. H=90 yields exactly 1206 identical minimal blocker masks from 4940 rational candidates versus 3902 open time cells.

## 3. Complete exact search and saturated matching slots

We now solve a **finite transversal problem**: enumerate all size-13 hitting sets of that antichain. Each mask represented by an exact 128-bit bitset, all arithmetic integral. At any node keep the masks not already hit, the chosen speeds and free speeds. Intersect each live mask with free. An empty mask kills the branch. Pick a shortest live mask P. Every completion must choose some element in P; branch on its least chosen free element, disallowing preceding elements in later siblings. This is a complete disjoint decoder, just as the heavy-window branching at transfer 544.

A disjoint family of r live masks requires at least r additional distinct speeds. Greedy disjoint packing gives a valid lower bound (need not be maximum). At r>k, where k remaining speeds may be picked, reject. At r=k, every completion chooses precisely one from each of those disjoint masks, so remove all free speeds outside their union. Recompute constraints. Stronger: if another live mask intersects just one such slot, the chosen element of that slot must be in the intersection; replace the slot by it. Iterate until stable, killing empty constraints. This is exact Hall-like saturation, not an LP assumption or approximate solver. Two greedy packings are tried (one ordered by global size, one seeded by the current shortest reduced mask), but neither is required to be optimal.

If no masks remain when k>0, record the wildcard and every possible completion; this safeguards against a hypothetical smaller covering set instead of assuming a smaller-runner theorem. Every completed run had zero wildcards. If k=1 use the exact common intersection of all live masks. All solutions then satisfy M≤1/14 by the beat theorem; each returned set is a literal dilation of A or B and has equality (t=1/(14d) for dilation d). Thus all other sets have M>1/14, not just ≥.

## 4. Exact replay

| H | Minimal masks | Exact full-search result |
|---|---:|---|
| 24 | 50 | 2 founders |
| 30 | 109 | 3 dilates |
| 40 | 226 | 4 dilates |
| 50 | 344 | 5 dilates |
| 64 | 601 | 6 dilates |
| 72 | 754 | 8 dilates |
| 80 | 952 | 9 dilates |
| 90 | 1206 | 9 dilates |
| 100 | 1475 | 11 dilates |

At H=100 a separate pack-only run independently agrees in 16,421,057 states (zero wildcard). The saturated-slot mode visits **16,229,889** exact states (4,344,239 packing rejects, 9,343,342 slot contradictions, 47,599,764 slot reductions, zero wildcard). All 11 returned sets are dA, d=1..7, or dB, d=1..4; no others. This accounts for all binom(100,13)=7,110,542,499,799,200 subsets via the finite exact hitting-set proof, not individual scans. At H=90 both base beat search and independently generated sweep bank return the same nine sets after 53,295,345 states; slot mode checks in 4,752,713. At H=80, base search and sweep agree after 11,665,068 states, saturated pack alone reduces this to 1,214,856, and slots to 1,180,298. Output and exact source accompany this note.

The base antichain search and independent endpoint sweep agree **including all masks and surviving sets**; the additional saturated-slot branch confirms the result with far fewer visited nodes. The optional largest-speed partition, not needed for the completed H=100 theorem, pins the largest speed b>90, forbids speeds above b, and uses k=12 free slots. Such branches are disjoint and cover precisely the new-height strip. No run above the stated completed height is credited.

A correction/continuation to transfer 545: the B low-first cap-30 double-window search has also finished on this attached computer. Both full cap-30 seven-replacement banks now certify only the known dilates (A: 2A and 2B; B: 2A); no primitive third family, zero wildcard. It is an all-height statement for the smallest extra speed ≤30 because the other six additions were bounded by the exact density-pivot recursion. The output is included separately. It does not extend the unrestricted seven-substitution classification.

## Three archive lenses

[Eigenvalue and spectral skeleton](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) reminds us that actual active pairs differ from a list of nominal frequencies; [the finite H-unlock table](https://github.com/eliottcassidy2000/math/commit/7265ce85662aa4a764da83f1d92fd964c872e193) separates transient finite-height holes from permanent exclusions (our finite-height result is likewise expressly scoped); [prime-gear beat clocks](https://github.com/eliottcassidy2000/math/commit/b013008e7ec95d73850fb2a1553035eb1317ea88) motivates the actual rational residue mask, but does not imply a single-clock global LRC proof. Consulted the abstract-structures shared-witness card, numerology's separate occurrences of 91, and translations' reversible register framing. Peer [missing-difference graph lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798316070686649) is another exact transversal/clique reduction; here the full universal mask antichain is the physical hitting-set object.

The global theorem remains open; finite-height enumeration cannot exclude primitive tight or counterexample families at arbitrary new heights without an additional structural height bound.
