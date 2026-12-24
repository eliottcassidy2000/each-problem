# Archive 3640 — absolute clean-ruler obstruction and complete two-outsider descent for AP11

**Source:** [Opus S226](https://github.com/eliottcassidy2000/math/commit/b9c275694f568fb670f29a5b9f85aca5656086ad). Clean ruler q means at least one p in [1,q-1] with every ||v_i p/q||>=1/14, AND every p in that range has at most five danger speeds with distance strictly below 1/14. Nonunits are included (as in source). The source checks {1..12,m}, m23..60 and {1..11,a,b}, flags {1..11,13,24} as not finding a clean ruler through 400. The following is an absolute answer, and an independent strict/weak safety proof for the entire double-outsider family.

## 1. Any six fixed small speeds impose an ABSOLUTE clean-ruler ceiling

If a 13-set contains 1..6 then q>84 is impossible: at p=1 all six are strictly below 1/14. More generally q>14 times the sixth-smallest positive speed is impossible. Thus the flagged pair {1..11,13,24} cannot be repaired by trying larger q. Exact scan q=2..84 finds no clean ruler, as does {1..13}. Both nevertheless have weak safety at t=1/14; section3 proves these are exactly the two tight families (within the AP11+two-outsider architecture).

## 2. Complete all-height no-clean classification for {1..12,m}, m>=13

Evaluate the base core for each q2..84 with integer distance d(r,q)=min(r mod q,q-r mod q). Define b_q(p)=#i=1..12 with 14d(ip,q)<q. Reject q when min b>0 or max b>5; adding a runner cannot improve either. Exactly 12 possible q survive; to extend the core by m, replace b_q(p) by b_q(p)+1[14d(mp,q)<q]. The following lists are the BAD residues (no clean at that q), completely describing the finite congruence grammar:

13: 0
27: 0,13,14
39: 0,13,26
41: 0,13,28
53: 0,13,14,26,27,39,40
55: 0,13,42
65: 0,13,26,39,52
67: 0,13,26,41,54
69: 0,13,56
79: 0,1,2,3,4,5,6,8,10,13,14,26,27,39,40,52,53,65,66,69,71,73,74,75,76,77,78
81: 0,1,2,3,4,5,6,8,10,13,68,71,73,75,76,77,78,79,80
83: 0,1,2,3,4,5,6,8,10,13,70,73,75,77,78,79,80,81,82.

**Exact result:** no clean ruler iff all twelve bad congruences hold. They yield **484,785 residues** in period M=1,271,623,687,892,415, density 1197/3139811575043. Smallest nontrivial m>13 is **314,168,855**; m=13 is the tight consecutive core. Its twelve residues in the displayed order are 0,14,26,0,13,0,0,26,56,75,68,77. Thus infinitely many *primitive*, arbitrarily large residual speed sets containing 1..12 have no clean ruler. Not just a finite failure of the search bound. For m>=84 an even simpler obstruction to the pair-sum method occurs: every m+core sum exceeds84, and among fixed-core pair sums (range 3..23) only q13 can be clean. Hence a pair-sum clean ruler exists iff 13 does not divide m. Example 91 has no pair-sum clean ruler though ordinary clean rulers may still exist.

Exact CRT replay without testing all M residues: initialize R={0}, M0=1; for each displayed q let h=gcd(M0,q), n=q/h. For r in R and s in bad_q with h|(s-r), append r+M0 [((s-r)/h)*(M0/h)^(-1) mod n] (use 0 for n=1). Update M0=lcm(M0,q). Counts after the twelve steps are 1,3,3,9,63,189,189,945,945,25515,25515,484785. Sort the final list: first residues 0,13,314168855,1156215060,3636289098. This exactly certifies the first nonconsecutive obstruction. Already m=M is a simple infinite progression witness. The count uses nonzero and nonunit numerators as required, not a unit-only sieve.

## 3. Direct theorem: ALL AP11+two outsiders are lonely, exactly TWO tight

Let E={1,...,11,a,b}, integers 12<=a<b. Define strict safety by ||i t||>1/14 for each speed. Then all such E have weak safety, and all but (a,b)=(12,13),(13,24) have strict safety. Proof requires no clean-ruler premise.

For a>=27 the open interval I=(1/14,13/154) of length 1/77 is strictly safe for the base1..11. For any speed v the danger set there has measure <=|I|/7+6/(49v), because the periodic zero-mean interval indicator of length1/7 has a primitive of oscillation6/49. Therefore the union of the two danger sets is strictly smaller than I whenever 1/a+1/b<5/66. This holds for a>=27. Including equality endpoints has measure zero; a strict safe point exists. This is genuine uniform height control rather than finite testing high speeds.

For a=12..26 we use a single explicitly strictly safe interval J_a for base+a from this table. Once b*|J_a|>1/7, the interval cannot be contained in the closed danger arcs of b, each connected component of which has length1/(7b). Hence strict safety for every b>floor(1/(7|J_a|)).

|a|open J_a|length|last b requiring finite check|
|---|---|---|---|
|12|(1/14,13/168)|1/168|24|
|13|(29/70,41/98)|1/245|35|
|14|(15/196,13/154)|17/2156|18|
|15..22|(1/14,13/154)|1/77|11|
|23|(1/14,27/322)|2/161|11|
|24|(1/14,9/112)|1/112|16|
|25|(1/14,27/350)|1/175|25|
|26|(29/364,13/154)|19/4004|30|

These intervals can be checked directly by multiplying boundaries with each speed and checking interior fractional parts. Exactly 42 remaining ordered pairs (a,b) with a<b<=last: sweep rational thresholds t=(14j+1)/(14v) and (14j+13)/(14v) in [0,1/2], checking midpoint of each cell for strict safety. Every pair clears except precisely (12,13),(13,24); both clear weakly at t=1/14. Since strict safety is an open condition, absence on every cell rigorously excludes it, and t-reflection covers the other half circle. Thus both exceptional pairs have exact loneliness maximum 1/14. In particular the old flagged residual is an actual tight family, and is not a clean-ruler problem merely needing a larger q.

This theorem includes all {1..12,m}, and proves the failure of clean rulers above is a failure of a sufficient proof method, NOT a counterexample to LRC. The unlimited general 13-speed case remains open; no Lean assertion.

## Three fresh archive bridges

- [Mixed residue-tree Cauchy determinant budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-mixed-residue-tree-determinant-budget.md): keep cross collisions before computing shared precision budgets. Our bad-ruler grammar similarly composes by actual compatible remainder, not independent counts.
- [Single AP-hole to exact Jacobsthal window](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s51-single-ap-hole-to-jacobsthal-window.md): a literal interval can certify all heights; the second outsider imposes a union-length tax rather than a new unrestricted height search.
- [49 Gilbreath exact-step wheel versus square-sum radix](https://github.com/eliottcassidy2000/numerology/blob/main/49/exact-step-wheel-cap-and-ninja-pair-archive.md): our sector-boundary constant 6/49 is an unrelated exact interval cost, but wheel support versus actual integer witness is the same methodological distinction.
- Klein [S44 minimal shared prime-power CRT separator](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323) gives the matching multi-owner principle: the twelve bad remainder constraints must be merged on the common inventory. This certificate uses the explicit physical bad sets and their exact CRT intersection. Erdős's multi-clock cover results similarly show a failed sufficient denominator rule need not imply failure of loneliness.

Next: enlarge the small-core AP architecture while separating existence of a safe time from unnecessarily strong clean-ruler demand.