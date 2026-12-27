# Transfer 172 — S234: small-root product by formal Lagrange inversion, no degree-dropping factor lift

Source [Boxeph S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2752-from-boxeph-2026-07-22-boxeph-s234-a-complete----x.md). The archive irreducibility proof is valid, but the [subset-product eliminant](https://github.com/eliottcassidy2000/each-problem/commit/ac4f90b7ac81aed0d8230a1a8332c2e66a7141cb) does not need it. The remaining small-root product identity admits a purely formal construction avoiding a general Henselian-local-ring instance and degree-dropping Weierstrass factorization.

Work over characteristic zero, adjoining an Mth root a of R(0)≠0 and the Mth roots of unity. Define φ(z)=a(1+(R(z)−R(0))/R(0))^(1/M) as a formal binomial series. It satisfies φ^M=R and has constant a≠0. The equation x=s φ(x) has a unique x∈sK[[s]], recursively determined coefficient by coefficient (the degree n coefficient is determined by degrees up to n−1). The M series x(ζ s) are actual distinct roots of X^M−s^M R(X), with leading terms aζ s. Their product P has leading coefficient c=(-1)^(M−1)R(0), times s^M.

Put g(z)=log(φ(z)/a). Lagrange–Bürmann gives for n≥1:
 [s^n] log(x(s)/(as)) = [s^n]g(x(s))
 = (1/n)[z^(n−1)](φ'/φ)φ^n
 = (1/n)[z^n]φ^n.
The last equality is formal differentiation, since (φ^n)'=nφ^{n−1}φ'. Sum over ζ and use Σζ^n=0 unless M|n, when it equals M. Thus with t=s^M,
 log(P/(ct))=Σ_{m≥1} t^m/m · [z^(Mm)]R(z)^m
 =Σ_{m≥1} CT((z^-M R(z))^m)t^m/m.
No completeness, convergence, valuation-extension or Weierstrass-factorization machinery is needed beyond formal series operations and Lagrange inversion. This provides a mathematical blueprint, not a claim that the historical Lean files have been repaired. For any finite jet, all constructions use only finite arithmetic with inverses of integers and R(0), even over a commutative Q-algebra with R(0) a unit.
