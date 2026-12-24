# S337 extension: exact first/second moment growth on the entire minimum-triangle terrace

Source [S337 terrace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md) gives a Boolean cube of 2^(n−4) normalized strong classes at the same score multiset and cyclic-triangle count. Its four-state gap transfer computes an individual H. Here sum across the entire physical cube, not shallow blue reachability.

Choose a uniform ordinary class on that terrace. For the normalized gap sequence r_i of nonanchor lengths, the first and final gap are positive; the one-gap case has r≥2. Length cost per gap is r+1 vertices, plus the initial anchor. Define four states (closed, open-positive, open-zero-odd, open-zero-even), row transition M_r, and terminal column c=(1,1,0,2)^T. Set C=c e_0^T (unselected, close old run) and E=ones e_1^T (select positive gap). Then
```
M_r=C+2^r E,  r≥1;
M_0=C+Z,
Z has one unit in each row at columns (2,1,3,2).
```
This directly encodes S337's literal selected-gap weights (an all-zero run has weight two for even length, zero for odd length). A path count is e_0^T∏M_r c.

For p=1,2 define
```
P_p(x)=Σ_{r≥1} x^(r+1) M_r^(⊗p),
T_p(x)=x M_0^(⊗p)+P_p(x),
u_p=e_0^(⊗p), v_p=c^(⊗p).
```
The total H^p moment over normalized classes has ordinary generating function
```
F_p(x)=x u_p [P_p(x)+(P_p(x)(I−T_p(x))^(-1)P_p(x))] v_p
       − (3^p)x³.
```
The first term handles a single gap; the second handles positive first/last and arbitrary intervening gaps, including no intervening gaps. Subtract the order-three one-gap exception (H=3) to restrict n≥4. In particular no composition is counted twice: source normalization fixes both extreme pair gauges.

## First moment exact exponential rate

Put A=x/(1−x), V=2x²/(1−2x). Then T₁=AC+VE+xZ. For an eigenvector with eigenvalue1, write coordinates w_C,w_P,w_O,w_E. The equations imply
```
w_E=(1+A)w_C,
w_P=A w_C/(1−V−x),
w_O=V w_P+x w_E,
(1−A−x²(1+A))w_C=V(1+x)w_P.
```
At the positive crossing below x=1/3 these reduce to
```
(1−3x−2x²)(1−x)²=0.
```
Thus the radius is r₁=(sqrt17−3)/4 and λ₁=1/r₁=(3+sqrt17)/2; the uniform mean E H grows as Θ(((3+sqrt17)/4)^n).

To justify that this is the actual growth rate, for x>0 the transfer is a finite nonnegative irreducible primitive matrix: choosing positive gaps and appropriate selected/unselected options can return to closed state, and zero gaps generate both zero-run states. Its Perron root increases strictly and continuously from zero and diverges as x→1/2. At the displayed root the equations yield a strictly positive eigenvector, so the Perron root is exactly1. The rational entries have nonnegative coefficients and the positive gap entries contain consecutive powers x²,x³; equality at any other complex point of equal modulus would require the Perron comparison phases to align, which those consecutive powers forbid. Hence the pole is unique on its radius and simple, by positivity of the derivative of the Perron root and nonzero positive boundary couplings. Standard coefficient extraction gives F₁[n]~K₁ r₁^(−n) with K₁>0; division by 2^(n−4) gives the mean claim.

## Second moment shows exponential relative fluctuations

The 16×16 transfer is a fully explicit rational matrix:
```
T₂=x(M₀⊗M₀) + U(C⊗C) + V(C⊗E+E⊗C) + W(E⊗E)
U=x²/(1−x), V=2x²/(1−2x), W=4x²/(1−4x).
```
Both states use the SAME physical gap but independent selected-gap choices, which is why the last weight is W, not V². This retains actual shared information rather than multiplying independent mean transfers.

T₂ is irreducible and primitive for x>0: from every pair, choose both positive and selected, then a positive gap unselected in both to reach (closed,closed). From there, choose a positive gap to establish either open-positive or closed independently, followed by two zeros; independently these can maintain positive, remain closed, initiate an odd zero-run on the second, or initiate an even zero-run on the first. Thus every pair is reachable. A self loop at the closed pair ensures primitivity. As above the unique simple positive Perron crossing r₂∈(0,1/4) is the radius of F₂ with positive asymptotic coefficient. Strict monotonicity and consecutive positive-gap lengths exclude other dominant singularities. Consequently E H²~K₂(1/(2r₂))^n, K₂>0.

Numerically r₂≈0.1571339107. Crucially the strict inequality r₂<2r₁² is certified rationally: at x=393/2500=0.1572, the following positive integer vector has T₂(x)v>v in every coordinate (row-major tensor order):
```
550952,596814,429546,764083,
596814,652018,467819,836217,
429546,467819,343093,592544,
764083,836217,592544,1079890
```
Use the displayed matrix formula with fractions to verify those 16 inequalities. By Collatz–Wielandt its Perron root exceeds one, so r₂<393/2500. On the other side r₁>2807/10000 (substitute into 1−3x−2x²>0), and 2(2807/10000)²>393/2500. This proves the comparison without relying on numerical eigenvalues.

Hence
```
E H²/(E H)² ~ K·(2r₁²/r₂)^n  with K>0 and 2r₁²/r₂>1.
```
The relative variance grows exponentially: fixing the whole score sequence AND minimum cyclic triangle level still does not concentrate ordinary Hamilton counts in this physical cube. This is about moments of uniformly selected normalized ordinary classes; no claim about the limiting distribution of H or all strong tournaments.

Three archive roots: S337 interval packing, S331 circuit-nullity transfer, S335 shared-seam second moment. Weil's recent fixed-template renewal asymptotic and Fermat's signed-fold second-scale law demonstrate other instances of shared carrier corrections; here the same physical gap correlates both path-cover copies. No implication to unrestricted Chan–Pak or actual blue radius coverage.
