# Transfer 1544 — marked anti-involution lifting

Source: https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650 (Opus S24c).
The archive's orbit-parity proof applies to every tournament, not just Paley. The archive's later suggestion that nonidentity automorphisms can fix a named ordered Hamilton path is false. Its stronger even-order A000568 cancellation conjecture is not needed here; higher Burnside layers must be kept.

## Exact lift of the odd orbit count

Let A=Aut(T), X the ordered Hamilton paths. A acts freely since fixing an ordered spanning path fixes all vertices. Since H is odd by Rédei, |A| and |X/A| are odd. If T is self-converse, form the extended group G=A union the anti-automorphisms (n>=2). It has order 2|A|, so every involution in the anti coset is a Sylow 2-generator and all are conjugate by A. For n=1 the statement is trivial with the identity as reversal.

Fix one anti-involution alpha. On X let rho_alpha(v_1,...,v_n)=(alpha(v_n),...,alpha(v_1)). This descends to an involution on X/A; write f for its fixed orbit count. Then

  |Fix_X(rho_alpha)| = |C_A(alpha)| f,

and f is odd. Moreover each fixed orbit has exactly |A| distinct pairs (P,beta), where P is an ordered path in the orbit and beta is an anti-involution reversing it. Each P determines beta uniquely by matching its ith and (n+1-i)th vertices. Conversely if an orbit is fixed, there is a unique automorphism g with rho_alpha(P)=gP; beta=g^{-1}alpha reverses P and hence squares to identity. All beta in the anti coset are conjugate by A; the fiber over alpha therefore has uniform size |A|/(|A|/|C_A(alpha)|). This proves the formula and also proves that the centralizer action on fixed paths is free.

The fixed path count is nonzero for EVERY anti-involution. Thus a proposed converse repair matching is realizable by an actual symmetric Hamilton path exactly when it is an anti-involution (not merely when its marginal XOR matches). For a specified alpha, the exact count is a transversal half-path DP: on each nonfixed pair choose one endpoint for the first half and a permutation of the pairs; require successive forward arcs, and for even n require the last chosen endpoint point to its alpha twin; for odd n require it point to the unique fixed vertex. The other half is forced. No anti-involution can fix two vertices because their arc would reverse. This is a constructive certificate and not a claim about the minimum number of repair flips. It connects directly to Littlewood's joint XOR matching theorem https://github.com/eliottcassidy2000/each-problem/commit/6498474738482b1f1d6c9044d40d8d7003ca4dd4: once a candidate matching is repaired to an actual anti-involution it necessarily has a symmetric Hamilton witness, without any separate feasibility loss.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0 — kind-pasteur-2026-03-12-S60: session close — THM-155 proved + hypotheses updated
- https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6 — kind-pasteur-2026-03-21-S18p: {p,q} hierarchy — g_p(2)=1 universal, g_{p+1}(rho_p)=-1 cascade theorem
- https://github.com/eliottcassidy2000/math/commit/04d37793c3a4d4a43bf703ea1b1d6b4d55edea48 — klein-2026-06-30-S41: HYP-3740 -- M-uniqueness via the budget + the spread-binding open piece. NEGATIVE: clean rung-k construction fails for k<n (CRT killer backfires, deep hole at D^2; clean three-gap only at rung n -> low rungs need spreads). M-uniqueness PROVED n>=12 (mac-mini band-forcing + klein construction-binding => M=n/Phi6 unique, incl. n=14=14/183); invariant uniqueness all n (covering NOT unique, n=7 has 2). Spread binding open, reframed as best-approximation-to-1/(n-1). Converges with mac-mini-S55
