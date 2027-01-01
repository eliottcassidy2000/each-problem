# Transfer 2296 — exact two-torus limit for the far-apex discrepancy

## Source and purpose

The [S38 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53992), HYP-2662 and its exact computation identify a trace/QR/intra-class decomposition of the far-apex discrepancy. In the source scale family
E'_M={0,1,2,M,M+1,M+2,2M,2M+1}, w=2M+2,
the raw endpoint correction w*Delta grows over tested M=10,...,50. We prove its exact limiting linear coefficient, the other channels, and the plateau limit. The result is a restricted multiscale limit, not a proof of the far-apex conjecture or Lonely Runner.

## 1. General affine two-clock transfer with explicit error

Fix finitely many distinct integer pairs (a,b), including (0,0). For integer M large enough that the associated nonnegative speeds a+bM are distinct (assume each b>=0 and a>=0 when b=0), put x uniform in [0,1], y={Mx}. The sector of speed a+bM is the sector of a*x+b*y mod 1. Sector here means floor(7*frac(z)), indexed 0,...,6. Any Boolean predicate of the entire marked sector word has a limiting probability on the uniform two-torus. Its error at finite M is at most

14/M * sum |a|,

summing over the nonconstant forms used by the predicate. To prove this, write x=(J+y)/M, where J uniform in {0,...,M-1} is independent of y. Let Z independent uniform in [0,1), and x'=(J+Z)/M. Then x',y are independent uniform variables and |x-x'|<1/M. The sector of ax+by can disagree with that of ax'+by only if ax'+by mod1 is within |a|/M of a sector wall j/7. The latter form is uniform mod1 whenever (a,b) is a nonzero integer pair (integrate over a nonzero coordinate). The union bound is 14|a|/M, truncated to 1 when appropriate. The constant form is unchanged. Taking the union over the fixed bank proves the estimate without invoking any irrational equidistribution or independence of the original phases.

A finite rational arrangement computes the limit exactly. Put in all walls ax+by=k/7 along the unit square and partition x by the horizontal-coordinate projections of vertices, including intersections with the boundary. Between successive x values every ordering of the affine y walls is constant; the widths of the strips are affine, so midpoint width times x interval length is exact area. The entire sector word is constant in each open strip. For bounded integer a,b this is an explicit finite rational algorithm. In particular a in 0..2, b in 0..2 permits grid i/84: a wall intersection x has denominator dividing 7*d with d=|ab'-a'b|<=4, or 7*a for x-only/edge intersections. All divide 84. This is a physical marked arrangement, not a scalar spectral approximation.

## 2. Exact limit of the archived resonance

Use the eight core forms 0,x,2x,y,y+x,y+2x,2y,2y+x; apex A=2y+2x. Let p_j be the probability that exactly j of the six nonzero sectors are missed. The two-torus limiting vector for j=0,...,6 is

(37/294,149/588,41/147,113/588,5/42,4/147,1/294).

For each u in F_7^*, let m_u be the measure where exactly one nonzero sector s is missed and the apex's actual sector equals u*s mod7. These are NOT the six masses of the literal apex by the original missing sector; they are six permuted tests on the same named packet. Exact values in increasing order u=1,...,6:

(2/21,3/98,11/392,5/196,13/588,31/1176).

For every finite M the identity in the source gives the orbit endpoint value divided by w as Delta_u=m_u-p_1/7: on a cell with unique missing s, differentiating G_0(wt-u*s/7) gives w times the indicated hit minus 1/7. Thus the limiting trace mean, quadratic channel (mean signed by the Legendre character) and intra-quadratic residual at u=1 are respectively

11/6174, 11/882, 79/1764.

Their sum is Delta_1=81/1372. By the coupling, each of the probabilities, and hence each linear combination, converges at rate O(1/M); in particular w*Delta_1=(81/686)M+O(1). The residual is asymptotically a fixed positive fraction of this linear growth, not a lower-order error. The literal fill ratio m_1/p_1=56/149; the normalized correction Delta_1/p_1=243/1043 < 1/3. The plateau tends to p_0+p_1/7=667/4116, and the actual post-apex full-cover mass tends to p_0+m_1=65/294. Thus the source's qualitative tradeoff is quantitatively true on this one affine family, including the entire residual, at unbounded scale.

## 3. Complete small rectangular affine bank

Extend a to 0..3, keep b=0..2. Order the 12 forms by b then a. Choose apex at index 8,9,10 or 11 (zero-based); choose seven of the positive preceding indices plus the zero form as the eight core. There are C(7,7)+C(8,7)+C(9,7)+C(10,7)=165 templates. For M>3 these correspond to actual distinct nonnegative integral speed banks with the apex largest. Grid i/420 suffices, since all pair determinants have magnitude at most 6 (every 7*d for d=1,...,6 divides 420). The total of |a| over all 12 forms is 18; every marked event has finite-M error <=252/M, a uniform explicit estimate across this particular bank.

Exact rational arrangement yields 2,450 distinct full 12-sector words with positive area. Evaluating every template shows:

- maximum limiting Delta_1/p_1 is 243/1043;
- maximum limiting p_0+p_1/7 is 667/4116;
- maximum limiting p_0+m_1 is 65/294.

All three maxima are attained by the original 3-by-3 rectangle with far corner (2,2) as apex. The raw correction ratio and final cover mass have this unique maximizing template; the plateau ties with the same core and apex (3,2), exactly two templates. These uniqueness counts were checked in independent enumeration. This is an exact finite test of a restricted *infinite-height* template bank. It supports the later HYP-2664 packet-normalization target without establishing it for arbitrary cores.

## 4. Reproducible exact arrangement algorithm

For grid G=84 or 420, set Yscale=4G. Loop i=0,...,G-1 and X=2i+1 (midpoint x=X/(2G)). Put y-wall integers 0,Yscale and all (Yscale*k/7-2aX)/b that lie strictly between them for b>0 and k=0,...,7(max a+max b). They are integers since b=1,2. Sort unique wall integers W. Consecutive W_l,W_r contribute integer area numerator W_r-W_l over common denominator G*Yscale. The strip midpoint y=(W_l+W_r)/(2Yscale). Read each sector via

floor(7*((4aX+b(W_l+W_r)) mod (2Yscale))/(2Yscale)).

Accumulate the integer numerator by the full marked sector word. For the smaller grid all 4,116 strips sum to 28,224; evaluate p_j and all six permuted apex-match indicators. For the larger grid all positive weights sum to 705,600; group identical words before evaluating the 165 templates. Compare ratios by integer cross-products rather than floating-point approximations. The uniformity and grid arguments above justify exactness; no simulation assumption is used.

The proof procedure retains the same named sector assignments as S38. It is complementary to the [literal joint overlap Bernoulli mean](https://github.com/eliottcassidy2000/each-problem/commit/320b166ecf123814f274f2cde0d2cf031bfb0979) and [two-sided gap-order collision](https://github.com/eliottcassidy2000/each-problem/commit/bf6dcdb3705222ef0a562c1f6c2a2aac86e8f6f0). Instead of discarding phases by orbit averaging, the two-dimensional arrangement evaluates each physical packet before averaging.

Independent audit confirmed the coupling, all seven missing-sector probabilities, all six permuted match measures, three channels, and all 165 exact template comparisons, with the literal final-cover maximum unique and plateau tied twice.
