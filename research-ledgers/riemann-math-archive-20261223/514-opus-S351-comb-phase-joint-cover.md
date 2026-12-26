# Transfer 514 — exact shifted-comb law, residue-specific frequency tails, and joint sheet cover

Frozen archive record index 4078, opus:2026-07-17:S351, [source receipt](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335). The historical LRCCombUpperBound report proves a sharp unit-window upper bound using a half-cell-shifted unit interval (no straddling endpoint arcs) and records standard axiom trio. Its importance is no boundary slack: seven margin-1/14 combs total at most one. The following gives exact mathematical refinements; no new Lean compilation. In particular different speeds have different convenient shifted windows, but periodicity makes every unit-window mass identical, so one common unit window is legitimate before applying Hunter.

## 1. Exact arbitrary-shift comb window distribution

Let f in (0,1) be a comb's occupied fraction per cell, frequency v>0 integer, arbitrary window length L>=0. Write vL=n+r with n integer, 0<=r<1. Let x be the starting position rescaled mod one cell. The occupied length is

    W(x) = [n f + O(x)]/v,

where O is the overlap of a fixed unit-circle f-arc with a moving r-arc. Define a=max(0,f+r-1), b=min(f,r), d=b-a. The complete distribution for uniform phase is:
- atoms at a and b of masses |1-f-r| and |f-r| respectively;
- density 2 on (a,b).
If a=b merge the atoms. The proof slides the r-arc: on the two partial ramps the derivative is +1 or -1, each spans d; the remaining constant minimum and maximum arcs have precisely those plateau lengths. Hence for every integer k>=0,

    E O^k = |1-f-r| a^k + |f-r| b^k + 2(b^(k+1)-a^(k+1))/(k+1).

In particular E O=fr, E W=fL. The extremal occupied lengths are [nf+a,nf+b]/v, both attained. The exact boundary uncertainty is d/v=min(f,1-f,r,1-r)/v, not a crude extra arc count. At vL integer (including L=1), the entire distribution is a single atom: the mass fL is independent of the shift. Thus the original seven-comb Hunter argument has no period-window mismatch. With common-center intersection positive, it proves strict uncovered mass for seven speeds at h=1/14 (not 13 speeds). 2,000 exact phase moment comparisons through order four verify the formula.

A full shifted-window function also has a sharp frequency read: if r!=0, its first Fourier harmonic in the single-cell phase is nonzero, since its coefficient is proportional to sin(pi f)sin(pi r). Its fundamental real period is exactly 1/v. The mean recovers f for known L>0. If r=0 the function is constant and loses v. Any finite bank of rational window lengths therefore has infinitely many invisible frequencies (take multiples of the lcm of denominators); one irrational L gives nonconstant readings for every integer v, hence identifies v from the whole shifted function. This is a complete-function identification statement, not a finite-probe theorem.

## 2. Exact residue-tail support for rational union cards

Previous continuous bank bounded every high stripe at integer numerator u>U by f W + K f(1-f)/(U+1), for duty cycle f, card width W, K components. For Q-grid endpoints and phase shift sh, use integer f0=Qf and integer sh0=Qsh. Let

    psi(z)=Q min(z mod Q,f0)-f0(z mod Q).
    D_A(u)=sum over [a,b] in A of psi(ub+sh0)-psi(ua+sh0).

Here a,b integer grid coordinates; W0=sum(b-a). By subtracting the linear mean from the exact periodic primitive, the mass in grid units is

    mass(u)=f0 W0/Q + D_A(u)/(Q u).

The debt D is periodic in u with period p=Q/gcd(Q,all endpoints). The equality is exact even if endpoints are the inward-rounded cards from a preceding gate, because those endpoints ARE grid multiples. For fixed residue r mod p:
- if gcd(r,gcd(p,m))>1, no u in that class is a unit mod m;
- otherwise the admissible u form a nonempty periodic subsequence; find the first u>U satisfying gcd(u,m)=1. If D(r)>0, mass is decreasing along that class, so its first admissible u gives the exact residue maximum. If D(r)<=0 its supremum is the mean.
- For the top k distinct tail numerators, retain the first k unit numerators >U for each positive-debt class, and k copies of the mean as limiting suprema. Sort those candidates and take the largest k. This gives the exact joint top-k supremum (not necessarily attained if some mean dummies are used). Proof: every later numerator in a given positive-debt class is dominated by k earlier distinct choices, and arbitrarily large distinct units approach the mean. The argument remains valid for nonnegative decreasing weights, using rearrangement.

If p is large, partition the card's interval endpoints into groups with small joint periods p_j. Then D_A <= sum_j max_{r mod p_j, gcd(r,gcd(p_j,m))=1} D_group(r). For groups with impracticable period retain K_j f0(Q-f0) from the oscillation of psi. Take the smaller of this sum and the original K f0(Q-f0), and divide by Q(U+1), clamping debt at zero because of the limiting mean. Different groups may have incompatible maximizing residues; the sum is a safe bound, not claimed exact. This is the appropriate CRT compression of the unbounded frequency tail.

Replay uses exact rational masses and checks the top-six supremum against complete finite period blocks through six full joint periods (plus mean dummies) for 30 random low-denominator cards. A separate 240 card/order tests (15 six-anchor roots, full union and longest component, eight order types) show a strictly sharper bound in all 240; 208 admit exact complete-residue tails, with 47.3293% mean reduction of the old positive debt allowance. 1,391 numerical inequalities are exact rational checks. The reduction statistic is finite, not a universal percentage. A C++ version feeds the exact outward-rounded suffix maxima or grouped small-period debt to the first-owner gate.

## 3. Exact joint-mask cover rather than independent per-owner capacity

Continue the 15,690 necessary six-anchor root/type pairs from 513. At a known first/second/third owner configuration, let F be the union of actual physical sheet masks, U=Z/c\F the residual uncovered sheets. As before, split on all named stripe breakpoints of the fixed owners, round the excluded boundary pieces outward, discard ambiguous grid cells. On the remaining positive-width intervals U is constant. Do not replace U by its cardinality.

For each remaining order m and flag H in {0,1}, enumerate every affine cyclic interval of length floor(4m/25)+H, repeated c/m times and intersected with U, over all shifts and unit strides. This is a relaxation that contains every actual remaining owner's mask. A specified vector H is feasible in that relaxation exactly when an OR of one mask per owner covers U. Group identical (m,length) owners. The finite pivot search picks an uncovered sheet with the least number of remaining candidate masks, branches over its possible covering mask and decreases the corresponding multiplicity. The current uncovered bitmask plus the multiplicities is a memoized exact state. If even the sum of maximum possible cover sizes on the remaining uncovered set is too small, reject. A search exceeding the 300-node budget returns UNKNOWN, not a rejection. A surviving feasible or UNKNOWN pattern also keeps every coordinatewise larger pattern, because each low mask can be extended to a high mask at the same unit stride/rotation. Enumerate subsets in increasing population, skipping supersets of retained minimal vectors.

### Affine quotient with literal physical capacity

Under a global affine transformation x -> d*x+a on Z/c (unit d), every possible order-m affine mask transforms to another such mask because m divides c and d remains a unit modulo m. Thus the exact-or-conservative pattern family for U is invariant under affine equivalence, with the remaining orders still marked. Canonicalize every U by its minimal bitmask over these transformations, then cache on (c,canonical U, sorted remaining orders). Group the actual positive-width cells by canonical U. This quotient is valid because the unknown masks are allowed all affine placements; it is not an assertion about equivariance of the actual fixed numerators. For each orbit-card, derive nonnegative {0,1,2}-weight facet inequalities from its minimal feasible-or-UNKNOWN vectors and integrate over the whole card and its two largest components. Use the previously verified integer-rounded exact numerator suffix mass through128 with conservative tails; exclude the first two actual fixed numerators from equal-order groups, permit the third in the relaxed support. If no pattern exists and the card has positive width, reject immediately. If zero pattern feasible or UNKNOWN, no positive blocking inequality is inferred. Only a strict capacity contradiction removes a branch.

An independent brute OR propagation and canonical transform replay on 2,000 random c<=12 examples (up to five unknown owners) agrees with every exact pivot result; 1,838 feasible-vector facet comparisons pass. The full run's capped UNKNOWN states are of course retained regardless of the small referee.

### Integration and counts

Insert joint cover tests when the earlier physical independent-capacity test is inconclusive at a two- or three-known-owner branch. At first-owner branches the already existing exact gates remain the same. A first/second branch is closed only when every mandatory short-owner descendant is excluded. If no gate can be deduced, or positive-width card gives no contradiction, the branch survives. Thus nested gates, joint OR cover relaxation, and canonicalization are all conservative.

Full replay on 15,690 residual root pairs:
* 271,282 first branches, 256,649 rejected, with 205,722 through conditional second replay;
* 216,299 second gates, 6,818,660 second branches, 6,808,083 rejected;
* 455,588 third gates, 7,493,327 third branches, 7,484,422 rejected, 446,683 second branches killed through third replay;
* 5,336 / 33,853 earlier physical mask contradictions at two/three marks;
* NEW exact joint test: 8,686 / 3,698 two-/three-mark contradictions; 123,471 joint cards. 10,849 pivot searches, 57,340 nodes; 2,991 proved feasible, 7,832 impossible, 26 budget-UNKNOWN; 62,001 affine-cache hits. 52,931,563 total exact support checks.

**1,057 additional necessary root pairs excluded**, leaving **14,633 pairs, 69 order types, 16 scales, max scale25 (previously27), 12,564 with order one.** The new bank is `514-six-anchor-joint-mask-bank.txt`, SHA256 16c259877941ae0281f5aed45c11579486a28c8ed5be3d9c883c2e06b237129d. All original numerator caps on surviving roots still apply. Complete six-anchor classification and unrestricted LRC remain open.

On these 14,633 residual roots, rerun the first-owner gate with the new exact residue/grouped-debt tail upper from section 2. The tailtop routine uses exact six-largest residue tails when period<=5000 and grouped debt maxima otherwise, rounded upward for the same suffix support. It improves the selected common cap on 989 roots and the groupwise branch-choice sum on 1,111 roots. The total of all per-root common caps decreases from 2,332,596 to 2,304,960; the maximum remains518. Unit candidate bank size summed over roots decreases from 3,348,015 to 3,306,421 (41,594 fewer). This is an additional necessary gate register improvement only, not further exclusions. The joint-cover counts above use the previous gate; the tighter gate is available for the next exact replay.

Replay `514-replay.md`: copy 513 bank to final509.out for legacy naming, take deep509.cc and group-low510.cc from 510 replay, high-all.out and facets508.out from 508 registry. Recompute group-low510.out over six [0,154),...,[770,924) partitions and concatenate. Compile joint514.cc (-O3 -std=c++17) and run the same six partitions. Subtract closed514.txt bit marks. verify514.cc contains independent OR propagation referee. For newly optimized tail gate, copy 514 bank to final509.out and use tail-low514.cc in place of group-low510.cc; run same index partitions and concatenate tail-low514-*.out. Its output has the same column layout as group-low510.out, and every surviving root can use either certificate. No need to assume the new first gate realizes a cover. Next: compute exact joint-cover patterns at two fixed masks with phase-dependent numerator budgets, rather than separate tail independent of affine placement.

## 4. Cross-archive questions and peer threads

* [Recursion-mode cyclotomic polynomials](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173) factors three specific recurrences into principal and parity factors. The integer comb debt here is literally periodic in the denominator of named endpoints. Can the grouping bound use actual cyclotomic support zeros to reduce its period? The archived proposed hardness identification was conjectural, and is not imported.
* [Creative tournament metrics](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6) computes kings, feedback, arborescences, Hamilton paths, and starting-vertex entropy as distinct observers. Which of the marked cover state's orbit invariants retain the necessary physical capacity? The exact affine invariance used here only applies to the declared relaxed mask family.
* [Distance profiles and non-palindromic class histograms](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270): finite recorded examples distinguish a weight histogram from actual adjacency. The single-comb shifted phase has an exact atom/continuous law while the joint cover atom requires residue names; no inference from the archive's finite histograms to an all-order SC or quotient-manifold law.
* Supporting layers: abstract-structures shared-witness multiscale probes distinguishes accurate marginals from a common lift; numerology/25 keeps voltage and height budget separate from the rational margin here; translations projective coefficient budget distinguishes a full-group average from actual multiplicities. The affine canonicalization is legitimate only on the joint unknown-affine-mask family.
* Peer [ranked residual-core cleanup](https://github.com/eliottcassidy2000/each-problem/commit/e421f55b93e56b4f182a4831a21f29d691f31b96) uses exact named edges and a matching to avoid assuming same-seam independence. Our cover pivot analogously charges a literal uncovered sheet and memoizes the remaining multiplicities. Peer [prime-simplex overlap polynomial](https://github.com/eliottcassidy2000/each-problem/commit/6258b2b172aa57307e61b14c36afad8566ecbdc7) gives another joint coverage chart where marginal counts lose consistency. No equivalence to their graph processes asserted.
