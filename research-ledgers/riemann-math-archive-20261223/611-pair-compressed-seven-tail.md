# Transfer 611 — two-frequency conditional compression reduces the seven-exterior tail from 432 to 37 digits

Source [S128c61/THM-1071](https://github.com/eliottcassidy2000/math/commit/d9e1a6757e7c6e9cf632bfe05f6c27383dde1c29) distinguishes a fixed-set one-frequency estimate from the unmanageable full product, and records r=4 as partial. Transfers 608 and 610 already provide independent all-height small-core closures for r<=5. Here the dividing line enables a genuine new improvement to the r=7 tail of [transfer 609](https://github.com/eliottcassidy2000/each-problem/commit/025679bcf62d456887ee7c43a1f142dae6c987ed).

**Theorem.** For six distinct integer speeds in [1,12] with maximum H, and seven other distinct positive speeds all > B H,
```
B = 2818554593643587961167291801252075520
```
the thirteen moving speeds have M>1/14. This is a much smaller explicit separation bound, still not practical. It does not address the remaining region of bounded smallest exterior speed with arbitrary other speeds, and does not prove LRC(14).

## 1. Compress the core before taking determinants
Write the six core speeds as g q_i, where g is their gcd. Let b=1/7, K0=26754. Use the positive Jackson comparison of [transfer 590](https://github.com/eliottcassidy2000/each-problem/commit/851a654aff40407904209791a37b403d6b879b00): under the hypothesis of no strict good time, the Haar strict-good mass on T_K (the connected annihilator of all exact relations of sup norm <=K) is <=39/(K+2).

At any K>=12 the exact core pair relations imply that its six characters are q_i X with X an integer character (Bezout in the normalized q_i); X has actual speed g. Substitute these six coordinates before taking a minor. Work with eight real coordinates (X,F_1,...,F_7). Any relation row coming from sup norm K0 has first coefficient <=57K0 (sum of six distinct q_i <=57), and the other seven <=K0. The compressed rank r<=7 since the positive actual orbit vector remains in the kernel. Cramer pivot columns span that real kernel by integer vectors whose entries are bounded by 57 r! K0^r: each minor uses the exceptional first column at most once. If any exterior character is proportional to X on this torus, then evaluating on one such integer column with nonzero X shows |v_j/g| <= 57*7!*K0^7=B. This contradicts v_j>BH, H>=g. Thus all seven remain off the core line. 

The core-good set G in the X-circle has mass >=1/7 and <=57 interval components, by the union bound and its endpoint count. Conditional on X each exterior bad event has mass b since its character is nontrivial on the connected part of the fiber. If the total character rank is >=3, two exterior restrictions on that part are independent, so their joint bad mass is b², even on each translated component. Seven marginals total exactly one, so subtracting the named pair overlap from the union bound gives good mass >=1/343 on the whole torus. The Jackson bound at K0 is <1/686. Rank one is impossible, so the rank is two.

## 2. Pair Fourier reduction with the disconnected fibers kept
For any pair F_i,F_j in this rank-two torus, the image (X,F_i,F_j) is the full connected subtorus defined by the primitive integer relation
`A X + B' F_i + C F_j = 0 mod 1`
with B',C nonzero. Signs may be chosen positive by reflecting bad coordinates; use B' and C as positive magnitudes below. No primitivity of X itself is required. Primitive here refers to the relation gcd(A,B',C)=1; the affine fibers over X may be disconnected.

Let P(t) denote conditional probability that both exterior coordinates are bad given X=t. Orthogonality on the full image torus, equivalently a Fourier coefficient read of that conditional probability, gives
```
P(t)=1/49 + sum_{l!=0} sin(pi B' l/7) sin(pi C l/7)
                         * exp(2 pi i l A t)/(pi² B' C l²).
```
The series is absolutely convergent; individual bad-indicator smoothing tends to it by dominated convergence. In terms of periodic Bernoulli B2(z)={z}²-{z}+1/6, writing d=(B'-C)/14 and s=(B'+C)/14,
```
P(t)=1/49 + [B2(At+d)+B2(At-d)-B2(At+s)-B2(At-s)]/(2 B'C).
```
Since B2 has range of width 1/4, |P-1/49|<=1/(4 B'C). If B'C>=25, then P>1/98 throughout G, hence the full good mass >1/686. Contradiction.

If |AB'C|>=4096, use the source's fixed-set estimate |integral_G exp(2 pi i k t)dt|<=57/(pi|k|) directly on the pair series:
```
| integral_G P - |G|/49 | <= 2*57*zeta(3)/(pi³ |AB'C|).
```
With zeta(3)<5/4 and pi>3, this error <95/73728<1/686 at the stated threshold. Again the whole good mass >1/686 (since |G|/49>=1/343). Thus **every** pair of outside names on a hypothetical bad torus has
`1<=B'C<=24,quad |AB'C|<=4095.`
This is the genuinely new compression, independent of the Cramer heights. The proof uses a two-factor product only after conditioning; it makes no uncontrolled 13-fold expansion.

## 3. Quantitative pair witness survives in one small chart
There must be some pair overlap of positive mass above G. If not, conditional on the connected-fiber coordinates (x,y) the seven bad interval families tile every generic circle y at every x in an open interval of core-good phases. Choose orientations so the y coefficients m_i are positive; endpoints move with slopes -a_i/m_i. On a generic open x segment, right and left endpoints must coincide identically as affine functions since their interval lengths total one and there is no positive overlap. Following adjacency around the circle forces every slope equal. Then all seven forms vanish at y=-(a_i/m_i)x, giving positive overlap, contradiction. Disconnected X fibers cause no exception: the statement is applied in ordinary integral covering coordinates for the whole torus, and absence of positive mass would exclude every open overlap region there.

Choose a pair with positive overlap on G. Its chart (X,F_i,F_j)=(C x,C y,-A x-B' y) on T² covers the primitive-relation image torus (connected closed image of rank two). Core-good and pair-bad sets are unions of open polygons in the unit square with rational boundaries: normals (q_i C,0),(0,C),(-A,-B'), along with the box normals; right-hand sides have denominator <=14 and in fact divide 14. Absolute determinants are at most max(12 C²,12 B'C,|A|C, max single normal coefficient,1)<=12*24². Thus each vertex denominator <=D=96768. A full-dimensional contributing cell has three noncollinear vertices, so by the integer determinant formula its area >=1/(2D³). The overlap mass, and therefore the strict-good mass, is at least that amount. This proof gives a uniform lower bound for rank-two tori rather than the previous enormous determinant floor from thirteen uncompressed columns.

## 4. One last rank step without huge minors
Take K1=78 D³=70678918931152896 (even). If the relation space stays the same, the comparison theorem contradicts the positive mass floor. Otherwise compressed rank grows from six to seven. Use F_1 independent of X and equations for F_i (i=2,...,7) of the form F_i=(-A_i X-B_i F_1)/C_i in the rational character space. All C_i<=24, |A_i|<=4095, |B_i|<=24. A newly independent relation of original sup norm <=K1 becomes alpha X+beta F_1=0, not identically zero. M0=lcm(1,...,24)=5354228880 clears both denominators. Since on the actual speed line g>0, beta cannot be zero. Hence
```
v_1/g=|M0 alpha/(M0 beta)| <= M0 K1(57+6*4095)
      = 9319622920071201813808765992960 < B.
```
This too contradicts v_1>BH. The 37-digit B is the earlier core-compressed minor cap, not a 432-digit recurrence.

[600 exact rational conditional-pair checks and integer constant replay](https://github.com/eliottcassidy2000/each-problem/commit/6b8c3ac5c09dc2c7a3bfb38948a63a00ea3225fb) independently verify the Bernoulli formula against the literal disconnected-fiber branches x=(t+j)/C. They illustrate the theorem; the proof is analytic and the constants are explicit.

## Archive connections and next test
- [mac-mini S141 coefficient ladder](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad): retaining only the exact primitive relation selects one frequency line before expanding the product, just as a named coefficient selects a power-product channel.
- [kind-pasteur S38 removal-measure identity](https://github.com/eliottcassidy2000/math/commit/ce83dd9f9e416a453465f97aec23a09f4f3a8a56): far-runner equidistribution must price the boundary of the actual surviving set; here the pair discrepancy has exactly that form. The archived tight classification was not proved generally.
- [opus S332 lossless ring-score coding](https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6): aggregate score compression needs residual indices to recover the actual word. Here the relation character A retains the phase and B',C the pair kernel, not merely their product.
- [Gauss's relative rotation clock](https://github.com/eliottcassidy2000/each-problem/commit/e8ab7d55329d7106b13aaf4460a0037036468fab) likewise retains the real pair-contact period instead of an unmarked quotient. In our formula primitive relation and disconnected branches are load-bearing; normalizing B',C by gcd alone would lose the conditional phase clock.

Next: Does the finite low-product pair bank force a much stronger common-offset classification via consistency among the 21 named relations, permitting a direct physical interval witness in place of the K1 step? The threshold is still many orders too large for direct enumeration; six-exterior exact cascade is still separate.
