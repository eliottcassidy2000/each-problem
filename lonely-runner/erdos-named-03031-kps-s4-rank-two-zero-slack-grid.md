# Rank-two torus grid attainment: the quadratic denominator is real

Named transfer 749, logical index 3031, [KPS S4 final receipt](https://github.com/eliottcassidy2000/math/commit/bdcc782a2d7787acc697bbcb25657378704b538e), LRCGridAttainment.lean: exact zero-slack rational witness at denominator <=2B in one-dimensional time. The earlier distinct [S4 transfer 718](https://github.com/eliottcassidy2000/each-problem/commit/9bbe81a6faf3ef2b5228db81759dd91b467ce6c6) extended the one-dimensional grid to order statistics. Here is a multidimensional rational grid with an essentially sharp rank-two bound. This is a relaxation on the full coefficient torus, not an identification with physical one-dimensional time.

## General torus certificate

Let a_i in Z^d be a finite bank spanning R^d, with |a_ij|<=B. Let theta_i be rational phases with a common denominator D. Define

    M=max_{x in (R/Z)^d} min_i ||a_i·x+theta_i||.

If M>0, there is a rational maximizer with common denominator dividing D times the absolute determinant of a (d+1)-square matrix of rows (eps_i a_i,1), eps_i∈{+1,-1}. The rows are chosen from the speed bank, may use an index twice with different signs, and must be linearly independent. In rank one this determinant is at most 2B, including a half-integer roof; in rank two it is at most 4B². General bound e.g. Hadamard (d B²+1)^((d+1)/2). Thus no slack is required when using the determinant bank.

Proof: choose a maximizing point x and integral floor m_i of every phase. In a real lift, impose the affine strip inequalities

    m_i+z <= a_i·x+theta_i <= m_i+1-z,  z>=0.

This polytope in (x,z) is compact: z<=1/2, and the row span forces x bounded by the strips. Its maximum z is the original M: every feasible point lies on the torus with that clearance. Choose an optimal vertex. Since M>0, z>=0 is inactive; the other active constraints span the (d+1)-space, and can be written (eps_i a_i,1) as rows after a common harmless change of variable sign. Multiplying RHS by D clears denominators; Cramer's rule gives the claimed common denominator. In rank two subtract one row from the other two, so the determinant is twice the oriented triangle area of three signed coefficient vectors in [-B,B]^2. The largest absolute determinant is at most 4B², since fixing two vertices gives an affine function of the third, and extrema occur with each vertex at a corner. This argument does not require any coordinates to be unshifted. If only the kth-smallest distance must exceed a positive threshold, maximize over the surviving subsets of size n-k+1; if a subset has lower row rank, keep an independent coordinate chart or restrict to the full-span case. No claim that all local maxima have a single fixed coordinate grid in rank-deficient subsets.

## Complete three-row rank-two formula

For three integer rows a,b,c of rank two, the primitive relation w=(det(b,c),det(c,a),det(a,b))/g, with g the gcd of its components, generates every integer relation. Put S=|w_1|+|w_2|+|w_3|. On the three-phase image, the sole obstruction is w·(y-theta)=0 mod1: given a lift with that integer dot product, subtract an integer vector solving the same dot product by Bezout, then the difference lies in the real column span of the coefficient matrix. Hence the full image is the primitive relation subtorus even if g>1.

At margin z the three phase representatives y lie in [z,1-z]^3, so write y_i=1/2+u_i, |u_i|<=1/2-z. The set of possible w·u is exactly [-S(1/2-z),S(1/2-z)]. Therefore

    M = 1/2 - ||w·( (1/2,1/2,1/2)-theta)|| / S.

In the unshifted problem M=1/2 when S is even, and M=(S-1)/(2S) when S is odd. The latter fraction has reduced denominator S, so every rational maximizing x must have common denominator divisible by S. If none of the w_i vanish and the distance is nonzero, each maximizing phase point is a named signed cube vertex (or its reflected vertex when the distance is 1/2); there is no phase-average assumption.

## Explicit nearly sharp denominators

For B>=2 choose a=(B,B-1), b=(-B+1,B), c=(-B,-B+2). Their signed 2-minors are 2B²-3B+2, -B, 2B²-2B+1, with gcd one because the last is 1 mod B. Thus S=4B²-4B+3 is odd. Every optimal rational x needs common denominator at least this large, and some has exactly this denominator: when g=1 the matrix has an integer left inverse (combine the 2-row adjugates by the Bezout coefficients of the minors). The two maximizing phase vertices have denominator S, and their rational x lifts have denominator dividing S. For 3 not dividing B an even closer family is a=(B-3,-B), b=(B,-B+1), c=(B,B). Its minors are B(2B-1), -B(2B-3), 4B-3, of gcd gcd(B,3)=1, giving S=4B²-3. If 3|B and 5 does not divide B, replace 3 by 5, the minors become B(2B-1), -B(2B-5), 6B-5, with gcd gcd(B,5)=1 and S=4B²-5. These demonstrate asymptotic sharpness for all B, and near-total saturation on two infinite subclasses. No assertion of an exact worst-case formula for every B.

## Exact finite replay

For B=1..12 enumerate all triples of distinct nonzero integer coefficient vectors modulo individual sign, max norm<=B; there are 2B(B+1) representatives. For each rank-two triple compute primitive minors, maximize odd S, and record the witness. 11,608,480 triple tests. For the twelve selected witnesses perform a literal grid scan of (x_num,y_num) mod S, with residues folded by min(r,S-r), 951,620 further points. All predicted maxima (S-1)/2 attained; exactly two maximizing grid points for each. The finite table lists B,S,gap to 4B², and three coefficient vectors:
```
1 3 1 [[0,1],[1,-1],[1,0]]
2 13 3 [[1,-2],[2,-2],[2,1]]
3 31 5 [[2,-3],[3,-3],[3,2]]
4 61 3 [[1,-4],[4,-3],[4,4]]
5 97 3 [[2,-5],[5,-4],[5,5]]
6 139 5 [[1,-6],[6,-5],[6,6]]
7 193 3 [[4,-7],[7,-6],[7,7]]
8 253 3 [[5,-8],[8,-7],[8,8]]
9 319 5 [[4,-9],[9,-8],[9,9]]
10 397 3 [[7,-10],[10,-9],[10,10]]
11 481 3 [[8,-11],[11,-10],[11,11]]
12 571 5 [[7,-12],[12,-11],[12,12]]
```
This verifies sample near-sharp cases, not a full enumeration of all real maxima independently of the relation proof.

## Archive bridges

- [Residual positive-tie facial descent](https://github.com/eliottcassidy2000/math/commit/920b5bf58a3b1d7ffc2993226c2ab9daec25b35c): retain the exposed feasible face until an actual lift is available; here choose a vertex on the optimal face, not an arbitrary approximate witness.
- [Rational polygon parity](https://github.com/eliottcassidy2000/math/commit/8b9f00e407e524ee4e27b807d8357ccd87dea6cb): the actual rational coefficient vectors control a finite moment cancellation; here signed triangle determinants bound the exact witness height.
- [Diamond determinant stability](https://github.com/eliottcassidy2000/math/commit/dfb3384e26195807195b2a427d8411698366040d): the determinant separates a named rank/shape statistic from exact finite recovery; here the geometric determinant bound must be supplemented by primitive minors for sharp denominators.
This rank-two relaxation is complementary to the physical pair-resonance/affine-ray gates in [Littlewood's short-relation atlas](https://github.com/eliottcassidy2000/each-problem/commit/bd6654c0acad9ddd149f443254d20654477ba2f0). It certifies a point on the full torus, not that a particular integer time line intersects the same maximizing phase region. Neither unrestricted LRC nor the surviving affine-ray caps follow.
