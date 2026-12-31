# Opus S68: induced-subtournament Bernoulli interpolation for the x-deformed Pfaffian test

Source: [Opus S68 actual session log and hypotheses](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675). The archive studies Q_T(x)=P_T(x)^2−det(I+xA), with A ordinary 0/1 adjacency and P the independence polynomial of the conflict graph of directed odd cycles (packings of pairwise vertex-disjoint odd directed cycles). The Rédei–Berge identity H(T)=P_T(2) is the preceding archive dictionary. At x=2 the determinant is the squared Pfaffian of the skew board (use added apex for odd order). We do not assume the open inequality at x=2 unconditionally.

**Hereditary interpolation.** Suppose H(U)^2≥det(I+2 A_U) for every induced subtournament U of a fixed T. Then for 0≤p≤1,
det(I+2p A_T) ≤ E_p H(T[R])² ≤ P_T(2p^(3/2))² ≤ P_T(2p)²,
where R is an independently retained p-subset of vertices. Thus Q_T(x)≥0 on [0,2]; the middle bound is a stronger conditional deformation. Conversely if any of these deformation inequalities fails, there is an actual induced U violating the original x=2 hypothesis.

Proof. Principal-minor expansion gives E det(I+2A_R)=Σ_S(2p)^|S| det(A_S)=det(I+2pA). Use the hereditary hypothesis and expand each squared H as a sum over an ordered pair of disjoint-cycle packings (disjointness required within each packing but not across the pair). If the packings have k,ℓ cycles and union size v, the summand in the expectation is 2^(k+ℓ)p^v. Since each odd directed cycle has at least 3 vertices, v≥3 max(k,ℓ)≥3(k+ℓ)/2. This proves the bound termwise. The last bound follows by nonnegative coefficients. For 0<p<1 and any nontransitive T the last inequality is strict, since a directed triangle contributes a positive coefficient. The last bound does not extend by this argument to x>2, where even a triangle fails: Q(x)=x(2−x)(x+1).

A finer exact marked register is the joint packing polynomial M_T(u,v,z)=Σ_{P,Q} u^{|P|}v^{|Q|}z^{|V(P)∪V(Q)|}. Then E H_R²=M_T(2,2,p). The normalized deficit is exactly
P_T(2p)^2−det(I+2pA)
= E[H_R²−det(I+2A_R)] + Σ_{P,Q}2^(|P|+|Q|)(p^(|P|+|Q|)−p^|V(P)∪V(Q)|).
The second summand is always nonnegative. This is a precise reduction of a continuum of deformations to the actual hereditary endpoint, not a proof of the endpoint. For a triangle it reproduces Q(x) exactly. The determinant signs on cycle covers remain tied to the actual cycle lengths; they are not functions just of the number of odd cycles.

Correction to HYP-871: the Fibonacci root (1+sqrt(1+4x))/2 is an integer for EVERY x=k(k−1), k≥2. The unique positive integral *fixed point* root=x is 2. The universal Jacobsthal formula in S68 is valid by solving the two-root recurrence, not by x=2 uniquely having an integral root.

Provenance lenses: [named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The marked union-size register is also consistent with the recent all-length connected-overlap correction. No unrestricted H≥|Pf| claim.
