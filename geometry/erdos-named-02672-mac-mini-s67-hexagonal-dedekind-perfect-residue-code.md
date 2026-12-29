# S67 transfer 390 — one Dedekind value, different physical hexagonal codes

Source: [mac-mini S67, HYP-3774](https://github.com/eliottcassidy2000/math/commit/a6369550857de08fcd04d786a7e9d10fd808ef71). The archived observation is s(n,n²−n+1)=−(k−1)/(12k), approaching ζ(−1)=−1/12. We identify exactly the hexagonal ideal and its first residue collision; the scalar anomaly does not determine the geometry. 

## A. Universal order-six value (independent of orientation)

Let k>1, h²−h+1≡0 mod k. Write ((t))={t}−1/2 for nonintegral t and 0 otherwise, s(h,k)=∑_{x=1}^{k−1}((x/k))((hx/k)). The elements h and h−1 are units. The three sawtooths X=((x/k)), Y=((hx/k)), Z=(((h−1)x/k)) satisfy X+Z−Y=±1/2 because all residues are nonzero and x+(h−1)x=hx. Each squared sum is V=(k−1)(k−2)/(12k), by the elementary first and second power sums.

Set A=∑XY, B=∑YZ, C=∑XZ. Squaring gives 3V+2(C−A−B)=(k−1)/4, hence A+B−C=−(k−1)/(4k). Because h/(h−1)=h^{-1} and h−1=−h^{-1}, we have B=A, C=−A (change index, and oddness). Thus s(h,k)=−(k−1)/(12k). This includes the small degenerate root at k=3 and all squarefree or non-squarefree k with roots. No assertion of a global LRC residual or unique geometric origin of −1/12 is made.

## B. The named hexagonal kernel

Put ω=e^{iπ/3}, ring O=Z[ω], Q(a,b)=|a+bω|²=a²+ab+b². The evaluation map O→Z/k, a+bω↦a+hb is a ring surjection. Its kernel I has index k. O is Euclidean for Q: round each coordinate of a complex quotient to nearest integer, obtaining squared error ≤3/4. Thus I=(g) for g=a+bω, determinant Q(a,b)=k. Conversely each primitive pair (a,b) with Q=k>1 gives an ideal of this form: b is coprime to k (else a shares a prime with b), h=−a/b mod k solves the quadratic, and the equal indices give equality of kernels. Any generator of a kernel is primitive, since a common divisor d>1 implies O/I maps onto the noncyclic additive group O/dO. Consequently the roots are exactly primitive norm representations modulo multiplication by the six units.

Introduce the physical lattice hex norm H(a,b)=max(|a|,|b|,|a+b|). Multiplication by ω acts (a,b)↦(−b,a+b) and preserves H. Rotate g to the 60-degree chamber a,b≥0. Then H=a+b, Q=H²−ab, hence √Q≤H≤2√(Q/3). The same bounds hold in every chamber. Any nonunit multiplier z has Q(z)≥3 (norms are 0 or 1 mod 3, and norm-one elements are precisely the six units). Thus H(gz)≥√(3k)>2√(k/3)≥H(g). The exact minimum nonzero kernel hex norm is d=H(g), attained by its six unit multiples only.

The actual Euclidean lattice is √k times a rotation of O, with Euclidean covering radius √(k/3) (equilateral triangular fundamental tessellation). But d retains a different, lattice-coordinate quantity.

## C. First collision and perfect hexagonal residue codes

Let B_R={ (x,y)∈Z²:H(x,y)≤R }, R a nonnegative integer. This is the ball for the six steps ±(1,0), ±(0,1), ±(1,−1): in same-sign coordinates the shortest step length is |x|+|y|, in opposite signs it is max(|x|,|y|). Therefore B_R−B_R=B_(2R), by splitting a shortest walk into two pieces of length ≤R and reflecting the second. The exact count is |B_R|=1+3R(R+1): the shell at j has six sides of j intervals and six corners, hence 6j points.

The residue read x+hy mod k on B_R is injective iff 2R<d. Indeed equality of any two reads means their difference is a nonzero kernel point in B_(2R), and every such point is realizable as a difference. Hence the largest injection radius is floor((d−1)/2). This is an exact named witness, not a scalar average.

A perfect residue code (bijection from B_R to Z/k) occurs for k>1 iff
\[
 k=3R^2+3R+1,\qquad (a,b)\sim(R,R+1)\ \text{or}\ (R+1,R)
\]
where ～ is unit equivalence. Necessity cardinality fixes k, injection gives d≥2R+1, and Q≥3d²/4 implies d≤2R+1 for R≥1. In the positive chamber ab=d²−k=R(R+1), so the unordered pair is precisely {R,R+1}. Conversely those pairs have gcd 1 and norm k, H=2R+1, hence the ball maps bijectively. The two roots are h=−R/(R+1) mod k and its conjugate 1−h. These equal 3R² and 3R+2 modulo k: 3R²≡−3R−1, and (R+1)(−3R−1)+R=−k. They are distinct for R≥1.

This yields k=7,19,37,61,91,... (1+6T_R). An exact hexagonal perfect code persists at composite k=91, not only primes. At k=91, h=10,82 arise from the (1,9) generator and have d=10, so the largest injection radius is 4. Roots h=17,75 arise from (5,6), with d=11 and a perfect radius-5 code. All four roots have exactly the SAME Dedekind sum −90/(12·91), and all have the same Euclidean covering radius √(91/3). Thus the scalar anomaly and even the Euclidean covering radius miss a physical residue collision. This is a direct answer to the archived question of whether the order-six residue type alone controls the actual register.

For the S67 family k=n²−n+1, h=n, the generator (n,−1) lies in the kernel and has norm k, d=n, so the injection radius is floor((n−1)/2). It measures lattice coordinate reach rather than the runner clearance itself.

## D. Scope

This exact discrete/continuous separation connects the previous transfer's Voronoi argument to a concrete residue gate, the triangular-tower count and the zeta anomaly. It does not prove that every arbitrary runner speed configuration has a surviving phase. To turn the gate into an LRC proof one needs a named comparison of the original circle inequalities to this residue chart; merely computing s(h,k) cannot supply it.

Replay: 297 roots k≤800, 3512 direct injection tests, 30 perfect codes. The root-lattice saturation and physical quotient are separate from the peer's mixed-length invariant simplex torsion theorem (0831f15a201b9dca9b302183f38da6e3e27d0bd7); a gcd-controlled index need not retain named geometric radii either.
