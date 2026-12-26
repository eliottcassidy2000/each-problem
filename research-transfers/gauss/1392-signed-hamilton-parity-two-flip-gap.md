# Transfer 1392 — signed Hamilton parity makes the two-flip quotient mix
Source [Opus S298](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494). The uniform physical two-flip cube has two parity components, but the stationary-recharted class quotient can bridge them. The obstruction is precisely the signed Hamilton count.

For labelled T, let F(T)=∑_{Hamilton paths p} sgn(p), H(T)=usual count, h=n!/2^{n−1}. On uniform labels the exact second moment is
E F²/h² = (1/n!) ∑_{λ} (c!)² 2^u / ∏_l m_l!,
where λ partitions n into c parts, all lengths l≡1 or2 mod4, at most one odd part, u=#parts>1. Proof: expand the path product ∏(1+x_{ij})/2 in independent skew orientation signs. Every supported monomial must be a disjoint union of undirected paths (including isolated sites). Its coefficient sums over the orders and orientations of those blocks. Swapping two odd blocks changes permutation sign but not the product of edge signs; cancellation occurs if at least two odd blocks. Reversing a length-l block (l vertices) changes both signs by the factor (−1)^{l(l−1)/2+l−1}, so unless l≡1,2 mod4 the coefficient cancels. When neither cancellation occurs, all terms have same sign and magnitude c!2^u/2^{n−1}; there are n!/(2^u ∏m_l!) forests of that block type. Parseval proves the formula. Exact independent enumeration of all labelled tournaments via endpoint subset DP with parity of appending j given by #previous names >j: rows (n,sum F²,E F²/h²) [[2,2,1],[3,24,1.3333333333333333],[4,192,0.3333333333333333],[5,35520,0.6166666666666667],[6,1152000,0.06944444444444445]].

## Consequence for chart parity
A Hamilton-path rechart changes strict-mask parity by the sign of the relabeling, up to a fixed sign depending on T. Tournament automorphisms all have odd order (an involution would reverse its swapped pair), hence are even permutations. Thus the conditional mean of full chart parity χ given class has squared magnitude (F/H)². Uniform chart projection is H/h-size-biased uniform labelled tournament. Consequently
α²:=||Eχ||²=E_label(F²/H)/h≤E_label|F|/h≤sqrt(E F²/h²).
In every admissible partition c≤ceil(n/2). Bounding number of ordered compositions ≤2^n and 2^u≤2^c yields E F²/h²≤n ·2^{n+ceil(n/2)} ceil(n/2)!/n!=exp(−(n/2)log n+O(n)). Thus α²≤exp(−(n/4)log n+O(n)). This is a strong parity leakage bound; it was not inferred from variance of H.

On m=C(n−1,2) chart bits the simultaneous two-flip operator P₂ has Walsh eigenvalue 1−4r(m−r)/(m(m−1)) at degree r. Only r=0,m have eigenvalue1. All other degrees have gap at least4/m. For any mean-zero class-constant f, |<χ,f>|²≤α²||f||², so
gap(E P₂ E)≥(4/m)(1−α²).
For all sufficiently large n the recharted class walk is irreducible; its lazy version removes any negative-eigenvalue issue. Upper bound from the degree≤2 score energy Q of Transfer 1388 is ≤8/m (for m≥3), giving Θ(n⁻²) gap. The two disconnected physical parity sectors almost completely overlap statistically at the class level, while their individual paths stay distinct. We do not say two un-recharted flips mix both parity sectors.

Archive:
- https://github.com/eliottcassidy2000/math/commit/fa91bcfc67ca5772e497ba5f425e31de79a1a163 — codex-2026-06-01-S551: formalize doubled-prime LRC parity gates
- https://github.com/eliottcassidy2000/math/commit/13df2d37c7a2b3444f40b270511363f1485eb05d — opus-2026-04-04-S23: session close — Claim A decomposition proves coefficient recursion, r_∞ explained, β_c→0
- https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f — opus-2026-03-14-S71l: session close — Eisenstein-Fibonacci-tribonacci synthesis
The doubled-prime gate isolates parity; the coefficient-recursion and Eisenstein transform keep the actual sign rather than reducing to H.
