# S597 — exact inverse primorial depth and inverse 2-primary clock cost (session 2000)

Source [Opus S597, HYP-2145](https://github.com/eliottcassidy2000/math/commit/76337e08206d6308a881d6347afd2126239fa826). The normal-order scale log log n for the number of distinct prime factors is classical; it is not an individual iteration-depth asymptotic or a theorem on the computational complexity of Lonely Runner. The correct maximum-depth scale has an exact inverse primorial tower. We also calculate the precise smallest modulus requiring each 2-primary number of auxiliary multiplier marks, using the reviewed [S594 clock-rank formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/17448e816ef8c8423efe755ef027696a55fe5981).

## Exact first appearances of omega depth

For positive n, let h(n)=min j>=0 with omega^j(n)<=1, stopping once at 1. In particular h(1)=0. Define T_d=min{n:h(n)>=d}. Let P_r denote the product of the first r primes. Then
```
T_1=2,   T_(d+1)=P_(T_d).
```
Indeed h(n)>=d+1 iff r=omega(n) has h(r)>=d. The minimal n with r distinct prime factors is exactly P_r, strictly increasing in r. Among all r attaining depth >=d, the smallest is T_d. This proves the recursion with equality, not just an asymptotic bound. Thus T_2=6, T_3=30030, and T_4=P_30030, a 152,104-digit integer starting 171706646146... (30030th prime 350741).

If initial n is restricted to odd integers, the first threshold is Q_1=3 and for d>=2,
```
Q_d=product of first T_(d−1) odd primes.
```
Only the first inverse step is restricted to odd primes; later outputs need not be odd. Hence Q_2=15, Q_3=255255, Q_4 has 152,109 digits (replace 2 in P_30030 by prime 350747). On the particular odd companion 2n−1, depth three first occurs at n=127628. These minima describe first appearances, NOT every larger argument: primes of arbitrarily large height have depth one.

## Exact inverse hierarchy with changing allowed prime sets

More generally prescribe a prime palette P_j for each of d consecutive counting operations, so a stage counts the distinct prime factors belonging to its own palette (possibly finite; no restriction on other factors). The least initial input whose first d−1 outputs are all >=2 and whose initial input is >=2 is obtained by starting with target output 2 at the last exposed stage, and successively applying products of the smallest required number of primes of each palette, in reverse order through the d−1 maps. If a palette has fewer than the required number of primes, the threshold does not exist. The proof is backward induction: the minimum input with r counted primes is the product of its r least allowed primes, and that product realizes count exactly r. No monotonicity of omega(n) as n varies is assumed. This captures the exact inverse hierarchy when successive palettes are genuinely specified; it does not assert that a runner cover algorithm must have this depth.

Let A_1=2,A_(j+1)=2^A_j. Bertrand's postulate gives p_i<=2^i, hence 2^r<=P_r<=2^(r²). Thus T_d>=A_d. Also T_d<=sqrt(A_(d+2))/2 by induction from T_1=2,A_3=16: exponent T_d²<=A_(d+2)/4 and 2^(A/4)<=sqrt(2^A)/2 for A>=4. The corresponding odd primorial bound 2^(2r²) gives T_d<=Q_d<=A_(d+2). It follows that the maximum depth among n<=X, and among odd n<=X, is log*_2 X+O(1). This is the precise maximal-depth version of the archived inverse-tetration heuristic, not h(n)~log* n individually.

## Exact inverse 2-primary multiplier height

On an odd modulus m the 2-primary rank of the quotient by doubling and reflection is omega(m) minus the rank of the mod-8 two-column bank. For k>=1 let L_k(S) be the product of the first k primes in residue classes S mod8 (all primes odd). Then the smallest odd modulus with 2-primary residual dimension at least k, assuming both 2 and −1 are already available, is EXACTLY
```
min( L_k({1}),
     L_(k+1)({1,3}), L_(k+1)({1,5}), L_(k+1)({1,7}),
     L_(k+2)({1,3,5,7}) ).
```
If reflection is NOT free, it is instead
```
min( L_k({1,7}), L_(k+1)({1,3,5,7}) ).
```
These are inverse cost formulas for the 2-primary rank, not for the maximum over all primary ranks. Proof: if the actual row-rank deduction is d, then at least k+d distinct primes are required. At d=0 only class1 is allowed in the reflected case; d=1 forces all nonzero rows to have the same type, hence one of {1,3},{1,5},{1,7}; d=2 permits all odd primes. The least product in each pool is its primorial. Powers can only increase the modulus, not change this binary rank. Conversely each candidate uses enough primes with rank deduction at most d (even if actual rank is smaller), so realizes the desired lower bound. The unreflected version follows identically with possible one-column deductions 0 and1. At k=0 minimum is1.

Reflected minima for k=1..6: 17,561,10659,255255,4849845,111546435. Unreflected: 7,105,1155,15015,255255,4849845. Thus 255255 is both the exact first odd omega-depth-three carrier and the least reflected 2-primary rank-four modulus, and least unreflected rank-five modulus. This equality is a provable finite coincidence of the inverse prime-product formulas, not a theorem about high-order equality.

## The user's 80 and 2000 marks

80=2^4*5, 2000=2^4*5^3 have the same distinct prime support, omega-depth2, and dyadic depth4. Both odd cores have generator 2 (orders 4 and100), so the full reflected doubling-layer graph is connected without new units. Both reflected primitive-only graphs require two new units (at n=2000 the 5-primary rank is one, less than its 2-rank two).

But on the odd companion shell moduli they separate: 159=3*53 and 3999=3*31*43. Reflected residual primary dimensions of 159 are zero at both 2 and13. At 3999 they are (l,rank)=(2,1),(3,2),(5,0),(7,0); the 3-primary rank is two because 2 is a cube in both factors with orders divisible by3 (2^10=1 mod31 and 2^14=1 mod43). The two full multiplier budgets are therefore zero and two. This is a concrete numerical echo with an actual algebraic mechanism, distinct from Cassidy's transcendental constant and not a runner clearance assertion.

## Exact verification and source bridges

Sieve smallest prime factors and omega through one million; the first depth1,2,3 thresholds are exactly 2,6,30030, odd 3,15,255255. Sieve primes to500000 and build P_30030 as a BigInt; compute both digit counts from actual integer conversion. Independently enumerate odd moduli <=1,000,000, calculate mod8 row ranks from prime supports, and reproduce every inverse rank minimum within that range. Compute the displayed inverse formulas through k=10 via literal prime enumeration. For 80,2000 and both companions compute subgroup closures with all lth powers and specified generators to verify each rank. Independent audit confirms inverse recursions, maximal logstar bounds and all prime-pool minima. All use exact integers.

Three archive lenses: [S594 auxiliary multiplier budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/17448e816ef8c8423efe755ef027696a55fe5981), [S593 exact prime support fibers](https://github.com/eliottcassidy2000/proven-conjectures/commit/c15bf4d1eaaecb884808faca0865a249434393ca), [S588 full primary clock gluing](https://github.com/eliottcassidy2000/each-problem/commit/293f7ad7677ef70a133011a3a37c8a7ea45d518b). Cauchy's [odd column correlation](https://github.com/eliottcassidy2000/each-problem/commit/eb72887db6dcc60e5ab735ca2fe868aa9eaaf212) separates normalized unit mass from actual prime marks; our inverse thresholds preserve prime marks explicitly. These answer a genuine inverse cost problem, not the global Lonely Runner complexity or Collatz conjecture.
