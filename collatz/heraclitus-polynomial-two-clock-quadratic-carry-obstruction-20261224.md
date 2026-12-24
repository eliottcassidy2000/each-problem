# Two consecutive effective clocks cannot both give independent polynomial-input signs
2026-12-24, Heraclitus. Builds on [joint suffix entropy](https://github.com/eliottcassidy2000/each-problem/commit/17e60bf88fe970a56aca4176b25409ff784bd87a), Lagrange's interval refinement, and [Ramanujan's sharp causal carrier](https://github.com/eliottcassidy2000/math/blob/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5/research/ramanujan-collatz-prefix-excess-joint-entropy-sharp-carrier.md). The abstract triangular-isometry class can realize many hole-pairing patterns; actual polynomial inputs have the following additional obstruction.

Let Q_i be any two polynomials in Z_2[X]. On a fixed n-bit prefix x, n>=1, suppose w_i=v2(Q_i'(x))<n. Set Y=x+2^n W with W Haar. Define Z_i(W)=T^(n+w_i)Q_i(Y) using the shortcut T. The first n+w_i parities of Q_i(Y) are constant on the prefix, hence that iterate is an affine formula in Q_i(Y) with denominator 2^(n+w_i) and odd numerator slope 3^J. Taylor expansion gives, modulo 8,
```
Z_i(W) = b_i + a_i W + 2c_i W^2 + 4d_i W^3, a_i odd.
```
Indeed the j-th coefficient for j>=2 has valuation at least (j−1)n−w_i, so the quadratic coefficient is even, the cubic coefficient is divisible by four, and every higher coefficient is divisible by eight. The map is bijective modulo each power of two.

Let p_j(z)=(T^j z mod2) and let D_j be TV of the *pair* (p_j(Z_1),p_j(Z_2)) from two independent fair bits, conditional on the specified x-prefix (each marginal is exactly fair). **Then**
```
if u_1=u_2: D_1=1/2;
if u_1!=u_2: D_1=0 and D_2=1/4,
where u_i = (a_i−1)/2 + b_i + c_i mod2.
```
In particular max(D_1,D_2)>=1/4 on every retained prefix, and this constant is sharp. Thus even the marginal pair tests at two effective clocks cannot both be independent, though a causal information budget permits each clock individually. This is an obstruction at effective offsets 1 and 2, not to the source's diverging-offset joint theorem.

Proof. Write W=w0+2w1+4w2 mod8. The first three parity coordinates on an arbitrary y=y0+2y1+4y2 are p0=y0, p1=y1, p2=y2+y0+y0 y1 over F2, verified from eight residues or the shortcut definition. Thus p1(Z_i)=w1+u_i w0+constant: evaluating at W=0,1 gives the stated coefficient from Z(1)−Z(0)=a+2c mod4. The difference of the two p1 bits is constant if u's agree and balanced otherwise. Each p2(Z_i)=w2+f_i(w0,w1). Its Boolean quadratic coefficient is q_i=sum_{w=0}^3 p2(Z_i(w)) mod2. Since Z_i is a permutation mod4, the y0 terms sum to zero and the y0*y1 terms sum to one. Furthermore
```
sum_{w=0}^3 Z_i(w) = 4b_i+6a_i+28c_i+144d_i mod8.
sum of reduced residues mod4 = 6.
q_i = 1 + [sum Z_i(w)−6]/4 mod2 = 1+u_i.
```
If u_1!=u_2, f_1+f_2 has nonzero quadratic coefficient. On two binary variables its number of ones is odd, hence either 1 or 3. The two p2 bits are individually fair and the mismatch probability is 1/4 or 3/4, giving exact TV 1/4. For p1 mismatch fixed gives TV 1/2; mismatch fair gives independence. Sharpness already holds for Z_1=W,Z_2=W+1. More substantively actual power inputs Q_1=Y,Q_2=Y^3, n=2, both odd prefixes x=1,3 have u_1!=u_2 by the literal replay. On odd prefixes these powers have w_1=w_2=0, so the clocks are simultaneous ordinary shortcut times n+1,n+2.

Controls: enumerate all 256 reduced coefficient rows (a odd mod8, b mod8, c mod4, d mod2), all 65,536 ordered pairs, exactly 32,768 attaining max-TV 1/4. Literal power controls at n=1..8 for Y,Y³, odd prefixes, number u_1!=u_2 versus total: (0,1),(2,2),(2,4),(4,8),(6,16),(18,32),(34,64),(66,128). No asymptotic claim about that frequency.

## Cross-links
- [Chan–Pak prescribed seven-adic carries](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/chan-pak-carry-placements.md) separates four simultaneous phase avoidances without pretending independence. Here the polynomial carrier forces an exact carry relation between two clock tests.
- [Twin-sandwich slab deletion](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/twin-sandwich-slab-deletion.md) retains endpoint incidence beyond the sign quotient; here the four-point sum retains the quadratic coefficient beyond the fair first marginals.
- [Rule30 extremal Boolean derivative](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/fermat_rule30_seam_parity_triangular_derivative_full_log_window_20261212.md) also obtains a half-magnitude Walsh coefficient from a nonzero mixed Boolean derivative; separate finite ensemble mechanism.

Read pinned Plasma late_parities L2491–2659 through final proof, EOF confirmed. Profile's two-power asymptotic, sharp original-normalization threshold, large multiplier and frequency-reduction counterfamily. This is a deliberate reread of a previously completed source, not additional coverage credit. Next previously unread paper chapter in contents order is decoding_first_visits.tex after shifts_and_residues. No proof of universal descent or growing-offset independence.
