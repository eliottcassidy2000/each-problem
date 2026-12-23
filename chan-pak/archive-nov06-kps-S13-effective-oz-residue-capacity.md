# Nov 6 kind-pasteur S13: effective power-saving residue capacity for finite O/Z banks

Source [THM-4888](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md), [weighted parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md), [arithmetic reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md). Old weighted residue capacity has error o(X) for fixed modulus, while S13 asks for a finite-scale bias/decay bound. We give an effective power saving at every odd modulus, sharpened at7 by a small integer transfer certificate.

For a fixed actual source s=(h,R,e,d), H_s(m)=h+Rm−dQ(m)−e(m mod2), Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). For odd p≥3 let
```
g=gcd(R,d,p), c_0=ln(R/(R−d/2))/d, c_1=ln((R−d/2)/(R−d))/d.
A_(b,a)(X)=#{m:H_s(m)≤X,m≡b mod2,H_s(m)≡a modp}.
```
**Theorem.** Put N=2p², L0=N−1, δ_p=min(1/4,1/(8N L0² ln2)). On the permitted coset a≡h−eb mod g,
```
A_(b,a)(X) = (g/p)c_b X + O_(s,p)(X^(1−δ_p)).
```
Outside the coset it is zero exactly. For p=7 the exponent can be replaced by the explicit δ=1/16. These are parameter counts WITH multiplicity, not distinct scalar counts or a Poisson/image-density proof. The rate is deliberately for fixed p and fixed seed (a fixed finite bank may sum the bounds).

## 1. A polynomial quantitative mixing theorem

For a doubly stochastic finite Markov matrix P on N states, suppose the transition graph is strongly connected, has a self-loop at some hub, and each positive transition is at least 1/2. Let L0=N−1. Every state is reachable from that hub by a path of exactly L0 steps by choosing a shortest path and padding at the hub.

Use uniform L² norm. For a real mean-zero function f and bit-time j, let f_j=P^j f, Δ_j=||f_j||²−||f_(j+1)||²≥0. Jensen's identity under double stochasticity is
```
N Δ_j = Σ_(x,y) P(x,y) (f_j(y)−f_(j+1)(x))².
```
Thus the squared discrepancy along any permitted edge is at most 2NΔ_j. For each endpoint y choose one length-L0 path from the hub x0. Telescope the values f_(L0−i) along this path, then Cauchy-Schwarz gives
```
|f(y)−f_L0(x0)|² ≤ 2N L0 Σ_(j<L0) Δ_j .
```
Average over y. Since f has mean zero, its squared deviation from any constant is at least ||f||². Hence
```
||P^L0 f||² ≤ (1−1/(2NL0)) ||f||².
```
P^L0 and its transpose have the same Euclidean operator norm on mean-zero space (uniform stationarity), so from any initial state the total variation error after t steps is at most C_N exp(−t/(4 N L0²)), where C_N may absorb one block remainder and the norm of the initial point mass. This is a quantitative bound derived directly from actual paths, not an exponentially small word-probability estimate.

## 2. Apply to the digit chain

Read m in ordinary most-significant-bit-first order. The inherited recurrence gives the chain on (a,Q) modulo (2p,p) with (equiprobable t=0,1)
```
(a,q) -> (2a+t mod 2p, q+t(a+(a mod2)) mod p).
```
Uniform stationary law is exact: for any output first digit parity the input digit is fixed; there are two possible old a's, and exactly one old q for each. Strong connectivity (also inherited) has a short proof: append sufficient bits to reach first coordinate a=0, choosing the suffix as the appropriate residue modulo2p. At that first coordinate, the word for 2(2^k−1) with 2^k=1 modp preserves a=0 and adds Q=2^k−2≡−1 modp to the old q. Thus q can be chosen arbitrarily before a suffix taking a to the requested state. The zero digit fixes (0,0). The preceding mixing theorem applies.

Condition on L leading and L trailing bits in a uniform K-bit word (leading zeros allowed). The unprescribed middle has length K−2L. After this segment its (a,q) distribution differs from uniform by O_p(exp(−(K−2L)/(4NL0²))). Appending the fixed trailing bits preserves the TV bound; under exact uniformity it gives independent uniform (m modp,Q(m) modp) and fixes parity b. The scalar linear combination maps onto the coset h−eb mod g with equal fibers. This proves a power-controlled cylinder law.

## 3. Height cutoff with an explicit choice of cylinder depth

The inherited bit formula implies Q(m)=m u(m)+O(log(2+m)), where u is the reversed binary fraction. The inverse H_s(m)≥h+(R−d)m confines all relevant m to 0≤m≤C_s X. Choose K=ceil(log2(C_s X+1)), L=floor(βK), 0<β<1/2. In an L-leading/L-trailing cylinder, m varies by O_s(X2^(-L)), and u by at most2^(-L). Thus H_s(m) varies from a fixed slope-representative value by O_s(X2^(-L)+K). Cylinders touching the cutoff boundary are counted by fixing the low residue mod2^L: each slope≥R−d, so all ambiguous integers enter a bounded interval of width O_s(X2^(-L)+K). Summing the count per progression bounds their total by O_s(X2^(-L)+2^L+K). This remains true after restricting parameter parity. All other cylinders are entirely inside or outside the count, and the preceding TV bound times the O_s(X) available parameters controls their residue error.

Take β=1/4. Boundary error is O_s(X^3/4), middle mixing error O_(s,p)(X^(1−1/(8NL0² ln2))). The inherited parity-only capacity has error O_s(sqrt X). Adding these three errors proves the stated rate. In particular the finite-scale bias of input-weighted residue proportions decays by a power, even when a numerical image histogram may still be affected by collisions.

## 4. Sharper literal seven-clock

For p=7 there are98 states. Iterate the exact integer transition count matrix for K=24 fair bits, starting once from each state. For each pair of rows r,s take overlap Σmin(r_i,s_i). The minimum is exactly12,037,902 out of 16,777,216. Thus the standard TV contraction factor is η=4,739,314/16,777,216 (couple at least the shared mass for each pair of starts). The exact integer inequality 512·4,739,314^5 <16,777,216^5 gives η<2^(−9/5). Hence a length-k free middle has TV error O(2^(−3k/40)). Choose β=1/16: boundary O_s(X^15/16), free middle exponent at least (7/8)(3/40)=21/320>1/16. This supplies the advertised δ=1/16 without an estimated spectral eigenvalue.

Replay of the exact 98-state count:
```
rows=identity(98)
for j=1..24:
  for each row and state (a,q):
    add its old count to each of its two successor columns
min_overlap=min_{r≠s} sum_i min(rows[r,i],rows[s,i])
```
Intermediate counts and row sums are integers ≤2^24. At k=8,12,16,20,24 the minimum overlaps are 36,1436,33392,655380,12037902 respectively. No estimated independent-collision model is needed. This rate is separate from the old exact modular surjectivity and the observed Poisson law; it does not prove either cofinite coverage or positive missed density for every finite bank.

## Crosswalk
- [Seventeen Vitali atoms (March21 S18m)](https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f): count actual partition choices and nonempty fibers before collapsing them to distinct outputs. Our rate counts physical parameters, leaving collision information explicitly unresolved.
- [Endpoint breakpoint sharpening (June22 S28)](https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915): boundary cardinality is sharper than indiscriminately charging all cells; here the height cutoff's uncertain cylinders are bounded per low-digit progression.
- [E3 deficit/scale-gap wiring (July9 S121)](https://github.com/eliottcassidy2000/math/commit/d87033f620bd1c39093696c3033c2837848c6b1d): separate a discrete input from a quantitative analytic residual. The finite transfer yields an explicit contraction, combined with the independent deterministic height bound.
- [Euclid S5950 hidden reflection kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798066736405809): a full retained state, not an unmatched marginal, is needed to control a population. The digit chain carries (m,Q) jointly so that fixed suffix conditioning remains uniform in both relevant residues. Our observable is a weighted parameter population, not individual phase inversion.

Next: improve the seven-clock contraction via exact singular spectrum, and investigate collision correlations using two synchronized digit chains. The latter is the missing ingredient for distinct image density.
