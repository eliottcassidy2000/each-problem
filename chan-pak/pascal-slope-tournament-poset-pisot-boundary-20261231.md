# Pascal-slope tournament posets and the exact Pisot boundary

Transfer of [mac-mini June 14 S1](https://github.com/eliottcassidy2000/math/blob/369f18ab81c70a03660130593c6c432d2a08562e/07-reflections/the-pascal-slope-d-family-and-its-pisot-towers.md), OPEN-Q-098: construct a canonical tournament realization of the Pascal slope family for every d≥3 and correct the assertion that all dominant constants in the family are Pisot numbers.

Use length n (the historical one-indexed row number is n+1) and let
\[
F_d(z)=\sum_{n\ge0}a_d(n)z^n=(1-z-z^d)^{-1},
\quad
a_d(n)=\sum_{k\ge0}\binom{n-(d-1)k}{k}.
\]
When d=1 the two tile types of length one are distinguished. For d≥2 these are ordinary ordered tilings by lengths 1,d.

## 1. A literal gap-d family of tournaments, its poset and all Hamilton reads

For d≥3, take a transitive d-site tournament on 1,...,d and reverse its single long arc, so d→1. Call this strong tournament R_d. It is strong since the remaining ascending consecutive arcs together with the return arc give a spanning directed cycle; reversing vertex order identifies it with its converse.

On n named increasing sites choose any set of starts in {1,...,n−d+1}, separated by at least d. For each start reverse the arc between the first and last sites of its d-site interval. Exactly the chosen intervals are the nonsingleton strong components; every other site is a singleton and all cross-component arcs point in the linear order. Thus the ordered SCC-size word is precisely the original tiling composition into 1,d. SCC order and sizes are intrinsic to the tournament, so distinct tile words give different **unlabelled** tournaments, not simply distinct embeddings. This makes a_d(n) the number of unlabelled boards in a natural gap-d family.

The canonical named representatives form an induced subgraph of the labeled single-arc flip cube: edges are adding/deleting one allowed start. The inclusion poset of start sets is the face poset of the independence complex of the (d−1)-st power of a path on n−d+1 sites (when n<d the only word is the all-singleton word). Its rank-k count is precisely binom(n−(d−1)k,k): after subtracting (d−1)(j−1) from the j-th increasing start, choose k sites without further gap restrictions. This proves the Pascal diagonal as an actual ordered SCC/poset construction. It is not the entire strong-tournament metagraph; no two-vertex strong block exists, so the unmarked d=2 claim requires a different construction.

A Hamilton path in R_d either uses the increasing transitive order, or uses d→1, in which case each other site can go before d or after 1 in increasing order, freely. Hence H(R_d)=1+2^{d−2}. A Hamilton path in an ordinal sum traverses the components in order, giving the exact joint series
\[
\sum_{n,k} \#\{T:|T|=n, H(T)=(1+2^{d-2})^k\}\,u^kz^n
  =(1-z-u z^d)^{-1}.
\]
This reads actual Hamilton values from a poset rank; it is not Chan–Pak surjectivity onto the odd integers.

For d≥4 the score classes of R_d have size at most two: the repeated extreme scores are d−2 and 1, with all interior scores distinct (for d=4 only the two pairs occur). An automorphism cannot transpose a pair inside a score class without reversing its arc, hence each site is fixed. At d=3 the block is C3 and has three rotations. Because distinct SCCs cannot be permuted, the complete automorphism order of a k-block board is 1 for d≥4 and 3^k for d=3; each unlabelled class has n! or n!/3^k labelings, respectively. The corresponding exponential series is obtained by replacing u with u or u/3.

Converse reverses the SCC word and each block is self-converse. Thus an unlabelled board is self-converse iff the word is a palindrome, with exact GF
\[
\frac{1+z+u z^d}{1-z^2-u^2 z^{2d}},
\]
marking the total number of long blocks by u. Arbitrary matched outer blocks and one optional central block give this expression. This is a real cycle/SCC symmetry, not simply an equality of rank counts.

## 2. Exact number of modes outside and on the unit circle

Let P_d(x)=x^d−x^{d−1}−1. It has exactly
\[
1+2\lfloor d/6\rfloor \quad\text{roots outside } |x|=1,
\]
and exactly two on that circle if d≡5 mod6, zero otherwise. The boundary roots are e^{±iπ/3}. All roots simple. The positive root λ>1 is the unique one of greatest modulus.

For d=1 this is immediate. For d≥2 vary the positive parameter c in P_{d,c}(x)=x^{d−1}(x−1)−c from 0 to 1. For small c>0 the root near 1 moves outside and the other d−1 roots near 0 are inside. Critical points are 0 and (d−1)/d (for d=2 only the latter); neither has positive x^{d−1}(x−1), so for c>0 the roots are simple and continue locally. Crossing at e^{iθ} with 0<θ<π requires c=2 sin(θ/2) and phase
\[
(d-\tfrac12)\theta+\tfrac\pi2=2\pi k.
\]
The negative real point −1 cannot cross for c≤1 because |−1−1|=2. During 0<c<1 we have θ<π/3, giving exactly the positive integers k with 6k<d+1, i.e. k=1,...,floor(d/6). Equality c=1 occurs precisely when d+1 is divisible by six. All crossings point outward: for w=x−1, on |x|=1,
\[
\frac{d\log|x|}{d\log c}
=\operatorname{Re}\frac{w}{1+dw}
=\frac{(d-\tfrac12)|w|^2}{|1+dw|^2}>0.
\]
Conjugate pairs cross together, which proves the exact count. The positive root dominates by |x|^d≤|x|^{d−1}+1, and equality at maximum modulus forces x^{d−1} and x^d both positive, hence x positive.

To translate this recurrence-root result into a statement about algebraic conjugates, invoke the classical primary source [E. S. Selmer, *On the irreducibility of certain trinomials*, Math. Scand. 4 (1956), 287–302, Theorem 1 on pp. 289–290](https://gdz.sub.uni-goettingen.de/download/pdf/PPN35397434X_0004/LOG_0050.pdf#page=4), read at the actual theorem. The reciprocal polynomial is up to sign y^d+y−1. Replacing y by −y gives (up to sign) x^d−x−1 for even d and x^d+x+1 for odd d. Selmer proves the first irreducible, and the second irreducible except for x²+x+1 when d≡2 mod3, with irreducible residual factor. Therefore P_d is irreducible except for the degree-two cyclotomic factor x²−x+1 when d≡5 mod6, with irreducible residual factor. The noncyclotomic roots are exactly the algebraic conjugates of λ. Consequently λ is a Pisot number **if and only if d≤5** (d=1 is the integer 2). In particular d=6 has two more expanding conjugates; it is not a Pisot continuation. The root-count proof and this Selmer deduction are not claims of external priority.

## 3. Nearest-integer recurrence boundary, including the plastic case

Every pole of F_d is simple and has nonzero residue. The leading coefficient at λ is C_d=λ/(1+d(λ−1)). Removing C_d/(1−λ z) leaves a rational series with its poles at the reciprocals of every remaining root. Therefore the nth-root limsup of |a_d(n)−C_d λ^n| is the next largest root modulus (zero for d=1). When d≤4 the residual tends to zero. When d≥6 the limsup exceeds one, so the approximation fails the nearest-integer rule infinitely often with unbounded errors.

For d=5 there is a special exact formula:
\[
F_5(z)=\frac{2+z}{7(1-z+z^2)}+\frac{5+4z+z^2}{7(1-z^2-z^3)}.
\]
The second denominator is the reciprocal of x³−x−1, the plastic polynomial. It has one real root λ and two conjugate roots of modulus λ^{-1/2}<1 (the local extrema of x³−x−1 are both negative). The first numerator gives the period-six coefficient row [2,3,1,−2,−3,−1]/7 beginning at n=0. Thus the residual after subtracting the dominant term approaches that six-periodic row, and its magnitude is eventually <1/2. The exact **eventual** nearest-integer boundary is d≤5, although d=5 does not have a residual tending to zero. This distinguishes the plastic algebraic root from the full five-step recurrence.

## 4. Review and controls

A reviewer independently checked the crossing count and radial differentiation, the d=5 partial fraction, the dominant/residual argument and the actual SCC family, automorphism orders, and palindrome GF. Numerical Durand–Kerner root runs at all d=2..32 agreed with the count (31 controls; unit roots separated with tolerance 10^-8). These are not used in the proof. The irreducibility consequence is explicitly from Selmer, not a newly proved irreducibility theorem.

Historical context: [THM-1360 figurate slope ladder](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-1360-figurate-stagger-atlas-pisot-ladder-proth-mersenne-relational.md) verified the initial slopes; [Ramanujan's marked Gilbreath Padovan cycles](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/ramanujan-gilbreath-quotient-cuts-padovan-cycle-classification.md) provides a genuine circular legal-cut determinant 1−z^4−z^6, sharing the plastic root after halving lengths. The present gap-d SCC construction and partial fraction account for both the common root and the extra six-phase register, without identifying the two physical state spaces. This is an exact restricted tournament poset and spectral transition, not a proof of unrestricted Chan–Pak, Gilbreath or Collatz.
