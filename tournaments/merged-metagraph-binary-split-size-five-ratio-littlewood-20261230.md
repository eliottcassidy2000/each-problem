# Merged tournament metagraph: exact binary split and unique ratio maximum (S561)

Transfer 1871, [monad S561](https://github.com/eliottcassidy2000/math/commit/cff998f38308e8daf29ad80efc68dc0fafb6c2ec). The archive checks total tournament classes A(n)=A000568, self-converse classes S(n)=A002785, and merged classes (A+S)/2=A059735. We extract the binary behavior of the two merged sectors and prove the requested finite size-five maximum of the self-converse to paired-converse ratio.

Let V=(A+S)/2, P=(A−S)/2. The latter counts the *pairs* of distinct converse isomorphism classes, not the number of ordinary nonself-converse classes (which is 2P). The ratio S/P is defined for all n≥4, as shown below.

## 1. Binary split

Use [A000568 low digit theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0857e3a386ec0fe44bcad7075112c9d19d030e9f) and [SC mirror coupling](https://github.com/eliottcassidy2000/proven-conjectures/commit/a5cd7000c3729aff8fa65a2a1a5807121cec9216).

**Odd n=2m+1≥5.** If m is even, v₂(A)=m, whereas S=SC(2m+1) is divisible by 2^(m+2) (from the even-m anti-partition weights: every r≥2). Hence both merged sectors have valuation exactly m−1. The case m2 follows also directly from A5=12,S5=8.

If m is odd ≥3, both A and S have valuation m, with normalized residues modulo8
    A/2^m≡6m−1+4T(n),   S/2^m≡m,
where T is the distinct pairwise-coprime odd triple count at total n. Consequently
* m≡1 mod4 (n≡3 mod8): v₂(V)=m and v₂(P)≥m+1;
* m≡3 mod4 (n≡7 mod8): v₂(P)=m and v₂(V)≥m+1.

In the higher branch, its valuation is exactly m+1 iff 1+floor(m/4)+T(n) is odd; otherwise it is at least m+2. Indeed in the first case the high numerator A−S has normalized residue5m−1+4T; when m=4k+1 this divided by4 has parity k+1+T. In the second case the high sum A+S has residue7m−1+4T; when m=4k+3 this divided by4 has the same parity. This literal phase reversal swaps the two sector valuations without changing odd-order A's fixed valuation.

**Even n=2m≥6.** If m odd, v₂(S)=m−1 and v₂(A)≥m (n=6 exact separately). Thus both V,P have valuation m−2. If m even≥8, normalize both A and S by2^m, write N=φ(m)/2. The ordinary theorem gives A/2^m≡−φ(2m)/2=−φ(m)=−2N modulo4, since 2m≡0 mod4. The self-converse theorem gives S/2^m≡±N modulo4 by the coprime pair split. Both their sum and difference are thus odd multiples of N modulo4. If v₂φ(m)≤2, both merged sectors have exact valuation m+v₂φ(m)−2; otherwise both have valuation≥m+1. The omitted small even m are checked directly. More low bits can be obtained from the mod8 formulas, but no unrestricted 2-adic valuation claim is made on the cancelling branches.

## 2. Finite ratio maximum at n=5 (all orders)

The unique maximizing size for S(n)/P(n), n≥4, is n=5, with ratio exactly 4.

Proof. The labeled tournament count 2^C(n,2) and orbit sizes at most n! imply A(n)≥2^C(n,2)/n!. To bound S(n), use the anti-automorphism Burnside sum with cycles of lengths2c_i (c_i odd) and one fixed point iff n odd; write n=2m+ε. Its pair-orbit exponent is
    m+2Σ_{i<j}gcd(c_i,c_j)+εr ≤ m²+ε m.
Indeed gcd(c_i,c_j)≤c_i c_j and Σ c_i²≥Σ c_i=m; also r≤m. Centralizer weights 1/z over those anti-cycle types sum to at most1, since they are a subset of all permutation conjugacy classes and each is its fraction of S_n. Therefore
    S/A ≤ n! · 2^(-m(m−1)) (ε=0),
    S/A ≤ n! · 2^(-m²)     (ε=1).
At n=12 the first bound is 479001600/1073741824<2/3; at n=13 the second is 6227020800/68719476736<2/3. The bounds decrease upon n→n+2: respectively multiply by (2m+1)(2m+2)/2^(2m) or (2m+2)(2m+3)/2^(2m+1), strictly less than1 for m≥6. Hence all n≥12 have S/A<2/3 and P>0, so S/P=2S/(A−S)<4.

For the finite n4..11 compare literal exact Burnside counts:

| n | A | S | P |
|---:|---:|---:|---:|
|4|4|2|1|
|5|12|8|2|
|6|56|12|22|
|7|456|88|184|
|8|6880|176|3352|
|9|191536|2752|94392|
|10|9733056|8784|4862136|
|11|903753248|279968|451736640|

Every row has P>0 and S<4P except n5 where S=4P. Therefore n=5 is the unique global maximum, equivalently S/(S+P)=4/5 or S/A=2/3 there. The exclusion n≤3 is deliberate: no distinct-converse pairs exist. This confirms the user's size-five observation with an all-order bound rather than visual comparison of a few metagraphs.

For large n the displayed ratio is bounded by the exponentially decaying anti-cycle exponent times n!, and no further exception can emerge. It does not prove Hamilton path spectrum coverage or characterize all higher binary digits.

Connections: [archived merged-bank census](https://github.com/eliottcassidy2000/math/commit/cff998f38308e8daf29ad80efc68dc0fafb6c2ec), [ordinary binary Burnside residues](https://github.com/eliottcassidy2000/proven-conjectures/commit/0857e3a386ec0fe44bcad7075112c9d19d030e9f), [round SC strata](https://github.com/eliottcassidy2000/proven-conjectures/commit/e49067a5c348e06a88db68f774afe24ad2fb5a65). The round-only ratio is different (all round types through5 are SC); the finite maximum here concerns the full tournament metagraph and distinct-converse pairs.
