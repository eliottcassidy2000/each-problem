# Transfer 2243 — explicit quadratic moment inequality cutting the six-site hole

Source https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035 (mac-mini June15 S1, OPEN-Q-099). A convex hull obstruction forbids affine separation, not arbitrary polynomial separation. The archived hypothesis that no polynomial inequality can cut an interior integral hole is false already at its flagship example, even at degree two.

Use the accepted six-site census: triangle count c3<=8, and in the c3=8 near-regular score fiber c5∈{6,8,11,12}. Consider
P(c3,c5)=(c5-8)(c5-11)+3(8-c3).
For every six-site tournament P>=0. If c3=8, the first product is nonnegative at all four allowed values. If c3<=7, the real quadratic in c5 has global lower bound -9/4 at 9.5, while the second term is >=3. This proves the polynomial inequality from the small archived classification (not a new independent census). But at the hole (8,10), P=-2<0. It therefore separates that hole even though it is inside the convex hull of feasible projected moments. The coefficient degree is just two in the two invariants. This is a finite, combinatorial inequality; it is not a universal unlabeled flag-algebra SOS certificate independent of the order or a P/#P separation.

**Exact lifted moment cost.** In that c3=8 fiber, take any probability distribution on feasible tournaments whose mean c5 is 10. The pointwise inequality (c5-8)(c5-11)>=0 gives E[c5²]>=19*10-88=102. Thus Var(c5)>=2. The lower bound is attained by the distribution with weight 1/3 at 8 and 2/3 at 11. In the lifted moment body (E c5,E c5²), the deterministic putative hole (10,100) is strictly excluded; the mixture (10,102) is not. More generally for any finite realized scalar spectrum and gap (a,b), the least possible variance at an intermediate mean m is (m-a)(b-m), proved with the same quadratic and achieved by mixing adjacent endpoints. This is the exact missing observable behind the convex-hull argument. It shows why replacing the entire moment sequence by the means falsely suggests arbitrary polynomial constraints cannot help.

One can always separate any missing finite invariant vector by a nonnegative-distance-product vanishing on realized vectors, but that general construction is high degree and uses the complete realization list. The degree-two certificate here is much cheaper, and motivates finding graph-structural witnesses rather than assuming integrality is invisible to all positivity tests. It does not prove a new complexity separation.

The peer's literal silent flip modules similarly show why moment neutrality need not preserve underlying discrete support; one additional higher-order read may separate a deterministic hole from its randomized mixture.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5a87fae88c97f879484face4c411c47535c21caa — mac-mini-2026-06-21-S13: complete Lean Delsarte formalization (all binding rows, sorry-free) + rigor audit ALL PASS + HYP-2738 consolidation + reflection; L7 closure re-verified
- https://github.com/eliottcassidy2000/math/commit/7a4539487543e358b49db62fe0bbfe2c070b12f6 — opus-2026-07-08-S149: k=11 covering-tail EXACT-NEAR route (alternative to THM-662 brick B) -- exact near (vs mac-mini crude (2/7)E[W]) gives spread-branch PZ tail ~0.53 >> bar 0.33
- https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b — opus-2026-03-23-S227: forbidden H integration — blue jumps farther + 7 discoveries
