# S93: any two dyadic fugacities recover the one-backarc core inventory

Rotation 497. Historical [S93 rational archaeology script](https://github.com/eliottcassidy2000/math/commit/76205dad35bd24948b70d5401e0efef7cb4ad521), [close](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454), asks for rational spectra of the independence polynomial. The fitted information rate and relative variance in that script are not universal limiting constants (cf. [corrected relative variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)). We use exactly rational evaluations, not their numerical proximity.

Let B_d (d>=1) be a transitive tournament of order d+2 with only the extreme arc reversed. Its odd cycles all contain that arc, and each is determined by a nonempty odd subset of the d interior vertices. Its full odd-cycle packing polynomial is I_{B_d}(x)=1+2^(d−1)x. Under ordinal joins these polynomials multiply. The [S89 one-backarc monoid theorem](https://github.com/eliottcassidy2000/each-problem/commit/18716d0ec7c4d05128a68b085b18efa65baa3429) established the unique positive-power factor relation 9=3² via Bang–Zsigmondy.

**Theorem.** For finite multisets of these cores, the value of I at x=2^b alone determines the multiset iff b>=2, for integers b. For any two distinct integers b,c, the pair of exact values at 2^b and 2^c determines the multiset, with no upper bound on its size or largest d. Singleton spectators and the order of the joined cores are not observed. A fixed total vertex order can determine how many singleton spectators there were, but not the ordinal order of the cores.

## Single rational read

Write e=d−1+b. A factor is 1+2^e. If e=0 it is 2; if e=−t<0 it is 2^(−t)(1+2^t); and for e=t>0 it is the odd integer 1+2^t. Positive odd factors have independent multiplicative generators indexed by t!=3, with 1+2³=(1+2)². This is exactly S89: the largest differing exponent has a primitive prime of order twice that exponent unless it is 3; replace 9 by 3² first.

Hence the complete single-read invariant is the dyadic valuation (number of e=0 factors minus total absolute negative exponent), and the total multiplicities at ±t for t>=2,t!=3, together with multiplicity at ±1 plus twice that at ±3. For b>=2 this is injective (no e<=1; at t=3 the doubled multiplicity is independently known). For b<=1 both e=1 and e=3 are physically allowed, yielding two copies of one core versus one of another with equal evaluation. These are real graph-polynomial collisions, not abstract polynomial fitting.

## Two distinct reads: exact cancellation proof

Suppose two finite inventories agree at b and b+h, h>=1. Put x_e equal to their signed multiplicity difference at exponent e=d−1+b, extending by zero; P(z)=sum_e x_e z^e is a Laurent polynomial. Let
 A(z)=z³+z^(−3)−2(z+z^(−1)).
The odd-factor invariants for the first read and the shifted read respectively give
 P(z)+P(z^(−1))=2x_0+u A(z),
 z^h P(z)+z^(−h) P(z^(−1))=2x_(−h)+v A(z),
for integers u,v (the differences in aggregate absolute-exponent-three multiplicities). The dyadic valuation constraints are
 L(P)=L(z^h P)=0, L(P)=x_0+sum_{e<0}e x_e.
Elimination gives
 (z^h−z^(−h))P(z)=2x_(−h)−2x_0 z^(−h)+(v−u z^(−h))A(z).       (1)

If h is odd, substitution z=1 and z=−1 gives x_(−h)=−u, x_0=−v. For odd h>=3, (1) at z^h=1 implies (v−u)(A(z)+2)=0; there is a root with A+2 nonzero. Indeed for h>=7 the nonzero degree-six polynomial z³(A+2) cannot vanish on all h roots, for h=3 take a primitive cubic root, and for h=5 its Laurent reduction modulo z^5−1 is nonconstant. At the negative of that root, z^h=−1 and A changes sign, so (v+u)(A−2)=0 with A−2 nonzero. Hence u=v=0, x_0=x_(−h)=0, and (1) forces P=0.

If h is even, substituting ±1 gives v=u and x_(−h)=x_0. At z^h=−1 both z and −z satisfy the constraint, so 4x_0+2uA(z)=0 for both signs. Thus x_0=0, and uA(z)=0 on every such root. For h>=8 the degree-six nonzero polynomial z³A cannot vanish on all h roots; for h=4 and h=6 direct reduction modulo z^h+1 is nonzero (put t=z²: numerator t³−2t²−2t+1). Therefore u=0 and P=0 for every even h>=4.

The remaining two gaps require the dyadic charge, not just the odd-prime factors.
- h=1: (1) simplifies to P=v(z²−1−z^(−2))−u(z+z^(−1)−z^(−3)). The two dyadic charges are v−2u and v−3u. Both zero implies u=v=0.
- h=2: (1) gives P=u A/(z²+1)=u(z−3z^(−1)+z^(−3)). The second dyadic charge L(z²P)=−u, hence u=0.

In all cases P=0, proving the claimed two-read reconstruction. These are physical core inventory results because each factor is the exact I-polynomial of a named tournament. They do not claim that two evaluations recover an arbitrary tournament packing polynomial.

## Exact finite check and transfer lenses

Build an integer column per d in 1..60. In the row for dyadic charge place 1 if e=0, e if e<0, zero otherwise. In row |e| place one, except e=±3 contributes two to row 1. Stack the matrices at b and b+h. All 330 cases b=−20..1, h=1..15 have full column rank over the prime field with 1,000,003 elements, proving rational independence in that finite bank; the algebra above covers all finite supports and gaps.

- [Pair-gate Hilbert/Tutte evaluation](https://github.com/eliottcassidy2000/math/commit/c7aa2162130bc9b8be88b238de2b74b4df397372): a special scalar read can distinguish structural fibers only when the factorization is physically supplied.
- [Next folded mark loses central shore](https://github.com/eliottcassidy2000/math/commit/86f962be73db75eafd30c538308904d948ab0ffd): two coordinates are not automatically independent; the two small exceptional gaps here need a separate charge.
- [Moore outside graph two-packet anchor reconstruction](https://github.com/eliottcassidy2000/math/commit/9d05818647827401791c3627fe52ccf9c95c4129): preserve the two shores before concluding an inverse.
- [Peer exact multivariate defect ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/bd19f1aca4724fa8605037abdd6cd167b8b5e8b8) concerns broader physical tournaments, not this restricted multiplicative alphabet.
- [Atlas marked path/jet comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) distinguishes scalar equality from saturation.

Next: characterize the two-read fibers when the core alphabet also includes nontrivial disjoint-cycle pack weights or genuine strong fused components. No unrestricted spectrum theorem or proof of Chan–Pak.
