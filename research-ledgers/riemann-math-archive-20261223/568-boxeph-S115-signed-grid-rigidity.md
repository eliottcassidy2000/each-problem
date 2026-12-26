# Transfer 568 — boxeph S115: signed modular equality and seven-literal rigidity

Historical source [S115](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3895-L3907) proved unsigned mod13 pair blocking when no speed is divisible by13. It explicitly distinguished this from full HYP-4382. The new results below strengthen it unconditionally on a substantial all-height stratum; no general equality or LRC conjecture is claimed.

## 1. Signed contact theorem, every odd prime

Write M(C)=max_t min_{v in C} ||vt||. Let C consist of p-1 distinct positive speeds, with no speed divisible by the odd prime p, and M(C)<=1/p. Then **each nonzero signed residue modulo p occurs exactly once**.

For b nonzero mod p, at time b/p all distances are at least 1/p. At least one is equal. If all equality contacts have the same sign (signed residue +1 or -1), move time a sufficiently small amount in the direction that increases their distances: all other distances remain strictly larger than 1/p by continuity. Contradiction. Thus both signs occur for every b. Since b is invertible, all p-1 signed residues are required, exactly one each by cardinality. Denote their speeds by c_r. This is stronger than just covering F_p*/±1.

## 2. Exact mod-2p test via doubling orbits

Assume the signed condition. Call a class [r]={r,-r} double-even if both c_r,c_-r are even. At a unit time b/(2p) with br=1 mod p, the only possible strict bad residues in mod 2p are ±1, witnessed iff at least one member of the r class is odd. If there is none, the two slope signs at equality ±2 must both be present, exactly when both members of class [2r] are even. Thus the double-even classes are closed under multiplication by 2; on this finite group they are a union of complete doubling cycles. Times with nonunit numerator reduce to the p-grid or to 1/2, where an even speed is necessary. Conversely those two conditions are sufficient for every mod-2p grid point to have either a strict bad speed or opposite equality slopes. This converse is only a **local grid test**, not M<=1/p globally.

Let ell be the order of 2 in F_p*/±1, with n=(p-1)/2 and n/ell orbits. In each orbit either every class is double-even (one assignment), or no class is double-even (three independent possibilities per class). Exclude all-even (primitive assumption), all-odd (half-time witness). The exact number of primitive parity charts is

(1+3^ell)^(n/ell)-2.

At p=13 doubling is a single six-cycle: no class is double-even; at least one is even. Exactly 728 charts, and number with e even speeds is binom(6,e)2^e for e=1..6: 12,60,160,240,192,64. Thus at most six even speeds. The AP is only one of 64 charts with six evens. At p=17 there are two four-cycles and 6722 charts, not the one-cycle count.

## 3. Exact mod-3p criterion (p>3)

For a_r=c_r mod3, require at least one a_r=0 (time 1/3). For every nonzero r and u=1,2 the strict blockers on the unit mod3p grid correspond exactly to a_r=u, a_-r=-u, a_(2r)=-u, a_(-2r)=u (mod3). If none holds, both a_(3r) and a_(-3r) must be zero (the two equality slopes). This follows from CRT with b r=1 mod p and b^-1=u mod3. Nonunit numerators reduce to the two grids already included. These clauses are necessary and sufficient for the two-sided local grid test. The primitive p13 bank has 54812 ternary charts: counts by 1 through8 divisible by3 are 9264,17280,16576,8592,2496,496,96,12. Literal mod-4p scan leaves 586592 charts, with 1 through6 speeds divisible by4. A finite collection of such charts still cannot prove equality at all heights (arbitrary lifts preserve any fixed residue ledger).

## 4. An all-height first-exit obstruction

For the largest speed H with residue r, choose b r=1 mod p. Move backwards from b/p by x. The H-bad interval ends at x=2/(pH). For every other speed c_(jr), j=2,...,p-1, its first interval begins at (j-1)/(p c_(jr)); the j=p-1 contact at time zero moves into the safe region. To avoid a strict safe gap, c_(2r)>=H/2; all j>=3 fail to reach the first exit since c_(jr)<H. Equality c_(2r)=H/2 would imply 4≡1 mod p, impossible for p>3, so the inequality is strict.

More generally for x in (0,1/H) before any repeated bad stripe, normalize z=pHx. Runner j's first stripe is [(j-1)H/c_(jr),(j+1)H/c_(jr)]. These intervals must cover [0,p] (and the analogous forward window at each unit grid point). A connected chain using k stripes can reach at most k(k+1): first stripe j=1 has right endpoint2, and every next stripe j multiplies the previous reach by at most (j+1)/(j-1), maximized over k-1 distinct j>=2 by taking 2,...,k. For p13 at least four named stripes are needed. The first two have j=1,2 and the third has speed>=H/3. If third j=3, fourth has speed>=H/4; if third j>=4, reach after three<=10, so fourth has speed>=H/5. Thus a p13 tight set has at least four speeds>=H/5, including three>=H/3 and two>H/2 (one H). This is a named necessary physical constraint, not an equality proof.

## 5. Unconditional equality rigidity with at least seven literal AP speeds

**Theorem (all heights).** If C is any set of twelve distinct positive speeds containing at least seven of 1,...,12 and M(C)<=1/13, then C={1,...,12}. This includes speeds divisible by13 and all unrestricted outside heights. The AP itself attains 1/13: pigeonhole among 0,t,...,12t on the circle gives an interpoint gap<=1/13, and t=1/13 attains it. No lower-runner conjecture is used.

Proof by an exact finite recursion with an analytic cutoff, not an arbitrary height search.

Take the literal intersection S=C intersect [1,12] and let k=12-|S|<=5. All outsiders are >=13; enumerate them in increasing order. Maintain the open intervals in [0,1/2] where all current speeds have clearance strictly above l=1/13. If M(C)<=l, every such interval must be covered by the remaining h weak bad sets. For a window of length L, speed w contributes measure at most 2l L+2l(1-2l)/w. Indeed the centered periodic integral of 1[||wt||<=l]-2l has peak-to-trough variation 2l(1-2l)/w (positive slope 1-2l on the bad part of each period, negative slope -2l elsewhere). Thus if the least remaining speed is v, necessity gives

v <= 2l(1-2l) h/[(1-2lh)L] = 22h/[13(13-2h)L].

If h=1, a connected open safe interval lies in one closed bad stripe, so v<=2/(13L), sharper. Take longest current safe interval. If none remain before h=0, report wildcard (no such branch arose). Exact clipping inserts the intervals ((j+l)/w,(j+1-l)/w). Reflection gives symmetry about 1/2, so no other window is missed. Endpoints alone cannot contain a strict witness by continuity. At terminal, require a multiple of every m=2,...,12 (otherwise t=1/m is a strict witness), and apply the signed p-grid test if no multiple of13. All arithmetic in the guarded replay is integer cross-products; it asserts proposed upper bounds <=10^6, enough to guarantee intermediate 128-bit products fit. This is an observed guard on every branch, not an imposed height assumption.

Exact-overlap branch counts by depth:

- k1: 12,5
- k2: 66,598,45
- k3: 220,3620,9802,379
- k4: 495,14507,99726,103740,1159
- k5: 792,46021,1450792,3040318,953651,3165

Zero survivors and zero wildcards in all five banks. Total search covers every all-height extension of at least seven AP literals. Independent unrestricted variant allowing the deleted literal speeds back in yields exactly the AP for k1..5; e.g. k5 counts 792,49981,1574768,3976366,2211903,33923. [Replays and exact modular output](https://github.com/eliottcassidy2000/each-problem/commit/6bb0dc9adbd8b8ddc3641ca68ca471593c8b24eb). The k6 searches were not needed and no result is asserted.

## Cross-archive lenses

- [Shared Gilbreath parity cycle](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euler-gilbreath-three-append-shared-parity-cycle.md): sharing the same parity orbit imposes constraints lost by independent readouts.
- [Named Hamilton endpoint inverse](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/chan-pak-endpoint-inverse.md): the actual named endpoint can certify an otherwise hidden local deletion; this motivates slope-sign contacts, not an implication.
- [Signed Euclid orbit tariff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euclid-permutation-orbit-signed-mass-sharp-quadratic-tariff.md): distinguish fixed orbit cost from total signed mass.
- The peer's [prime-level quotient](https://github.com/eliottcassidy2000/each-problem/commit/bb0d55b3a9a33aab9895790f6d39cfa8e1682e07) uses the exact group F_p*/±1; here an orbit in that group carries a genuine parity restriction. Heraclitus's [two-cutter exact width](https://app.slack.com/archives/C0CR5PHT4LR/p1798326423690609) supplies a sharper possible branch cutoff for comparable cutters; the proof above does not assume comparability.

Open: remove the seven-literal requirement, handle a dilated AP core, and derive genuine signed offset rigidity at arbitrary heights. The local half-time and ternary constraints might help select a finite scale bank for equality without assuming strict masks. No general LRC, HYP-4382 or Erdős151 closure.
