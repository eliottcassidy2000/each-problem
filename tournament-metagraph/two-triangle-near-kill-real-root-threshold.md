# A one-integer real-root threshold for the two-triangle near-kill kernel

Use [Littlewood's rank-two deletion kernel](https://github.com/eliottcassidy2000/each-problem/commit/79d3b3b59afa96ab738a90cca84c19ec21b8ccd6). After deleting the marked vertex, there are exactly two disjoint odd cycles (hence homogeneous triangles) in an ordinal word of triangles and spectators. Let C,B,A count through-root odd cycles that avoid respectively zero, one, two of the old triangles. The independence polynomial is

    I(x)=(1+x)^2(1+A x)+x[C+B(1+x)].

If A=0 or C=0, the polynomial is always real-rooted. Otherwise, set
    L(B,A)= max_(s>=0) [B s+s^2/(1+s)-A s^2].
Then I is real-rooted exactly when C<L(B,A) (strict inequality for the integer counts). If B=0, L=0. If B>0, this maximum is unique and lies strictly between U-1 and U, where U=(B+1)^2/(4A). Thus at most **one** integer C needs an exact check: C=floor(U) when U is nonintegral. All integer C<=U-1 pass, all C>=U fail. The precise maximum, rather than the envelope alone, is the test in that last bin.

## Proof

For A=0, use Littlewood's quadratic discriminant. For C=0 factor out 1+x; the remaining quadratic has discriminant (A+B+1)^2-4A>=0. Suppose A,C>0. There are no positive roots (all coefficients positive) and -1 is not a root. On -1<x<0 put t=-x. The equation is

    A = 1/t - B/(1-t) - C/(1-t)^2.

The right side strictly decreases from positive to negative infinity, giving exactly one root. On x=-1-s with s>0, division by 1+s gives

    I(-1-s)/(1+s) = B s+s^2/(1+s)-A s^2-C.

The function before subtracting C is strictly concave for s>0: its second derivative is 2/(1+s)^3-2A<0. It starts at zero and tends to negative infinity; the derivative at zero is B. For B=0 it never reaches positive C. Otherwise the stationary point solves 2A s=B+1-1/(1+s)^2. The sign of the maximum above C gives zero or two roots on x<-1. Equality is impossible with integer coefficients: a repeated root of a rational cubic is rational, and in an integer polynomial with constant term 1 any nonzero rational root has numerator +/-1 in lowest terms. A rational root less than -1 therefore cannot occur. Rewrite the maximand as (B+1)s-A s^2-1+1/(1+s). The parabolic maximum is U, and evaluating at its positive maximizer (B+1)/(2A) gives the lower bound U-1. For a tighter optional bracket, the maximizing s lies between B/(2A) and (B+1)/(2A), so the excess over U-1 lies between 2A/(2A+B+1) and 2A/(2A+B).

## Same length and triangle marks, opposite signs at every length

Place both triangles at the end. Encode spectators by 1 for v->s and 0 for s->v. Let F be the binary value of this word, e its final bit, X=(3F+e)/2. Put r_i=number of outneighbors of v in triangle i, s_i=3-r_i and m_i=1 if 0<r_i<3, zero otherwise. Then

    A = (sum_(i<j, bit_i=1, bit_j=0) 2^(j-i-1) + count(adjacent 10))/2,
    B = (s_1+s_2)X+m_1+m_2,
    C = s_2(9X-6e+5r_1).

For A, use the spectator transfer: at +1 any intervening position can be used or skipped; at -1 an intervening spectator annihilates the product so only adjacent 10 contributes. The open-prefix evaluations after the spectator word are (F,-e). At +1 a triangle has local (A_B,B_B,C_B,D_B)=(9,3r_i,3s_i,2m_i); at -1 it has (-3,-r_i,-s_i,0). Apply the two updates, then subtract the two avoidance counts to get C and combine single visits for B. In particular 2A<=F (for each starting 1, its total even contribution to the doubled count is at most its binary place value).

Fix (r_1,r_2)=(2,2). For any a>=2, both words below have a+1 spectators, so the same board order and identical triangle marks. In the first, 1^a 0, writing S=2^a gives A=S/2, X=3(S-1), B=6S-4, C=27S-17; C>U, so it fails. In the second, 10 1^(a-1), one has A=1, X=9*2^(a-2)-1>=8, B=2X+2, C=9X+4; now U-1>C, so it passes. Thus adding arbitrarily many spectators does not force either outcome even with both triangle contacts fixed and the triangles contiguous on the same side.

The exact BigInt replay checked 14,753 parameter triples near the rounding boundary and all 16,352 suffix placements with one to nine spectators and all triangle marks. These special families are unbounded constructions within the two-triangle near-kill stratum, not a general tournament real-rootedness classification.

Three archive parallels: [matroid rank-six threshold](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/z123_exact_rank_threshold_20261127/README.md) keeps real-root failure distinct from failures of coefficient inequalities; [continuous dimension near five](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/five_thresholds_hoffman_singleton_20261124/README.md) uses a continuous extremum to isolate the integer competition; [deadline compression](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/weil-gilbreath-deadline-sharp-compression-and-monge.md) uses a single concave profile rather than a general search over menu boundaries.