# Pass 254 — simultaneous 2, 3, 3/2 ratio prices form a triangular lattice

Source final-index3965, July17 death-star S38, [THM-944](https://github.com/eliottcassidy2000/math/commit/dbb2952a8e6e88ed84a0bb95f5ffd466866ce394). The archived count bounds doubling pairs by n-1 and confines those pairs in its named dense-core stratum. The [all-ratio pair price](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) supplies exact continuous weights for ratios 2,3,3/2; these families cannot spend their independent n-1 budgets simultaneously.

## Exact geometric reduction

In any finite set of n distinct positive integers, write each v=2^x 3^y u with gcd(u,6)=1. For a fixed u, the edges of ratios 2,3,3/2 are respectively the unit moves (1,0),(0,1),(-1,1) on a finite triangular lattice subset. Different u have no such edges. Translate their exponent sets far apart in the same integer plane; no edge is lost, and thus a bound for n plane points bounds any integer board. Every finite nonnegative exponent set itself is realized by v=2^x3^y after a common translation of coordinates.

Let a,b,c be numbers of distinct x,y,x+y coordinates. In each of the three unit directions the edges on any line form disjoint paths, so e_2<=n-b, e_3<=n-a, e_(3/2)<=n-c.

## Projection capacity

For any a,b,c the number of points is at most

U(a,b,c)=sum_(k=0 to min(a,b)-1) min(c,a+b-1-2k).

Proof: sort the distinct x and y values. Their product is an a-by-b poset with strictly increasing sums along every monotone chain. Peel off the chain along the first row then the last column; the rest is a smaller (a-1)-by-(b-1) grid. Iterate. Chain lengths are a+b-1,a+b-3,... and each chain can contain at most c points with allowed sums. This argument is independent of gaps between actual integer coordinates.

The capacity bound can attain U using consecutive x,y and a central interval of c consecutive diagonal ranks.

For the unweighted sum, we have the universal bound e_2+e_3+e_(3/2) <= 3n-ceil(sqrt(12n-3)). In fact, by permuting the projections through integer coordinate transformations x↔y and (x,y)→(x+y,-y), assume a<=b<=c. Set P=a+b+c. If c>=a+b-1 then n<=ab<=(P+1)^2/16<=(P²+3)/12. Otherwise the chain sum is ab-floor((a+b-c)^2/4), because the missing terms are the descending positive odd/even run (a+b-c-1),(a+b-c-3),.... Put s=a+b. Then n<=[s²-(a-b)²-(2s-P)²+1]/4<=(P²+3)/12 by completing the square at s=2P/3. The edge bound follows.

## Weighted runner pair price, through n=13

At h=7, the primitive all-ratio formula gives positive continuous deviations 15/294 for ratio 2, and 8/294 for ratios 3 and 3/2. Thus for these three classes alone,

294 * (total continuous pair covariance) = 15e_2+8e_3+8e_(3/2) <=31n-[8(a+c)+15b].

Minimize the bracket over integers 1<=a,b,c<=n with U(a,b,c)>=n. For every n<=13 this small exact minimization is attained by a rectangle with a diagonal interval, using the table below. A witness row (a,b,c,t) means integer points 0<=x<a,0<=y<b,t<=x+y<t+c. All witness lines are consecutive on their three directions, so the edge bounds are attained. All thirteen extrema are thus exact, not only upper bounds.

| n | max weighted numerator /294 | a,b,c,t | (e2,e3,e3/2) |
|---:|---:|---|---|
| 1 | 0 | 1,1,1,0 | 0,0,0 |
| 2 | 15 | 2,1,2,0 | 1,0,0 |
| 3 | 31 | 2,2,2,0 | 1,1,1 |
| 4 | 54 | 2,2,3,0 | 2,2,1 |
| 5 | 77 | 3,2,3,0 | 3,2,2 |
| 6 | 100 | 3,2,4,0 | 4,3,2 |
| 7 | 124 | 3,3,3,1 | 4,4,4 |
| 8 | 147 | 3,3,4,0 | 5,5,4 |
| 9 | 170 | 3,3,5,0 | 6,6,4 |
| 10 | 201 | 4,3,4,1 | 7,6,6 |
| 11 | 224 | 4,3,5,0 | 8,7,6 |
| 12 | 248 | 4,4,4,1 | 8,8,8 |
| 13 | 278 | 5,3,5,1 | 10,8,8 |

In particular for n=13 the unique optimal projection counts in this bound are a=5,b=3,c=5. Elementary check without enumeration: if b=1, then a,c>=13; b=2 requires a,c>=7. If b=3 then a,c>=5, so the cost is >=125. If b=4 then a,c>=4, but U(4,4,4)=12 so the cost is >=132. If b=5 then both >=3, but U(3,5,3)=9, forcing a+c>=7 and cost>=131. For b>=6 the bound from a,c>=ceil(13/b) costs >125. The 5-by-3 rectangle minus (0,0) and (4,2) attains 13 points and (10,8,8) edges. Thus the three-class price is at most **278/294=139/147**, with equality on that explicit lattice set. It has 26 total edges; the naive separate count gives up to 36.

The general unweighted bound also rules out an arbitrary simultaneous union of three maximum chain banks. This is a triangular lattice isoperimetric statement; the dual topology is a hexagonal cell structure, while dropping 3/2 leaves orthogonal square-grid edge families. This is a concrete two-coordinate translation of the degrees and tiling discussion, not a relationship between numerical coincidences and the LRC conjecture.

## Finite grid consequence

For q divisible by 14 lcm(all marked speeds), the actual deviation on each of the three ratio edges {ag,bg} is q times its continuous covariance minus g+1-1/49 (i.e. D=q mu_covar-g-1+1/49), since q/g is aligned, its primitive joint failure has one open component and the full grid repeats g times. Therefore the exact leading coefficient above and the explicit sum of edge gcds give the full finite-grid price for that marked set of edges. This alignment claim is valid only under the specified denominator choice.

If a relation trap confines all three classes below a given dense interface, use the table at its actual bottom block size. The archived THM-944 confines doubling specifically; confinement of the other two classes is not assumed here. Other ratios and higher-order deviations still enter B5, so no full positivity or unrestricted LRC result follows.

## Replay

Enumerate the 1^3+2^3+...+13^3=8,281 projection triples, calculate U by its chain formula, take the minimum weighted bracket with U>=n. Independently build each listed integer-grid witness, count edges by literal neighboring coordinate membership and read all three projections. Every row reaches the bound. No Lean build is claimed.

Cross-lenses: [literal triangular/hexagonal structure](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) motivates carrying a third projection; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) preserve the actual supporting lattice points; [split cyclic Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) likewise distinguishes two integral directions from an unmarked aggregate count.
