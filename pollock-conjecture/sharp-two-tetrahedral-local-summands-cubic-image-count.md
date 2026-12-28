# Two tetrahedral summands are locally sufficient at every prime (sharp), not four

Corpus C111 (lines 44001–44400) gives the three-parent + one contracting-child p-adic construction for four tetrahedral summands, a Legendre-gap annular conditional, and links 7,21,63, the aliquot complement, and a marked geometric reset. The local Pollock gate can actually be reduced to TWO coordinates at every prime, with an exact cubic image count. This is a sharp local result, not a nonnegative integral two-summand or Pollock theorem.

Write T(t)=t(t+1)(t+2)/6 for t∈Z_p (the integer-valued polynomial extends continuously there), and set x=t+1. Then 6T(t)=f(x)=x³−x.

## Exact image count for p≥5

Let A=f(F_p). The number of ordered distinct x,y with f(x)=f(y) equals the number of solutions of x²+xy+y²=1 minus the diagonal solutions 3x²=1. Write χ for the quadratic character, with χ(0)=0.

The conic has p−χ(−3) solutions: complete the square to (2x+y)²=4−3y² and use Σ_y χ(y²−a)=−1 for a≠0. The latter identity follows by counting pairs (u,y) with (u−y)(u+y)=−a, exactly p−1 ordered pairs. The number of diagonal solutions is d=1+χ(3), either 0 or 2.

A fiber of f has 0,1,2 or 3 distinct points. It has exactly two points iff its cubic has a repeated root: the third root is then forced to lie in F_p by the absence of a quadratic coefficient. As p≥5, repeated roots are precisely the two possible critical points f'(x)=3x²−1=0; they have distinct values and no triple root. Thus the number of two-point fibers is exactly d. If B is the number of three-point fibers, double-counting distinct ordered equal-value pairs gives 2d+6B=p−χ(−3)−d. Therefore

|A|=p−d−2B=(2p+χ(−3))/3.

In particular p/2<|A|<p. Every value in A has a nonsingular preimage: a singleton fiber cannot be repeated; a two-point fiber has a simple root in addition to its double root; all three roots of a three-point fiber are simple.

## Local two-summand theorem

For any G∈F_p, A and G−A intersect because both have more than p/2 elements. Pick a∈A∩(G−A), and choose x,y with f(x)=a, f(y)=G−a and f'(x)≠0 (indeed both can be nonsingular). Lift y arbitrarily to Z_p and lift x uniquely by Hensel's lemma to f(x)=6N−f(y), using G=6N modp. Thus T(x−1)+T(y−1)=N in Z_p for every N∈Z_p. Since |A|<p and 6 is a unit, a single tetrahedral summand is NOT locally onto for any p≥5, so two is sharp there.

For p=2, set x=2u; T(x−1)=(4u³−u)/3. Solving for N is equivalent to u=4u³−3N, a strict global 2-adic contraction (factor at most 1/4). For p=3 set x=3u; T(x−1)=(9u³−u)/2 and solve u=9u³−2N by a strict global 3-adic contraction (factor at most 1/9). Thus a single summand is onto at these two primes. Combining, exactly two summands suffice simultaneously as a local bound across all finite primes, and fewer cannot.

The real nonnegative equation also has a solution in reals (one T(t) grows continuously from zero on t≥0). Neither statement implies two or even four nonnegative INTEGER summands; all the difficult height and global reconstruction issues remain.

## Finite-resolution bonus

For p≥5 and any N, there are at least |A∩(6N−A)|≥(p+2χ(−3))/3 choices of the value a, each yielding a chosen nonsingular pair modp. Vary the second coordinate freely within its residue at precision p^k and lift the first uniquely. This gives at least ((p+2χ(−3))/3)·p^(k−1) distinct ordered representations modp^k (of the shifted x,y variables).

All pairs are nonsingular at p unless N=0 modp or 243N²=4 modp: a simultaneous singularity requires x,y equal to ±a for a²=1/3, giving f(x)+f(y)∈{0,±4a/3}; squaring the nonzero case G=6N yields 243N²=4. Thus at primes not dividing N(243N²−4), every modp solution lifts with exactly p^(k−1) pairs, by Hensel at either coordinate. The generic two-summand curve is elliptic after projective completion; the critical-value exception is the exact nonlinear residue seam, not a global solution.

The result strengthens the corpus's Banach reconstruction from four to the sharp local count two, using the actual quotient of the cube-minus-line map and not a numerical coincidence. A global Pollock positive reconstruction cannot simply look for a missing finite-prime residue.
