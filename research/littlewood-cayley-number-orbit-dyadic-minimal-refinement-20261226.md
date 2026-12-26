# Cayley number portraits: exact projective D4 orbit census and minimal dyadic repair (archive pass 692)

Source [Kind-Pasteur S116j](https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6), portraits of 0 through 42. We replace several numerical echoes by a literal finite-modulus group action, including where the naive operation is undefined. Put Q(x)=(1+x)/(1-x), N(x)=-x on the projective line. Q²(x)=-1/x, Q⁴=1 and NQN=Q^-1. Write D4 for the order-eight group they generate.

## 1. Rational numbers and two genuine integer connections

On P¹(Q), the orbit {0,1,-1,infinity} is the only exceptional orbit: a nontrivial rotation fixes precisely x²=-1; two of the reflections fix 0,infinity or ±1; the other two require sqrt(2). No other rational stabilizer exists. A positive integer n>=2 has positive orbit members n,1/n,(n+1)/(n-1),(n-1)/(n+1). A second integer can occur only if n-1 divides 2, i.e. n=2 or3. Thus 2 and3 are the unique distinct integers >=2 sharing an actual D4 orbit, while every n>=4 has an eight-point orbit disjoint from all other such integer portraits. This is a genuine sense in which the doubling and triangle seeds are paired.

The Cayley sum 1/a (+) 1/b=1/c for a,b>1 means (ab+1)/(a+b)=c. The integer condition is exactly (a-c)(b-c)=c²-1; all solutions have a,b>c and arise from positive divisor pairs of c²-1. At c=7, the divisor pairs of 48 give (8,55),(9,31),(10,23),(11,19),(13,15), of which only (11,19) consist of two primes. Over prime endpoints a<=b<=42 with prime c the complete triple list is
 (3,5;2),(5,7;3),(7,17;5),(11,19;7),(17,31;11),(19,41;13),(29,41;17).
This proves the source's 11/19→7 echo and gives its tiny finite neighbors; no prime infinitude assertion follows.

Other straightforward corrections: 1/3 (+) 1/3 =3/5 is the address of 4, not 5. The Cayley-Dickson octahedron has 12 edges, not 8. The exact product over primes through 19 is 21 (as in the archive), but that arithmetic identity does not establish a forbidden Hamilton count. Even H=42 is excluded by Rédei parity without geometric analogy.

## 2. Full orbit count at every odd modulus

Let M>1 odd and P=P¹(Z/M) be primitive pairs modulo unit scaling. By CRT its size is L=M product_{p|M}(1+1/p). Let w=omega(M) count distinct primes. Define I_- =1 if every p|M is 1 mod4, zero otherwise; I_2=1 if every p|M is 1 or7 mod8, zero otherwise. The numbers of D4 orbits are exactly

 size 2: 2^(w-1) I_-,
 size 4: 2^(w-1)(1+I_2),
 size 8: [L-2^w I_--2^(w+1)(1+I_2)]/8.

Proof: the matrices of both generators have unit determinant up to sign/factor2 at every odd modulus, so act on P. Work prime-power by prime-power. Every rotation fixed point satisfies x²=-1 and is fixed by all rotations; Q² has no extra fixed points. Each has exactly two lifts iff -1 is a square mod p, by simple-root lifting. The N and Q²N reflections each have exactly two fixed points (0,infinity and ±1 respectively). The QN and Q³N reflections fix x=-1±sqrt(2) and x=1±sqrt(2) respectively, two simple lifts iff 2 is a square mod p. Different reflections cannot share a fixed point because their product is a nontrivial rotation; no rotation-fixed point is reflection-fixed because Q acts trivially on it but N does not. These facts hold locally and hence globally. Taking CRT products, there are 2^w I_- rotation-fixed points; each first-type reflection has 2^w fixed points, each second-type has 2^w I_2, disjoint. Stabilizers are C4, reflection C2, or trivial, giving the orbit count. The two tests are local at EVERY prime factor, not Jacobi-symbol aggregates. For example M=21 has no rotation-fixed point and only the two first reflections, hence two size-four and three size-eight orbits; cancellation of two nonsquare characters cannot add a spurious special orbit.

## 3. At powers of two, the naive projective quotient is not an action

The Q matrix has determinant -2, so on P¹(Z/2^k) direct reduction is undefined at primitive pairs with both coordinates odd. One cannot fix this simply by pretending cancellation is always well-defined. We instead refine the actual congruence partition of P¹(Q_2).

Use two mixed charts E(x): (x:1) with x even and I(y): (1:y) with y even. Keep the even coordinate modulo 2^k. For the both-odd chart U(x): (x:1), x odd, keep x modulo 2^(k+1), *one additional bit*. There are 2^k mixed cells in total and 2^k odd cells. Denote the resulting finite cell set by Y_k (2^(k+1) cells).

The exact D4 action is well-defined:
- Q(E(x)) is U((1+x)/(1-x)), Q(I(y)) is U((1+y)/(y-1)), with odd unit denominators. Each map increases the 2-adic valuation of a difference by exactly one, so gives a bijection of each mixed chart onto one of the two odd mod4 charts at precision k+1.
- For U(x) with x=1 mod4, Q gives I(((1-x)/2)/((1+x)/2)); with x=3 mod4 it gives E(((1+x)/2)/((1-x)/2)). The divided denominator is a unit and the new even coordinate is retained modulo 2^k.
- N negates the scalar coordinate in each chart. The identities Q⁴=1 and NQN=Q^-1 follow from the underlying rational functions, so no arbitrary patch is being used.

**Minimality.** The original uniform-precision partition P_k has mixed charts at depth k and odd chart at depth k. In the inverse odd branches above, the valuation of a difference decreases by exactly one. Each old odd cell therefore maps onto two different mixed depth-k cells; any Q-invariant refinement of P_k must split each such odd cell into both parity lifts at depth k+1. The mixed cells need no additional split, and the constructed Y_k is invariant. Therefore Y_k is exactly the coarsest D4-invariant refinement of P_k, obtained by adding 2^(k-1) cells (one bit only on the odd sector). This is a concrete minimal repair of the undefined modular operation. There is no free global bit assumption.

## 4. Dyadic and joint orbit census

Q never fixes a cell of Y_k since it exchanges odd and mixed types. Q² exchanges the two mixed charts and the two odd mod4 classes, so has no fixed point. QN and Q³N likewise exchange sectors, with none fixed. N fixes only mixed chart cells with 2x=0 mod2^k (or 2y=0); Q²N fixes only odd chart cells solving x²=1 mod2^(k+1). Both counts equal r_k=2 for k=1 and 4 for k>=2. Their fixed sets are disjoint.

Hence Y_1 consists of one four-orbit; for k>=2 there are exactly two four-orbits and 2^(k-2)-1 eight-orbits. There are no two-orbits. The parity refinement restores the action but does not pretend the lost roots of -1 exist at 2.

Combining Y_k with an odd-modulus P via the diagonal CRT action, only the reflection stabilizers N and Q²N can survive the dyadic coordinate. Each has r_k*2^w fixed product points, independently. Thus the composite repaired cell set has
 size4 orbits = r_k 2^(w-1),
 size8 orbits = [2^(k+1)L-2 r_k 2^w]/8,
 size2 orbits =0.
For M=1 use L=1,w=0, which recovers the standalone dyadic formula. This is an exact joint orbit census, retaining the same group element across prime factors rather than multiplying independent orbit counts.

## 5. Replay

Enumerated Y_k at every k=1..12, verifying the group relations on every cell and the orbit decompositions, and P¹(Z/p^e) for p=3,5,7,11,13,17,19,23,29,31, e<=3 with p^e<=4000. Total 24,456 named cells checked. Direct generators followed the formulas above; normalize an odd-prime pair (a,b) by b inverse if b is a unit, otherwise by a inverse, and enumerate the two disjoint canonical charts (x:1), x arbitrary, and (1:y), y divisible by p. Examples of size2/4/8 counts:
 p=5,e=1: (1,1,0); p=7,e=3: (0,2,48); p=17,e=1: (1,2,1).
 At dyadic k=12: (0,2,1023). Composite formulas follow from the exact stabilizer intersection proof and do not require a separate enumeration.

## Archive lenses

- [Projective switching chart](https://github.com/eliottcassidy2000/math/commit/e4301dff8140d3547689564475b3523b0880c558) removes a gauge without losing the return sign. Here unit-scaling is the gauge, and the variable-depth odd chart retains exactly the missing bit.
- [Cayley prime telescope to 21](https://github.com/eliottcassidy2000/math/blob/4a490d1eb14a2bef1d571e09452600fbedff78b4/04-computation/prime_telescope_21.py) is an exact rational product; our factor-pair hyperbolic sum and D4 counts delimit which numerical connections have actual algebraic carriers.
- [Marked Clebsch–Bruhat residual carriers](https://github.com/eliottcassidy2000/math/blob/4a490d1eb14a2bef1d571e09452600fbedff78b4/05-knowledge/hypotheses/HYP-2891-lrc14-clebsch-bruhat-residual-carriers.md) distinguish physical residual cells from nominal discrete symmetries. The exact minimal refinement here is a local finite quotient of a projective action, not an unrestricted LRC statement.
- The peer's [four-row signed-owner repair](https://github.com/eliottcassidy2000/each-problem/commit/7c5d2d7fafa136d2445df0d7633d55d973dff5ff) also distinguishes a missing physical sign from an abstract valid cycle. Our extra dyadic bit is an exact obstruction/repair in its own projective carrier.

Next: can this variable-depth Cayley observer also be made compatible with modular multiplication and the two signed Collatz rails, or do they demand growing refinements at incompatible primes? No assertion of Collatz convergence, prime distribution, or a proof of the two forbidden Hamilton values by curvature.
