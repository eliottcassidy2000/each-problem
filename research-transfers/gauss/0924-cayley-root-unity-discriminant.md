# Transfer 924 — all-order exact Cayley images of roots of unity and their discriminants

Source https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba . S90x links five roots of unity, Jones evaluations, and Cayley images. The four nontrivial images of fifth roots are collinear on the imaginary axis, not a nondegenerate quadrilateral. Here is an exact general arithmetic law, independently of topological quantum invariants.

For m>=2 let z_j run through the mth roots of unity except 1, and y_j=(1+z_j)/(1-z_j). These are precisely the distinct roots of the monic polynomial
F_m(y)=((y+1)^m-(y-1)^m)/(2m).
Its discriminant is
disc(F_m)=(-1)^((m-1)(m-2)/2) 2^((m-1)(m-2))/m^(m-2).
Moreover sum_j y_j=0 and sum_j |y_j|²=(m−1)(m−2)/3. At m5 this is F_5=y⁴+2y²+1/5, disc=4096/125 and squared norm sum=4. The four images are ±i cot(pi/5), ±i cot(2pi/5). These are exact special-point arithmetic observables, not Jones polynomial equality.

Proof. The inverse Cayley map z=(y−1)/(y+1) gives the equation F_m; its leading coefficient is 1 and y=-1 is not a root. The images lie on the imaginary axis since y_j=i cot(pi j/m). Their differences satisfy y_i−y_j=2(z_i−z_j)/((1-z_i)(1-z_j)); product_{j≠0}(1-z_j)=m by evaluating (z^m−1)/(z−1) at1. For g(z)=(z^m−1)/(z−1), degree d=m−1, derivative at z_j equals m z_j^(m−1)/(z_j−1). Its resultant with g' has magnitude m^(m−2) and sign positive: product z_j^(m−1) = (-1)^{(m+1)(m−1)}, product(z_j−1)=(-1)^(m−1)m, ratio sign (-1)^{m(m−1)}=+1. Thus disc(g)=(-1)^{d(d−1)/2} m^(m−2). Multiplying difference factors transfers this discriminant by 2^{d(d−1)}/m^{2(d−1)}, proving the formula. The y^(d−1) coefficient is zero and y^(d−2) coefficient binom(m,3)/m=(m−1)(m−2)/6 (zero by separate direct check m2); Newton gives sum y²=−2 times this. Pure imaginary roots yield the squared norm formula. This puts the golden-ratio fifth-root echo into a rigorous Mobius discriminant transfer, with exact denominators; no implication that all polynomial evaluations or braid representations coincide.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85 — codex-2026-06-26-S183: add LRC14 binding-pair switch carrier
- https://github.com/eliottcassidy2000/math/commit/f40152dad8e23be78c689fccea7f2856cc0ea19e — opus-2026-07-06-S124: HYP-4566 -- mod-25 dichotomy peels (C) into [cleared: kps loose_of_mod25 GREEN, any family] + [non-cleared =
- https://github.com/eliottcassidy2000/math/commit/00113fa978c16f6634afce138b38f4798e19f7b3 — boxeph-2026-07-16-S55: close-out -- LEM-030 owner-imbalance baseline proved (DC-tooth imbalance; identity verified; successor cert
