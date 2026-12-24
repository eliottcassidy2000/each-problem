# Arbitrary coefficient linear-in-y Stein potentials: exact rank and finite residue observers

Archive transfer 304, kind-pasteur 2026-11-11 S25 (THM-5147/5148; [source](https://github.com/eliottcassidy2000/math/commit/920a6b615b312a08adbeb24588f2334bc577be9d)). Source already proves the single-root case x^(l+1)y+r(x), and records finite O/Z/J bounded-spine measurements, not Chan–Pak. This extends the Stein rank theorem to **any** coefficient polynomial, with no assumption of critical-point freeness.

Work over C. Let P(x) be nonzero, r(x) polynomial, W=P(x)y+r(x), and M=(∂x−W_x)C[x,y]+(∂y−W_y)C[x,y]. Write R=C[x,P^-1] and Q=R/C[x].

## Theorem
B/M has dimension exactly the number d of distinct roots of P, including d=0 for constant P. A complete independent bank is
    λ_α(h)=Res_(x=α) e^(-r(x)) Σ_(j≥0) j! h_j(x)/P(x)^(j+1),
where h=Σ h_j(x)y^j and α runs over the distinct roots. Thus membership is equivalent to d exact local tests. Repeated roots increase the jet depths, NOT the dimension.

Proof: the map F:B→Q given by the rational sum above before e^(-r) kills T_y=∂y−P, since the two terms cancel for j≥1 and for j=0 the result is polynomial. It is onto (every denominator P^k is read by y^(k−1)/(k−1)!). It is injective after quotienting by im T_y: reduce h modulo P in its highest y-degree j, using P a(x)y^j ≡ j a(x)y^(j−1). For nonzero reduced h of highest degree j, F(h) has denominator P^(j+1) with numerator j!h_j mod P, which is nonzero. Hence F induces B/im T_y ≅ Q.

Now F(T_x h)=(∂x−r')F(h), since the P'y term differentiates the denominator. This is well-defined modulo polynomials. Partial fractions identify Q with the direct sum of principal parts at α, and ∂x−r' preserves each local summand. At α, a pole of order k≥1 maps to a pole of order k+1 with coefficient −k times its leading coefficient. Descending reduction therefore spans the quotient by the simple-pole class. The functional Res e^(-r) times the principal part kills the derivative operator, and reads that simple pole as e^(-r(α))≠0. It proves independence and exact rank d. QED.

For any specified h, no infinite expansion is necessary: if α has multiplicity a, the j-th term requires at most a(j+1)−1 Taylor derivatives of e^(-r)h_j/(P/(x−α)^a)^(j+1). Multiplication by a local unit does not change this finite jet budget. An explicit normalized class for each α can be chosen by F(h)=e^(r(α))/(x−α); e^(r(α)) P/(x−α) is already a polynomial representative with y-degree 0.

## Two consequences

1. The 1-property is precisely Res_(x=α) e^(-r)/P=0 for all α. For squarefree P each residue is e^(-r(α))/P'(α)≠0; hence 1 is never in the image. For repeated roots this is a genuine jet test, not a root-count test. If all residues vanish and d>0 then the proper image cannot be Mathieu, since 1 and every power of 1 belong to it. For P constant the image is all B, trivially Mathieu.
2. For a polynomial g(x), the exact exponential generating function, valid formally around t=0, is
    Σ_(m≥0) λ_α(g W^m) t^m/m!
      = (1−t)^(-1) Res_(x=α) g(x)e^(-(1−t)r(x))/P(x).
This follows by expanding e^(tW) and doing the y factorial sum. In particular the residue expression is an exponential in (1−t)r(α) times a polynomial of degree ≤a−1 in (1−t). After shifting W by r(α), the generating function is a finite polynomial plus a single simple pole: for every m≥a−1,
    λ_α(g (W−r(α))^m)=m! Res_(x=α) g/P.
For a single root this recovers the exact S25 eventual vanishing threshold; in the multi-root case the individual shifts can differ, so it is not a simultaneous radical certificate.

For P=(x²−1)² and r=0 the two residues Res 1/P are nonzero; for P=x² and r=0 the unique residue vanishes. Thus even with repeated roots the 1-property is not determined by multiplicity alone. No general Mathieu claim for squarefree or mixed P.

Structural bridges: S24's factorial residue is the single-root chart; the first-vertex forbidden-path split (https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) likewise separates independent literal fibers before global transport. The marked vertex difference in Smith splitting (https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) illustrates why the full local observer bank is stronger than a scalar rank. The old cube/product-floor divisor board similarly has multiplicities separate from rank; the CRT prime-power receiver in S164 retains distinct support and depth.

No Jacobian conjecture or Chan–Pak claim. In particular, no inference from this arbitrary-potential calculation to a Keller pair is warranted.
