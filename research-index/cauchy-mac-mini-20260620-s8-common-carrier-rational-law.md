# S8 transfer: exact finite common-carrier multiblock law (periodic rational correction)

Actual [mac-mini S8](https://github.com/eliottcassidy2000/math/commit/585dad2f8237dadffedb496f14d23af64a184273), HYP-2713/2714, [moderate-span gap](https://github.com/eliottcassidy2000/math/blob/585dad2f8237dadffedb496f14d23af64a184273/07-reflections/the-sector-route-is-one-comfortable-lemma-from-done-mac-mini-S8.md). The archived random shape checks and carrier-product margin are not a global proof. The preceding [S6 union floor](https://github.com/eliottcassidy2000/each-problem/commit/e37b60e860d014118c7738ff786f5ae6598ce28b) extends the finite region; here is a different exact all-height compiler for TWO fixed shapes with a common translated carrier, not arbitrary growing-shape multi-blocks.

Fix finite bounded nonnegative integer sets B,C, each containing 0, and E_M=B union (M+C), with M>max B. Let p(M) be the measure of t where all seven sectors floor(7{et}), e in E_M, are hit. Retain both actual t and independent common carrier phase u; define the indicator
F(t,u)=1[ all seven colors among floor(7{bt}) (b in B) and floor(7{u+ct}) (c in C) ].
Then p(M)=integral F(t,{Mt}) dt. The independent TWO-CARRIER limit P=integral integral F(t,u) dt du is NOT the iid independent phase model for the individual translated runners.

**Exact law.** There is a finite integer period D and rational numbers A_c(r), c in C, r mod D, such that for every allowed integer M,
p(M)=P + sum_{c in C} A_c(M mod D)/(M+c).
One may take D=lcm of 7 and the nonzero 7b, 7c, 7|c-c'| for b in B,c,c' in C. (0 is in C so the constant boundary slope belongs to C.) No asymptotic remainder. In particular the all-height supremum is exactly computable from finitely many rational evaluations and the limit P.

Proof. All changes in base colors, all crossings of translated-sector walls u=j/7-ct mod 1, and all hits of u=0,1 occur on the t-grid i/D. On the open strip between two consecutive grid times, the walls are affine and keep their relative ordering. Each horizontally open interval between adjacent walls is either entirely accepted or entirely rejected, as its color-set is constant in the interior. Write accepted intervals as l(t)=a/D-c t < u < r(t)=b/D-d t (integers a,b; slopes c,d in C). Boundary equality has zero measure both in the plane and along u={Mt}, since M+c and M+d are positive. On this strip the exact accepted indicator along the curve is
floor(Mt-l(t))-floor(Mt-r(t))
= r(t)-l(t) + {(M+d)t-b/D}-{(M+c)t-a/D}.
Let Q(x)=({x}^2-{x})/2, a continuous periodic primitive of {x}-1/2. The integral over t_i to t_{i+1} equals the strip area plus the rational correction
[Q((M+d)t-b/D)/(M+d)-Q((M+c)t-a/D)/(M+c)]_{t_i}^{t_{i+1}}.
All endpoint Q values depend only on M mod D. Sum every accepted strip; collect terms of the same denominator. This proves the exact formula. In particular absolute error has a crude strip-count bound via max Q-min Q=1/8, while the signed coefficients retain all cancellations.

For fixed residue r, multiply by prod_{c in C}(M+c): the exact inequality p(M)<=cap is a rational polynomial sign problem over a one-dimensional arithmetic progression. The derivative numerator also is a fixed rational polynomial. Isolate its real roots on the allowed half-line; extrema on the progression lie at the first allowed integer and the predecessor/successor lattice points of each critical root, or at the limit P. Constant derivative means the function is constant. Thus finitely many table evaluations certify every height with no reliance on an arbitrary sampling cutoff. Distinct polynomial roots may be treated by exact rational isolation and equality tests on the progression. This does not eliminate the number of finite shapes or prove that general multiblock errors fit the cap.

## Exact marked example
Take B=(0,1,2,3,4,5), C=(0,1), D=420. There are 560 accepted strips on the uniform t-grid (not coarsened). The limit P=1559/14700. At M=6 mod420, A_0=2439/2450 and A_1=29/75; hence p(6)=481/1470, p(426)=347923/3183285. Other exact coefficients:
| M | A_0 | A_1 | actual p(M) |
|---|---|---|---|
|7|-79/700|286/3675|293/2940|
|8|-1256/3675|3/100|1/15|
|9|-587/4900|-5/49|26/315|
|10|-95/294|-1093/4900|247/4620|
|15|-99/196|22/525|3/40|
|30|4/49|417/4900|121/1085|

85 independent exact checks for M=6,...,90 compared the formula to literal rational wall integration in one dimension; all passed. The example shows why a single scalar signed error or monotone function of gap hides residue classes: both coefficients change sign with the literal M address.

Reproduction method: on the common t-grid midpoint (2i+1)/(2D), enumerate and sort walls j/7-c t mod1 and endpoints0,1. Test the color mask at each horizontal midpoint. For accepted strip l=a/D-c t,r=b/D-d t the area numerator over 2D^2 is 2(b-a)-(d-c)(2i+1). At each endpoint t=i/D, Q((M+c)t-a/D) has numerator R(R-D) over 2D^2 for R=((M+c)i-a) mod D. Accumulate the signed difference into A_c. In independent direct replay use denominator 7*lcm(nonzero speeds), sort all physical walls, and evaluate interval midpoints. All integer calculations can be BigInt; no floating comparison of near walls needed.

Atlas: [cross-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) suggests preserving the slow coordinate instead of integrating it out prematurely; the named strip endpoints implement it. Three distinct archival precedents: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [phase and support order](https://github.com/eliottcassidy2000/math/blob/35709e9cd15868e49d970a727877aaacc6fe516a/07-reflections/six-patterns-and-where-they-lead.md). The new HN named comparison transport similarly cannot average the retained common contact away. The exact common-carrier compiler is finite over fixed shapes, not a proof of arbitrary sector-route closure or unrestricted LRC.
