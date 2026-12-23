# S253: exact second Hasse–Smith band, all nodes, odd primes and deeper dyadic clusters

Source: [S253 first-band theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/niche/PROOF.md). It proved first positive exponent e+v_p(m) and left the next elimination open. We close the complete second positive band for every odd prime and for p=2,e>=2, with arbitrary nested node configuration and m. The shallow dyadic e=1 case (including its rank-two first band) is not claimed here.

## 1. Statement

Let n>=2 distinct integral nodes x_i, with uniform m Hasse jets, min pair depth e>=1. Translate x_0=0 and write x_i=p^e h_i. Choose any unit h_u (exists by minimum depth). Set
```
delta = min_i v_p(h_i(h_i-h_u)),   v_p(0)=infinity.
C = v_p(m(m+1)),
alpha = C + 2e - v_p(2) + delta,
beta  = C + 3e - v_p(12) + v_p(m-1).
```
Assume nm>=m+2 so there is a second positive exponent; p odd or p=2,e>=2. Then:
- Exactly m zero Smith exponents.
- First positive exponent lambda=e+v_p(m), multiplicity 1 (already known).
- **Second positive exponent is min(alpha,beta), also multiplicity exactly one.**
This is finite because either n>=3 (delta finite) or m>=2. Higher bands are not asserted. The minimum depends on the node residue configuration beyond minimum depth; for instance three distinct normalized residue classes give delta=0, while two classes can postpone the alpha channel. The theta choice of h_u is not an artificial parameter: min depth from unit-class representative equals minimum within that class by ultrametricity, and if multiple distinct unit classes exist the quantity is zero; the other class's minimum depth is measured relative to h_0=0.

## 2. Exact elimination

As in the archived proof, clear the m coordinate rows at zero. Residual rows are (i,t), 1<=t<=m, columns s>=0, with
```
R_(i,t),s = binom(m+s,s+t) p^(e(s+t)) h_i^(s+t).
```
(The binomial equals binom(m+s,m-t).)
Pivot at (u,1), s=0: value m p^e h_u, valuation lambda. Since it divides all residual entries in Z_p, clear its row and column by unimodular operations. The remaining entries at s>=1 are
```
R'_(i,t),s = R_(i,t),s - R_(i,t),0 * R_(u,1),s/(m p^e h_u).
```

For t=1 this simplifies exactly to
```
R'_(i,1),s = binom(m+s,s+1) p^(e(s+1)) h_i (h_i^s - h_u^s).
```
At s=1 minimum valuation is alpha, attained at a node minimizing delta (unless all vanish).
For t=2,s=1, which exists for m>=2, the exact expression is
```
(m(m+1)(m-1)/12) p^(3e) h_i² (2h_i-3h_u).
```
At i=u, the bracket is -h_u a unit, so it attains beta, and no entry in that band is smaller.

## 3. Exclude every competing band (and multiplicity)

For t=1,s>=1 the consecutive binomial numerator includes m and m+1. The factor h_i(h_i^s-h_u^s) is always divisible by p^delta since the difference of powers is divisible by h_i-h_u. Hence
```
v_p R'_(i,1),s >= C + e(s+1) - v_p((s+1)!) + delta.
```
For s>=2 this is strictly >alpha in the stated regimes, except possibly p=3,e=1,s=2 where the valuation bound ties. This follows from the factorial bound v_p(N!) <= floor((N-1)/(p-1)), checking N=3 directly; for p=2,e>=2 it is immediate. At p=3,e=1,s=2 the numerator additionally has m+2 and the node factor has h_i+h_u. If delta=0, then every h_i(h_i²-h_u²) is divisible by3. If delta>0 and m-1 is a unit, beta=C+2<alpha, so this band is not minimal. If delta>0 and m-1 is divisible by3 (including m=1), m+2 supplies an additional factor3. Thus s=2 also cannot be minimal in that exceptional regime. If delta=infinity, all these rows vanish identically.

For t>=2,s>=1 put L=s+t. Both the raw term and cleared term contain m(m+1)(m-1). The raw denominator is L!; the cleared denominator divides t!*(s+1)! (the pivot cancels exactly one m and p^e). The powers of h_u in the denominator are units. Both factorial valuations are at most floor((L-1)/(p-1)): for the product add the two bounds separately. Thus
```
v_p R'_(i,t),s >= C + v_p(m-1) + eL - floor((L-1)/(p-1)).
```
For L>=4 this is strictly >beta in every stated regime (check L=4 and note that increasing L cannot decrease the bound; p=2,e>=2 has slope >=1, p odd has slope >=1/2). At L=3 the only t>=2 case is the explicitly computed t=2,s=1. When m=1 there are no t>=2 rows.

So the smallest valuation remaining is exactly min(alpha,beta), with only column s=1 able to attain it. It is actually achieved and strictly exceeds lambda: alpha-lambda=e-v_p(2)+v_p(m+1)+delta>0 in these regimes; beta-lambda=2e-v_p(12)+v_p(m+1)+v_p(m-1)>0 whenever finite. Normalizing at that exponent, the residual mod p has precisely one nonzero column direction, so the multiplicity is exactly one. This proves the theorem by exact elimination.

## 4. Verification and structural transfer

Independent p-adic elimination on the full nm-by-nm Hasse matrices modulo p^250, using minimum-valuation pivots and unit inverses, gives 660 cases across p=3,5,7,11, e=1..3,m=1..8, seven normalized node families (including nested and two-class unit clusters). Another 276 cases use p=2,e=2..5,m=1..10, seven node families. Cases without a second positive exponent are omitted. All 936 controls match lambda, min(alpha,beta), and both multiplicities. The proof itself uses arbitrary local integer depths and does not rely on the finite precision test.

Three archival roots: S253 first band, THM-4010 residue-cluster Hermite decomposition, THM-4443 dyadic unit dependence, with the p31 intermediate Smith hostile a fourth. Peer Gauss's [integer continuation lattice](https://github.com/eliottcassidy2000/each-problem/commit/d5ba40257742915ec0e0f90927a414c086db7b7d) likewise requires integral Euclidean elimination instead of guessing from determinant or largest valuation. Our second Smith band is a competition between an actual node-separation channel and a multiplicity ramification channel, not a numerical analogy. In the broader arithmetic-tensor and tournament receiver programs this specifies a concrete extra measurable fiber-release step. Shallow dyadic cluster and subsequent Smith bands, LRC, Mahler, JC and Chan–Pak remain open.
