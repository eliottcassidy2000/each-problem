# Critical-prime birth: exact repeated-cylinder lifts and a reflected capacity fence

This extends [the critical-prime birth ledger](https://github.com/eliottcassidy2000/each-problem/commit/4c30601724ed6f4b5433fce035611c5a478052fb). Let f(x)=x²−x+1, c=1/2, F_j=f^j. For an odd prime p, suppose l is the unique level with F_l(c)=0 mod p, and v=v_p(F_l(c))≥1. Write D=(F_{l−1})'(f(c)), which is a p-adic unit. The prime cannot vanish at another level, since 0 maps to the fixed point 1. The earlier ledger gives the 2^(n−l) algebraic double roots at n≥l. Here we determine the complete p-adic lift counts on each rational residue cylinder and a bound on l.

## Uniform local normal form

For n≥l put k=n−l. Every double root residue x0∈Fp satisfies F_k(x0)=c mod p. The derivative F_k'(x0) is nonzero: otherwise a forward iterate would pass through c and later return to c, which is impossible since c eventually reaches 0 then 1 and is not 1. Thus x↦y=F_k(x)−c is a bijection from the cylinder x≡x0 mod p to y≡0 mod p, at every modulus p^a (ordinary simple Hensel, including a=1).

Set G=F_{l−1}, u=f(c). The derivative G'(u)=D is a unit, again by no critical return. There is a unique p-adic w≡u mod p with G(w)=0. Since f(c+y)=u+y², in each of the cylinders the equation F_n(x)=0 mod p^a is exactly
```
y² = δ mod p^a, δ=w−u.
```
The equivalence follows because G is a bijection between the marked u-cylinder and the zero-cylinder at each modulus. Taylor's exact identity gives G(w)−G(u)=δ(D+δ E), hence
```
v_p(δ)=v,
δ/p^v = −(F_l(c)/p^v)/D mod p.
```
Both are independent of n and the chosen Fp cylinder. The denominator in the prior A_l formula is a power of two, so the unit quotient is directly computable from that same critical value.

At precision a≥1 the number of lifts **per rational double-root residue** is
- p^floor(a/2) if a≤v;
- 0 if a>v and v is odd;
- 2p^{v/2} if a>v, v is even, and the displayed unit is a square mod p;
- 0 otherwise.

This is the standard elementary square-root count: if a≤v then y must be divisible by p^ceil(a/2); otherwise its valuation must be v/2, and the two unit roots each give p^{v/2} lifts. Consequently every rational double-root residue either has exactly two p-adic roots or none, in unison across **all** later levels. In particular a first-level valuation of one means all its later repeated cylinders die at precision two, even when their geometric number doubles. This does not rule out p-adic roots on the simple cylinders. The rational number of marked double roots itself still depends on Frobenius (not the total 2^k algebraic count).

## Reflected birth-time capacity

Let S=f(Fp), of cardinality (p+1)/2, and R(x)=1−x. The nonfixed R-orbits have two points, and f identifies exactly each such pair. Along x_i=F_i(c), i=0,...,l, the x_i are distinct and no two belong to the same R-orbit: a repeated value of f would make the orbit repeat before the terminal 0, which then reaches 1. The only possible exception would be 0 and 1, but 1 cannot occur earlier than the first 0. All x_i for i≥1 are in S. If c∈S then it consumes one additional R-orbit there.

Write I=|S∩R(S)|, ε=1 if p≡1 mod4, zero otherwise. Since S={3/4+u²}, c∈S iff −1 is a square. The fixed R-point is c. Hence the number of R-orbits meeting S is |S|−(I−ε)/2, and the birth index obeys l≤|S|−(I+ε)/2.

The intersection corresponds to u²+v²=−1/2, with each x counted four times when u,v nonzero and twice if one vanishes. The nonzero circle over Fp has p−χ(−1) ordered solutions: factor into independent linear terms over a split field, or use the norm map from F_(p²) in the nonsplit case. One coordinate can vanish iff χ(−2)=1, giving two intersection x's with weight two and correction four. Thus
```
I=(p−χ(−1)+4·1[χ(−2)=1])/4.
```
The first birth satisfies the exact residue-sensitive upper fence
```
p mod 8    1          3          5          7
l ≤      (3p−3)/8   (3p−1)/8   (3p+1)/8   (3p+3)/8
```
This improves the elementary full-pair bound l≤(p−1)/2. An even finer necessary capacity follows by keeping deeper images S_j=F_j(Fp): the marked x_j,...,x_l require l−j+1 distinct R-orbits; their number is |S_(j+1)|. It is a finite first-hit computation, not a bound excluding all new primes.

## Checks

Enumerating actual residues for p≤101 finds (p,l)=(3,1),(7,3),(13,2),(31,3),(43,6),(73,8). At all these p, direct enumeration of repeated cylinders with n=l,...,l+3 and p^a≤150000 gives 52 cylinder checks, all agreeing exactly with the formula; the total across those cylinder checks is 14 surviving finite-precision roots. No even v case occurs in that small bank. A separate bounded search over p≤200000 and l≤500 found 102 distinct born primes and none with p² dividing F_l(c). This is evidence only, not a squarefreeness theorem.

## Transfer lenses

- [Wide-cluster moving midpoint](https://github.com/eliottcassidy2000/math/commit/769db7477636c5877f48b99edfc4a783c63426ed): exact reflected distance buckets supply a cutoff without treating all residue slots as independent.
- [Construction-rung Dedekind reciprocity](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964): a cyclotomic source can have an exact short arithmetic read even though its unrestricted rung is different; here simple Hensel and one square read replace the full iterated polynomial.
- [Circular-chromatic linearization sandwich](https://github.com/eliottcassidy2000/math/commit/db62d1c2c9fc9be6c9e6ced592f33acbf3995960): outer capacity and actual realization are distinct; the reflection bucket bound is a necessary fence and not itself an orbit existence theorem.
- [Residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): separate the geometric multiplicity from the precision budget and the named root bit. [Peer birth ledger](https://github.com/eliottcassidy2000/each-problem/commit/4c30601724ed6f4b5433fce035611c5a478052fb) supplies the critical root geometry; this is its arithmetic cylinder correction.

The next exact arithmetic question is whether any birth numerator has a square prime divisor, not merely whether the inverse tree geometrically ramifies. No conclusion on Fermat primes, Gilbreath, or unrestricted Collatz is inferred.
