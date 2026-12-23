# S244 continuation: unbounded synchronized-anchor address mass and exact joint odd-prime law

Status: proved leading asymptotics for **representations with multiplicity**, and fixed-odd-modulus height-conditioned local laws, of the full unbounded two-index family. This does not give a lower bound on distinct-value density, prove cofinite coverage, or settle Chan–Pak.

Source [S244 ROUND4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/selector/ROUND4.md), equation (5), defines actual strong lower/upper endpoints
```
L(M,N)=(18M+3g(M)−4)g(N)+(44M+6g(M)−10)N,
R(M,N)=L(M,N)+2N,   M,N>=1.
```
It establishes a complete finite inverse, no fixed congruence obstruction and a bounded-input density obstruction, but leaves the unbounded family open. Here g is its canonical count profile. The preceding [S243 continuation](https://github.com/eliottcassidy2000/each-problem/commit/5426abff7bf906e20d5420aacd62073b0bf4a5e8) proves joint arithmetic equidistribution of (N,g(N)) via reversed bits and pair energy.

## 1. Unbounded address asymptotic

Let A_L(X)=#{(M,N):L(M,N)≤X} (ordered addresses, including collisions). Then
```
A_L(X)=kappa_L X ln X + O(X),
kappa_L=int_0^1 int_0^1 1/(44+6u+(18+3u)v) du dv
       =0.017823466... .
```
The corresponding A_R(X) has the same leading coefficient kappa_L: adding 2N alters the finite-M coefficient but vanishes from the leading hyperbola kernel as M grows, as detailed below. The combined endpoint address count is 2 kappa_L X ln X+O(X); a scalar occurring twice is counted twice. We do not identify this with the image size.

Proof: Write N=2^(ell+1)−rev(h), 0≤h<2^ell as in S243. The inherited S91 radical-inverse formula for x(h)=g(N) says x(h)=(2h+1)(1−rev(h)/2^(ell+1))+O(ell+1). Dividing by N yields
```
g(N)/N = h/2^ell+O((ell+1)/2^ell).
```
The joint chart (N/2^ell,h/2^ell) has one point for each pair of length-ell reversed-bit coordinates. Partition by j top and j bottom bits, j=floor(ell/2); every rectangle in the regular dyadic grid therefore has exactly 2^(ell−2j) points. Any monotone bounded-slope threshold curve N(B+A u)≤X intersects O(2^j) grid rectangles, with uniform constants for A/B in a compact positive interval. The displayed g(N)/N perturbation changes at most O(2^(ell/2)+ell+1) boundary points. Summing over complete/partial dyadic blocks gives the uniform one-coordinate count
```
#{N:B N+A g(N)≤X}
 = X int_0^1 dv/(B+A v) + O(sqrt(X/B) log²(2+X/B)+1).
```
The leading integral follows by integrating the positive N coordinate at fixed u; omission of N below1 changes only O(1). In our application A=18M+3g(M)−4, B=44M+6g(M)−10, so A,B comparable to M uniformly (including M=1). The source bound MN≤X/40 permits M≤X/40; extending the area approximation to every such M introduces no additional actual addresses. Summing the displayed errors over M≤X/40 is O(X), by integrability of t^(-1/2)log²(2+1/t) on (0,1]. Thus the count equals
```
X sum_{M≤X/40} int_0^1 dv/(B_M+A_M v) + O(X).
```
Replacing A_M/M and B_M/M by 18+3u_M and 44+6u_M (u_M=g(M)/M) costs O(M^-2) in the summand. The same reversed-bit grid makes u_M asymptotically uniform independently of M/2^ell in each dyadic length block; for the smooth test function 1/[M(44+6u+(18+3u)v)], the block error is O(2^(-ell/2)+(ell+1)2^-ell). Integrating M over one block gives ln2 times the double integral; the summable error, plus a possible final partial block of O(1), yields kappa_L ln X+O(1). This proves the claim. For R, the coefficient B_M is increased by2, not by 2M. The change in its integral is O(M^-2), so its leading coefficient is the SAME kappa_L. No independently fitted constant is used.

Exact small address counts (not distinct scalar counts):
```json
[{"k":12,"count":325,"ratio":0.00953930436785712},{"k":14,"count":1709,"ratio":0.010749013954726033},{"k":16,"count":8443,"ratio":0.011616396169877547},{"k":18,"count":40214,"ratio":0.012295307238750199},{"k":20,"count":186825,"ratio":0.01285226349897769}]
```
Slow approach of the ratio at these heights is consistent with the O(X) term, and is not the proof.

## 2. Height-conditioned joint residue law

As X→∞ over L(M,N)≤X, for every fixed odd m the four-coordinate vector
(M,g(M),N,g(N)) mod m tends to the uniform distribution on (Z/m)^4. The same is true with R ceiling or both endpoints required ≤X.

Why the height condition does not destroy the joint distribution: prescribe a fixed number j of highest and lowest bits of the reversed coordinate h for each parameter. The geometric coordinates R_N=N/2^ell and u_N are then located in cells of width O(2^-j); within the free middle interval, the S243 paired-word contraction still applies to the time-dependent reversal phase and a terminal suffix phase of unit modulus. The zero-q character reduces to a geometric sum, because reversing the free bits permutes an interval scaled by a unit power of two. Thus for each fixed m,j, as both free lengths tend to infinity every cell has uniform joint residue law for (N,g(N)) and independently for (M,g(M)). Addresses with one bounded-length parameter contribute O_j(X) and can be excluded first. On the remaining dyadic pairs of blocks, classify the product cells as completely below, completely above, or crossing the height boundary. By the displayed bounded positive kernel, all crossing cells lie in the relative O(2^-j) height shell around X, after excluding bounded lengths to absorb the O(log N/N) errors. Section1 bounds their address count by O(2^-j X ln X)+O(X). Compare uniform residue count on the fully included cells, take X→∞, then j→∞. This proves the claimed joint limit and is why naive unconditioned residue multiplication alone would not suffice.

## 3. Exact odd-prime pair-wheel factor

For p≠2,3 let x=g(M) and y=g(N). The coefficient map (M,x)→(A,B)=(18M+3x−4,44M+6x−10) has determinant −24, so is an affine bijection mod p. At the limiting uniform four-register law, condition on N,y. Then L=Ay+BN is uniform except when (N,y)=(0,0), when it is 0. R=L+2N. Thus the joint law for p≠2,3 is exactly
```
Pr(L=c,R=d)= 1/p²                      if c≠d,
             (p−1)/p³                   if c=d≠0,
             (2p−1)/p³                   if c=d=0.
```
For p=3, A≡2 is a unit, so conditional on M,x,N the uniform y gives uniform L and hence the pair is jointly uniform. In particular the limiting fraction with both endpoints indivisible by p equals 4/9 at p=3, and for p≥5 equals
```
(p−1)(p²−p−1)/p³.
```
Compare the compact S243 pair, whose corresponding factor is (1−1/p)² at every odd prime. The synchronized two-index family has a nontrivial diagonal content excess instead. CRT makes these factors multiply for any fixed finite odd squarefree wheel, since the four-register uniformity holds at that product modulus. This is an exact local distinction between two legal constructions with the same universal gap property, not evidence for a universal prime-pair theorem.

All p^4 arithmetic inputs for p=3,5,7,11 independently verify the full joint class table; passing both nonzero predicates gives counts 36/81,380/625,1722/2401,11990/14641. These verify the arithmetic limiting evaluator, not convergence of finite height counts.

## Archive synthesis

S238's two-ended Fibonacci clock, S243's joint reversed-bit residue read and S237's linear quotient supply the three exact past-session bridges. The peer's height-conditioned F1 law (011e7225582615a646da29a6c6b667cc273cff69) and S185 anticorrelated wheel (5c3fe40bffd110ab8fe85c55af4e9eca214c320e) motivate conditioning before CRT. The resulting bilinear coefficient map here is different and has a special prime 3 because determinant −24 vanishes there. This gives more than generic modular surjectivity, but neither a positive address mass nor a local law proves distinct-integer occupancy; the unrestricted support question stays open.
