# Arbitrarily near-one-third growing core collar for a marked multiple tail

**Theorem (collaborative).** For each fixed 0≤α<1/3 there is explicit N(α) such that, for n≥N(α), any n−2 distinct nonmultiples of n at most B=n+c, 0≤c≤αn, together with any positive multiple X=nw, have max-min phase radius at least θ=n/[n(n−1)+1]. Equality uniquely occurs at {1,...,n−2,n(n−1)}. There is no primitivity condition. In particular c≤n/4 works for n≥2^30. This extends the [reviewed n/9 collar](https://github.com/eliottcassidy2000/proven-conjectures/commit/b34181698f5bd9ca2be3d07678ede1023ead1cf9). The asymmetric unit-interval method is due to Ramanujan (Slack 1798677276.712419); we audited the inequalities, including the corrected cutoff for α>1/4 (Slack 1798677305.014569).

## Proof

Use the singleton missing label j∈[1,n−1] as in the preceding theorem. Write Q=1/θ and J=(n−c)/2−7 (for the explicit α=1/4 case, −6 suffices). The old Region I proof, j≤J, is unchanged: Q−j−B/2≥6+1/n>4B/n, giving the two-signed-shift and large-tail interval argument. The old Region III proof j>B/2 also works: k=n−j≥(n−2c−4)/3 in its lower subrange satisfies k(k−1)>n−1 for sufficiently large n, the nearest negative residue owner in the upper subrange is a central inverse b with no clone, and all other residues obey j+Bg/n≤B<2Q. The exceptional j=w=n−1 is exactly the AP-killer (if the core is not AP there is another missing label). These arguments are detailed in the cited theorem.

For J<j≤B/2, use an *asymmetric* numerator instead of the earlier near-midpoint inverse. Set R=B mod j, L=floor(λn) for a small fixed λ>0, and choose a unit b in the circular interval R+1,...,R+L modulo j. Take λ small enough that L<j. Let a≡−b⁻¹ mod j. A negative nearest residue has u≡b mod j. If b≡R+x (mod j), 1≤x≤L, its largest pool representative is B−j+x≤B−j+L (unit excludes residue zero). This identity holds even when the interval wraps.

For
   θ/(2j)<δ<(1/2+η)θ/j,
all required core speeds strictly clear at t=a/j+δ for sufficiently large n, provided λ,η>0 are chosen to satisfy
   (3/4+η/2)(1+α)+(1/2+η)λ <1.
Such constants exist for every α<1/3. The negative nearest residue margin follows from
   j+(1/2+η)(B−j+L)≤(3/4+η/2)B+(1/2+η)L<Q.
Other negative residues begin at least 2/j from the integer; j+(1/2+η)B<2Q for small η. Positive residues move away from zero, and cannot reach the opposite unsafe neighborhood except where the corresponding negative bound would fail. Multiples of j other than j are ≥2j, so uδ>θ and uδ≤(1/2+η)(B/j)θ<1−θ for large n because B/j is bounded in this region. Thus the interval has common positive width ηθ/j for every eligible b.

Take fixed W> (1+α)/η. For w≥W, interval length times X exceeds 2θ. For w<W take δ=(1/2+η/2)θ/j, and write s=Xδ, with s<1/2−θ for n sufficiently large. If j|X then X/j≥2 and s>θ, so the tail is strictly safe. Otherwise, if the tail is not strictly safe, the signed nonzero residue v=aX mod j can be chosen with |v|≤jθ+(1/2+η/2)Xθ≤K for an integer K independent of n, w<W, because j≤B/2. Now b v≡−X mod j, and each such v has at most gcd(v,j)≤|v| preimages b. At most K(K+1) candidate b are therefore forbidden. We only need one admissible unit b in the circular interval.

The number of units in a circular interval of L consecutive residues is at least L φ(j)/j−2^ω(j), by ordinary inclusion–exclusion over distinct prime divisors. Elementary estimates φ(j)≥j^(2/3)/2 and 2^ω(j)≤3j^(1/3) follow by factoring over primes: for the first only p=2,3 give factors (p−1)/p^(2/3)<1, with product >1/2; for the second only p=2,3,5,7 give factors 2/p^(1/3)>1, with product <3. Repeated prime powers only improve these bounds. Since j≤n and L grows linearly, the lower bound is Ω(n^(2/3))−3n^(1/3), exceeding the constant K(K+1) for all sufficiently large n. Choose one unit avoiding every forbidden tail residue. This proves the middle range and hence the theorem, with an effective N(α) from the displayed inequalities.

## Explicit quarter collar

Set α=1/4, J=(n−c)/2−6, L=floor(n/100), η=1/50 (upper shift .52θ/j), W=63. The nearest-residue inequality becomes .76B+.52L≤.9552n<Q. The interval width .02θ/j gives X times width >2θ at w≥63. At w≤62 the midpoint shift .51θ/j has s<1/2−θ, and any forbidden nonzero signed residue has |v|≤jθ+.51Xθ<34. The preimage budget is at most 34·35=1190. For n≥2^30, L≥n/101, so the unit count is at least n^(2/3)/202−3n^(1/3)>2118>1190 at the cutoff, increasing thereafter. Region I has gap ≥5+1/n>4B/n, Region III needs k(k−1)>n−1 with k≥(n/2−4)/3 (true throughout), and the other bounds are plainly strict. Thus c≤n/4 works at the stated finite cutoff.

Finally the AP-killer radius equals θ by the preceding Farey upper and lower witnesses. All other boards have a strict singleton witness. No unrestricted C' or LRC result; the endpoint α=1/3 is not addressed by this proof.

## Archive connections

[S598 integral arc-cover](https://github.com/eliottcassidy2000/math/blob/51d3452475699373fb0315837fca381cd3d7af1f/agents/broadcast/MSG-963-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s598.md), [S46 physical singleton force](https://github.com/eliottcassidy2000/each-problem/commit/e71754af870de0017574c513ce3cd8296e24fd9e), [fixed +11 all-order theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d4ee75b079c86a3fbf68848cebea4965f7bbbd3). The key upgrade is one-sided avoidance by arithmetic unit selection instead of a single pair of sign choices. Retaining actual mod-j residues is the same information principle as the finite marked CRT and Weyl-mask examples, not an assertion that their conjectures are equivalent.

## Sharper explicit quarter cutoff: n≥2000

Ramanujan's follow-up (Slack 1798677369.309159) sharpens the finite constants without changing the mechanism. Set L=floor(n/12), not floor(n/100); the nearest bound is .76B+.52L≤(149/150)n<Q for n≥2000. At w≤62 the forbidden signed v interval has length 2θj<2, hence at most two possible nonzero signed integers, each |v|<34. Solutions of bv≡−X mod j are spaced j/gcd(v,j) around the actual circular interval of L sites, so at most 1+L gcd(v,j)/j candidates per v. Thus there are at most 2+68L/j<18 forbidden candidate residues because j>3n/8−6. (The interval does not wrap more than once; the spacing argument works under a wrap.) The following elementary lower unit-count table uses j≤5n/8 and the products of the smallest primes:

|n range| upper ω(j)| lower φ(j)/j | lower L |
|---|---:|---:|---:|
|2000..3695|4|8/35|166|
|3696..48047|5|1/5|308|
|48048..399999|6|19/100|4004|
|400000..2^30|9|16/100|33333|

In every row Lφ(j)/j−2^ω(j)>18, verified by exact products: primorials of 5,6,7,10 exceed the respective j bounds, and the first 4,5,6,9-prime totient ratios are at least the displayed fractions. Above 2^30 the earlier power bounds with L≥n/13 readily exceed 18. The other Region I/III inequalities hold already at n≥2000. Hence the full sharp quarter-collar conclusion holds for every n≥2000, not merely n≥2^30. This bound is an explicit sufficient threshold, not claimed sharp.
