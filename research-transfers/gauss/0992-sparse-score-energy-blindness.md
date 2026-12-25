# Transfer 992: sparse score-energy blindness and a two-register exact repair

Source kind-pasteur S15 https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973. The archive empirically compares OCR with completeness. We isolate the exact regression signal in a random oriented graph, without claiming all observables obey a universal principle.

Each unordered edge is independently absent with probability 1−p, present in each direction p/2. Let M count present edges, X skew entries in {−1,0,1}, s=X1, E=||s||², D=binom(n,2), H directed Hamilton paths, h=E[H]=n!(p/2)^(n−1). For n>=3 and 0<p<1:
Cov(H,M)=h(n−1)(1−p);
Cov(H,E)=2h[1−(n−1)p].
Var(M)=Dp(1−p);
Var(E)=4D[p(1−p)+(n−2)p²].
Moreover V=E−2M is orthogonal to M with Var(V)=4D(n−2)p², Cov(H,V)=−2h(n−2).

Proof: condition on any specified directed Hamilton path being present. Its n−1 oriented edges contribute deterministically zero internal score and ±1 at endpoints. Other edges contribute independent zero-mean signs, so conditional expected E=2+2p(D−n+1), vs baseline2pD. Conditional edge count=n−1+p(D−n+1), proving both covariances by summing over paths. For variance expand E=2M+2Σ wedges X_ij X_ik (one per unordered pair of incident edges at the common center, oriented away from center). Distinct wedge monomials are orthogonal because an unmatched sign has zero mean; each square has expectation p². There are n binom(n−1,2)=D(n−2) wedges. Each wedge is also orthogonal to M by sign symmetry. This gives formulas.

Hence p=1/(n−1) is an exact blindness point: linear score-energy regression has zero slope on H, even though H is random. Keeping present-edge count and signed wedge separately repairs that cancellation. Their centered normalized H explained variance is exactly
(n−1)²(1−p)/(Dp)+(n−2)/(Dp²)
in units h² (divide by Var(H)/h² for R²). This is a two-register theorem for the stated ensemble only, not general conditional sufficiency.

Archive connections: tribonacci tiling structure motivates local sign words, the golden hyperbola has a split pair of coordinates, and the finite near-tight census warns against extrapolating the observed density trend. Euler's third flip moment uses an additional signed transport beyond scores; here even the first regression requires separating two physical sources.

- https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f — kind-pasteur-2026-03-05-S11: Tribonacci theorem for full tiling class; perpendicular geometry confirmed
- https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3 — kind-pasteur-2026-03-16-S116l3: golden oscillation — unit hyperbola with rapidity ln(phi)
- https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70 — mac-mini-2026-06-28-S80: frontier hypothesis tests (HYP-3250) -- covering bound holds (0/600); witnesses=(p-1)*d confirm index-theorem (AP/GW=6, primitive index 3=Borsuk-Ulam degree); tight-locus=AP/GW dilations FINITE & ISOLATED (near-tight gap delta~0.0026, AP-with-one-doubled); lcm-family VALUE-SAFE M->1/12 (denominator obstruction != value); proof structure = finite tight-locus + uniform margin; NOT a proof
