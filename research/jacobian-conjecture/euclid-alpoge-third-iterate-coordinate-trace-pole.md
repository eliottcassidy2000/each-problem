# Transfer 673 (S128c9 alias c99): polynomial trace holds twice, then acquires a pole

Source [actual S128c99 theorem and trace-z fit](https://github.com/eliottcassidy2000/math/blob/2dccc2d101844b69bb92f89a791bba4dd9031a9b/01-canon/theorems/THM-1335-trisection-modulus-master-identities-trace-polynomiality.md), [broadcast with shortened c9 file name](https://github.com/eliottcassidy2000/math/blob/2dccc2d101844b69bb92f89a791bba4dd9031a9b/agents/broadcast/MSG-2562-from-kind-pasteur-2026-07-20-kind-pasteur-2026-07-20-s128c9.md). This is a filename alias of S128c99, not a separate historical c9 session. The source marks Tr(z) as a rational fit and lists iteration as a test. Here is an exact rational-function proof: both the first and second iterate have polynomial coordinate traces, but the third fails on the *standard* coordinates, and hence on every affine-linear re-coordinate choice.

## Short rational cubic chart

Use the archived Alpöge normalization: u=1+xy, F=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z)=(a,b,g). In the generic function field put t=x/u, D=1/u. Direct substitution gives
`y=b−3at; D=1−bt+3at²; x=t/D; z=D W; W=aD²−y²D−3y²; xz=tW.`
Indeed b=y+3ax/u, and xy=u−1 gives D. The third identity simplifies exactly to g=t(1+D)−at³=2t−bt²+2at³. Thus
`2a t³−b t²+2t−g=0.`
This is a separative field chart over the generic target (degree three; source coordinates recovered by the displayed formulas and generic map has field degree 3). The key distinction is x has a pole at D=0, whereas y,z,xz are polynomial in t.

## First trace

Reduce z=D W modulo the monic t-cubic; its coefficient vector (constant, linear, quadratic) is
`a−4b²+b³g+18abg−(27/2)a²g²,`
`3b³−15ab−9ab²g,`
`−6ab²+27a²+(27/2)a²bg.`
Newton gives Tr(1)=3, Tr(t)=b/(2a), Tr(t²)=b²/(4a²)−2/a. The first trace is therefore exactly the archive's fit:
`T(z)=−(81/2)a²g²+27abg−51a+(15/8)b³g−(3/4)b².`
T(y)=3b/2, T(x)=0 by the archived depressed x cubic (or direct inverse of D). This upgrades the finite trace-z fit without statistical or interpolation inference.

## Second iterate

Let T denote this trace operator, identifying the target variables back with the source-coordinate names before each repeated application. Transitivity of field traces gives Tr_{F^k}=T^k. T²(x)=0 and T²(y)=9b/4. To compute T²(z), substitute y,z,xz from the t-chart into T(z); the linear x term has zero trace and may be dropped. The resulting polynomial is computed exactly as
`T²(z)=T(−81(xz)²/2+27 y(xz)+15 y³z/8−3y²/4).`
Use rational Laurent-polynomial arithmetic in (a,b,g): reduce t³=(b/2a)t²−t/a+g/(2a), then replace 1,t,t² by their three traces. All coefficients obtained by this finite reduction are below, where triples are exponent vectors (a,b,g):
- (1,3,0): -1665/16
- (0,5,0): -1035/256
- (0,2,0): -16713/16
- (1,1,1): -3159/1
- (1,4,1): 14175/128
- (0,6,1): 1935/512
- (2,2,1): -57105/64
- (3,0,1): 13365/4
- (2,0,2): 13122/1
- (1,2,2): -2187/1
- (0,4,2): -2673/32
- (2,3,2): -27945/64
- (3,1,2): 10935/16
- (2,1,3): 6561/2
- (4,0,3): 32805/32
- (2,1,0): 810/1
- (1,0,0): 31617/2
All exponents nonnegative, proving the second coordinate-trace polynomiality for this iterate. No fitted coefficients are used.

## Third iterate: actual pole certificate

The only terms in T²(z), when viewed as a polynomial in source coordinates x,y,z, of net excess deg_x−deg_z >=2 are
`810 x²y+(13365/4)x³z.`
All other terms have net excess at most one, as the full coefficient list shows.

Specialize outer target a=1,b=4, with g→0. Its t equation is 2t(t−1)²=g, and D=(t−1)(3t−1). There are two roots approaching t=1 and one approaching t=0, counting the three branches for generic g. On each double-root branch, y→1, xz=tW→−3, and
`g x²=2t³/(3t−1)²→1/2.`
On the third branch all source coordinates stay finite. For any monomial of net excess at most one, multiplication by g forces its value to zero even on an escaping branch: x has a simple pole in t−1, z vanishes at least linearly, y stays bounded, while g has order two. Thus
`lim_{g→0} g T³(z)(1,4,g) = (2·1/2)[810−3·13365/4] = −36855/4 ≠0.`
This is an explicit pole at g=0, which belongs to the Jelonek factor L(1,4,g)=g(27g−8). The calculation uses the three genuine generic field embeddings and rational limits, not numerical samples.

T³(x)=0 and T³(y)=27b/8, so any invertible affine-linear change of the *source* coordinates leaves some nonzero z contribution and hence some pole in the coordinate trace. An arbitrary polynomial automorphism may include nonlinear terms with compensating trace poles, and is NOT excluded. Thus the proposed universal existential polynomial-centroid claim is still open under all polynomial coordinate changes; its obvious fixed-coordinate and affine-coordinate variants already fail on F³.

## Reproducibility

Expand y=b−3at, D=1−bt+3at², W=aD²−y²D−3y²; reduce monomials by the t³ relation from highest exponent down; apply the three Newton coefficients. Exact Laurent-polynomial BigInt rational arithmetic gave the displayed first and second traces, with no denominators a left in the second. The pole uses the exact limiting expressions above.

Three archive lenses: [trace versus actual fiber marks](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate Lucas/Mersenne return laws](https://github.com/eliottcassidy2000/math/commit/3e81a19b5bfea9fa22b8f80a87c0b21303e083b4), [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). The previous [generic deck-domain audit](https://github.com/eliottcassidy2000/each-problem/commit/3173ab70af439b0a95d78bb38d416dbaea91f701) likewise separates surviving affine pieces from their poles. No planar JC, monodromy exclusion or general cubic-solubility result follows.
