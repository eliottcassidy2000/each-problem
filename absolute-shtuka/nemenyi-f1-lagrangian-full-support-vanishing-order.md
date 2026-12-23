# F1 Lagrangian gluing across many named symplectic planes: exact order of invisible full support

Source: [S96 symplectic skeleton and gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/f1/SYMPLECTIC_SKELETON_AND_GLUE.md). It prices mixed two-summand sectors by powers of q-1. Here split a symplectic space into m named symplectic planes and count Lagrangians meeting no individual plane in a line (the entire one-plane split support is forbidden).

Let L_j(q)=product_(i=1)^j(q^i+1), L_0=1. The exact count polynomial of the full-support sector is
```
C_m(q)=sum_(j=0)^m (-1)^j binom(m,j)(q+1)^j L_(m-j)(q).
```
Indeed a Lagrangian that contains a line in a designated plane is the orthogonal direct sum of that line and a Lagrangian in the other planes: isotropy forces its component there into that same line, and projection gives the decomposition. Any pair of planes splits independently in this condition. Inclusion-exclusion yields the formula. For m=1 C_1=0; for m=2 C_2=q(q²-1), and C_3=q(q+1)^3(q-1)^2, so over F2 the 135 Lagrangians in six dimensions split into 27 fully separable, 54 with exactly one single-plane factor, and 54 with none.

## Sharp invisible-sector order at q=1
For m>=2, set t=q-1. The order of vanishing of C_m at t=0 is exactly ceil(m/2). Its leading coefficients are
```
m=2r:    (2r)!/r!,                 r>=1,
m=2r+1:  4(2r+1)!/[3(r-1)!],        r>=1.
```

Proof: divide C_m(q) by (q+1)^m. This is the m-th forward difference at zero (in j) of V_j=L_j/(q+1)^j. In formal t-series the coefficient of t^h in log V_j has degree at most h+1 as a rational polynomial of j: each individual log((1+(1+t)^i)/(2+t)) coefficient has degree <=h in i, and summation increases degree at most one. The first two coefficients explicitly are
A(j)=j(j-1)/4,
B(j)=j(j-1)(2j-1)/48.
Consequently [t^h]V_j has degree at most 2h. Its leading term in j, and its next term, can only arise from A^h/h! and (when h>=2) B A^(h-2)/(h-2)!; any other combination has degree <=2h-2. Forward difference kills all degrees below m. This proves the lower bound ceil(m/2).

For m=2r, h=r, only leading coefficient 1/(4^r r!) survives; the difference of j^(2r) is (2r)!, and multiplication back by (q+1)^(2r) contributes 2^(2r)=4^r. This gives (2r)!/r!.

For m=2r+1 write h=r+1. The leading two powers in [t^h] V_j have coefficients 1/(4^h h!) and -h/(4^h h!)+1/(24*4^(h-2)(h-2)!). The m-th difference at zero of j^(m+1) is m!*binom(m+1,2), and of j^m is m!. Combining gives m!*8/[3*4^h*(h-2)!]. Multiply back by 2^m=4^h/2 to obtain the displayed odd coefficient. Both leading coefficients are nonzero, completing sharpness.

Interpretation: the thin q=1 count loses all these mixed-support sectors, but the first nonzero jet appears at precisely the number of pair couplings needed to cover the named planes; the odd case has a genuinely three-plane correction. This uses a full-support restriction, not an asserted decomposition of each Lagrangian into pairs or triples. The paired K4 reconstructions, S92 arbitrary joint-leaf parity obstruction, and S85 Fano hyperedge gluing are different mechanisms for retaining multiway information. Our count is a finite-field symplectic polynomial, not a q-variable for Sha or a proof of arithmetic finiteness.

Exact polynomial check: multiply the truncated integer coefficient arrays for L_j(1+t), substitute in inclusion-exclusion using (2+t)^j, and compare all pre-leading coefficients plus the leading coefficient. All nineteen cases m=2,...,20 pass. This verifies the polynomial mechanics independently of the logarithmic proof.
