# Cayley successor group: an exact CRT obstruction first visible on triples

Archive transfer 752/5413, index 488: [Kind-Pasteur S116n25](https://github.com/eliottcassidy2000/math/commit/32619a6540e4136b32d1a0aee291a76228c314bf). The archived Cayley telescope says Q(x)=(1+x)/(1-x), Q^4=id, and uses the addresses (n-1)/(n+1). Correct: the Cayley map is a projective order-four transformation, not a successor action. Here is an exact arithmetic enlargement, with a finite obstruction to independently choosing local signs.

## The two-generator group

Let T(x)=x+1, Q represented by [[1,1],[-1,1]], and S=Q² projectively represented by [[0,1],[-1,0]]. Then
D=S^{-1} T Q T = diag(1,2) projectively.
Indeed TQ=[[0,2],[-1,1]], S^{-1}TQ=[[1,-1],[0,2]], and right multiplication by T removes the -1. Thus Q and T generate S,T,D, and conversely Q is recovered from them. T,S generate SL₂(Z) projectively. Every positive-determinant matrix over Z[1/2] of invertible determinant is, after multiplication by a power of 2, an integral matrix of determinant 2^k; its integral Smith form has diagonal entries powers of 2. The left and right unimodular changes can be chosen positive determinant (if both negative, multiply both by the same diagonal reflection commuting with the Smith diagonal). Hence the generated group is exactly the projective image of GL₂(Z[1/2]) with positive determinant. In particular its determinants are positive powers of 2 modulo scalar squares.

This is more than the Q⁴ loop, but not a forced successor trajectory. All rational points are one orbit. In fact they admit word length O(log H), H=max(|a|,|b|,2) for reduced a/b. If negative, S makes it positive. For positive coprime coordinates, halve an even coordinate using D or D^{-1}; if both are odd and unequal, subtract the smaller from the larger via T^{-1} or its S-conjugate and halve the new even coordinate. The product of the two positive coordinates decreases by a factor at least two each round; equality of coordinates means both are 1. This produces a finite word of bounded cost per round. Conversely each generator and inverse multiplies primitive height by at most 2 (clearing denominators for Q^{-1} only uses its integral adjugate); orbit diameter from 1 to height H is Θ(log H). This statement allows freely chosen inverse operations and does not imply Collatz convergence.

## Reduction modulo any odd n

Put R=Z/nZ, G=PGL₂(R)=GL₂(R)/R^×, r=number of distinct prime factors, and let [u] denote a unit square class. The reduction of the telescope group is exactly
G₂={g : [det g] ∈ <[2]>}.
Necessity follows from generator determinants. Sufficiency: T and S generate the image of SL₂(R). To see this directly, for a unimodular column (a,c), CRT gives a t with a+tc a unit (choose t avoiding the unique forbidden residue whenever c is nonzero modulo a prime). Elementary row operations make the first column (u,0). Unit diagonal diag(u,u^{-1}) is a product of elementary transvections, e.g. E12(u) E21(-u^{-1}) E12(u)=[[0,u],[-u^{-1},0]]. All elementary entries lift to integers. Multiplying by D or the identity adjusts the allowed determinant class, then scaling by a unit square root makes determinant one.

Each odd prime power has two unit square classes, so the index is 2^(r-ε), where ε=0 if every prime divisor is 1 or 7 mod 8, and ε=1 otherwise. This is exactly the quadratic-residue test for 2, not a statement about prime distribution.

## First obstruction: the ordered triple

PGL₂(R) acts simply transitively on ordered triples of projective points whose pairwise determinants are units. For a proof, take representatives of the first two points as a basis, then the third has two unit coordinates; rescale the basis to make the third (1,1). Fixing these three forces a scalar. In particular G₂ acts transitively on distant ordered pairs (one can adjust determinant by a diagonal unit in their stabilizer), but an ordered distant triple carries a real invariant
  Δ(v₁,v₂,v₃) = det(v₁,v₂) det(v₂,v₃) det(v₃,v₁)
in R^×/(R^×² <2>).
Changing any representative multiplies Δ by a square. Changing the triple by a matrix multiplies Δ by det(g)^3, the same square class as det(g). Simply transitive action proves this register is complete: exactly 2^(r-ε) triple orbits. Prime-power precision adds no new bit; every extra distinct prime adds a bit, apart from the single globally shared doubling bit.

For n=21, the 3-slot can change its sign but the 7-slot cannot. For n=15, both 3 and 5 slots can change, but only together: the product of their signs is invariant. For n=105 there are four orbits. For a Fermat prime greater than 5, the prime is 1 mod 8 so there are two triple orbits (not an exclusion of further Fermat primes). For the first Sylvester primes 3,7,43 the signs are respectively nonresidue, residue, nonresidue, so n=903 has four orbits. The archive's 42/43 opening has a literal effect only after these marked slots are specified.

## Exact replay
BFS multiplied matrices on the left by T and Q; each representative was normalized to the lexicographically least matrix among all unit scalar multiples. Each observed size agreed with |PGL₂(R)|/index = n³ ∏_{p|n}(1-p^-2)/index.
```
[[3,24,1],[5,120,1],[7,168,2],[9,648,1],[11,1320,1],[13,2184,1],[15,1440,2],[17,2448,2],[21,4032,2],[25,15000,1],[27,17496,1],[33,15840,2],[35,20160,2],[45,38880,2],[63,108864,2],[105,241920,4]]
```
Columns: modulus, generated group size, index. The proof, not the census, gives all odd moduli.

Archive lenses: [skew-Sylvester gate and doubling](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/01-canon/theorems/THM-4900-gate-and-doubling-in-the-marked-resolvent-golden-towers-and-tower-ocf.md) separates rank from successor; [recursive Sylvester attractor](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/07-reflections/the-recursive-mindset-phi6-iteration-is-sylvester-the-observers-one-is-the-apex-egyptian-fraction-opus-20260630.md) suggests keeping the +1 rather than equating it with Q; [independent count factors via Cayley transform](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/05-knowledge/results/lovasz_switch_count_factors_fourier_damping_20261210.md) keeps the actual marked generator. The peer's two-shell Collatz transfer separates mechanical floor words from sheet histories: the present CRT obstruction is an exact analogue of keeping labels, not a claim about the physical trajectories.

Scope: elementary projective group and finite orbit classification. No Fermat, Collatz, or automatic halting theorem follows.
