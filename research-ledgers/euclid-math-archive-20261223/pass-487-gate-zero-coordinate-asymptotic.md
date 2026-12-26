# Pass 487 (frozen index 4198): the unmarked gate spectrum has a zero-coordinate main term

Source: [Boxeph S138, HYP-8025 and exact source code](https://github.com/eliottcassidy2000/math/commit/b33b3d6f765ed7a1d9df12450da555b65b5edf6c). Read the source's min-conflicts experiments and gate-spectrum reflection. The tests use signed nonzero mod-191 residues and require a non-7-divisible slot for the odd lift. Their 3/15, 2/15, 2/2 counts are verified successes reported by the source, not a census or estimates for the *unmarked* Z described in its conjecture.

## Theorem (all integers Q, fixed k>=2, 0<theta<1/4)
Write I(k,Q,theta) for ordered tuples a in (Z/Q)^k such that every b has some coordinate with ||ba_i/Q|| <= theta. Then
```
#I(k,Q,theta)=Q^k-(Q-1)^k+O_{k,theta}(Q^{k-2})
             = k Q^{k-1}+O_{k,theta}(Q^{k-2}).
```
In particular for any fixed integer c>=2, #I(k,cQ,theta)/(c^k #I(k,Q,theta)) -> 1/c. This is uniform along Q=p*7^h as Q->infinity (h may vary). S138's unmarked first-rung collapse to zero is false; its higher ratios tend to 1/7, not merely bounded below.

Proof. Every tuple with a zero coordinate is improper. We show that the nonzero-coordinate exceptions belong to a finite union of rank-two congruence loci. For a tuple a, set L(a,Q)={m in Z^k : m·a=0 mod Q}. Suppose no finite bound B suffices to find two Q-linearly independent INTEGER vectors (independent over the rationals, not the residue ring) in L with sup norm <=B for every improper nonzero-coordinate tuple. Then take a sequence of such tuples for which every growing box has relation rank <=1. By the diagonal subsequence principle, membership of each fixed m stabilizes. The limiting subgroup L of Z^k has rank <=1, and excludes every coordinate vector e_i, since each input coordinate is nonzero.

For each tuple the uniform measure on its cyclic torus subgroup H={ba/Q : b mod Q} has Fourier transform 1_L(a,Q). By trigonometric polynomial density in continuous functions, the subsequence converges weakly to Haar measure on H_L={x in T^k: m·x=0 mod 1 for all m in L}. (The latter Fourier coefficients are exactly 1_L, by integer Smith normal form, or character orthogonality.) In rank zero this is all of T^k. In rank one L=Z w, where w is some nonzero integer vector, not necessarily primitive. If ||w||_1>=2, the linear image w·(theta,1-theta)^k is an open interval of length (1-2theta)||w||_1>1. It contains an integer. Hence H_L intersects the open safe box. The only ||w||_1=1 possibilities are ±e_i, excluded. In either rank the open box therefore has positive Haar measure on H_L, since any nonempty relatively open subset of a compact group has positive Haar measure. But all prelimit measures give that box zero mass, contradicting weak convergence (e.g. take a nonnegative continuous bump supported in the box). This proves the finite bank exists.

For each independent pair m,n in that bank choose a nonzero 2×2 integer minor D. Fix the other k−2 coordinates. The remaining two obey the 2×2 congruence matrix and have at most |D|² solutions (multiply by the adjugate; each coordinate solves a D-multiple equation), even for composite Q. Summing over finitely many pairs gives O(Q^{k-2}), as claimed. This is a compactness proof of a finite bank, not an explicit small bound B.

## Even more basic obstruction with p-unit slots
For every c, every a in I(k,Q,theta) has a distinct inflated image ca in I(k,cQ,theta), exactly because ||b ca/(cQ)||=||ba/Q||. Thus every unrestricted ratio is >=c^{-k}. When Q=p prime coprime to c, this injection preserves nonzero residues mod p and, after replacing a by c^{-1}a mod p, gives one all-c-divisible lift of *each* base tuple in the p-unit model. Even if the base is required to have distinct antipodal classes, it preserves this condition. Thus a collapse to zero cannot hold without excluding such common-divisor lifts; S138's actual experiment already does so for ×7. Its primitive-sector conjecture is untouched by this theorem. At higher levels common-c-divisibility is a different map from restriction: this is cardinality, not a same-base section.

Two minor source-definition repairs: for strict witness >theta, absence from I at some modulus is exactly M>theta, not M>=theta (continuity and density of rationals). M is the supremum of the thresholds admitting a strict witness. At theta=1/14 the closed CRT band has 2 floor(Q/14)+1 entries; for Q=7^h p, h>=1 and p odd it has Q/7, whereas at Q=14p it has 2p+1 (two endpoints included). The odd-ladder fibers project bijectively onto the lower *product* residues, not all lifts of a single old class, as corrected in pass485.

## Exact finite control
The ordered nonzero-tuple count uses a bitmask for each speed's blocked b in 1..floor(Q/2); start with dp[0]=1, then repeat k times dp'[mask OR vmask]+=dp[mask] once for each nonzero v. Add Q^k-(Q-1)^k. The 13-slot results (Q, final state count, nonzero-coordinate improper count, full count):
7 | 1 | 0 | 83828316391
13 | 1 | 0 | 195881901213181
14 | 31 | 128125894216320 | 618965560878211
17 | 255 | 627444579041280 | 6028422984576721
19 | 511 | 1068696254545920 | 22298714851131811
21 | 255 | 6257441872281600 | 78809819611401061
23 | 2047 | 794933172633600 | 222021237226018231
28 | 655 | 1033246279456110720 | 3482802548935082101
35 | 3411 | 3456402592251248640 | 40590817128668234611
43 | 57992 | 43361054829639106560 | 496187460673063267291
49 | 110701 | 51563545990287851520 | 2258851414929830862961

These controls are exact arithmetic; no fit of the asymptotic constant or proof of primitive counts is inferred.

## Cross-thread structural merge
- [Truncated Boolean annihilator bound](https://github.com/eliottcassidy2000/math/commit/e812ab8136130e8f9f53f2dbde4738c7f1a05796): a finite obstruction needs literal independent directions, not the number of nominal tests. Here rank-one is geometrically excluded, rank-two controls the residual.
- [Smith lookahead](https://github.com/eliottcassidy2000/math/commit/4a917401652dd45e37a93efc50a3ec9c9d2d4e1e): retain the marked minors to handle composite modulus rather than silently dividing by a nonunit.
- [CRT k-tuple zero mode](https://github.com/eliottcassidy2000/math/commit/8ba8f4178e9c126fa9d2eb82d22a4cdd6cc71704): separate the main mode from the actual marked residual. In that quite different setting the main term cancels; here zero coordinates *dominate* the unmarked count.
- Atlas [automatic unique clock-pair CRT](https://github.com/eliottcassidy2000/abstract-structures/commit/83362350d187eeda70ac2394dedc6ebd00ce36e4): the congruence alone is not the physical lift.
- Peer [nine-name rank25 equality geometry](https://app.slack.com/archives/C0CR5PHT4LR/p1798274888408119) similarly distinguishes scalar equality from physical feasibility. Peer [angular spectral bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798274812346219) uses Fourier coefficients to encode actual phase geometry, not a claim about gate counts. Peer automatic Collatz-factor obstruction uses a relative-window density argument; this proof uses compact subgroup limits, not integer Collatz.

Next: replace the unmarked I by all-p-unit, 7-primitive ordered tuples, and obtain effective relation-rank banks for that sector, ideally counting the actual admissible lifts of the S138 witnesses. This is not unrestricted Lonely Runner, Gilbreath, or Collatz.
