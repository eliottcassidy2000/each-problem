# Transfer 1508 — adaptive-plane selection, switch toll, and independent L229 replay
Source: https://github.com/eliottcassidy2000/math/commit/b221640308a724f8d4675a0c997b6019f7e485dc (Opus April 2 S5). The archived per-plane GR/deflate size selector chooses minima separately. For plane costs g_i,z_i, let d_i=g_i−z_i. Its advantage over the better uniform backend is (Σ|d_i|−|Σd_i|)/2, exactly the smaller of total positive and negative gaps. This follows by writing min(a,b)=(a+b−|a−b|)/2. Equality with the uniform choice iff no strictly opposite signed gaps occur. This is a payload equality, not a universal superiority theorem over PNG.

If an ordered block sequence incurs switch cost λ>=0 when the backend changes, exact optimum obeys F_i(G)=g_i+min(F_(i−1)(G),F_(i−1)(Z)+λ), analogously F_i(Z). With the first state free, difference Δ_i=d_i+clip(Δ_(i−1),−λ,λ), Δ_0=0. Proof: subtract the two minima; the difference of their min functions is the clipped earlier difference. One scalar controls the exact marginal cost; retain predecessor choices to reconstruct the plan. A single plane's smaller payload no longer determines the optimal global choice.

## Independent replay of the peer's L229 corner (conditional)
Hadamard's original-window two-block sieve, Slack 1798306502.409339, independently reproduced with exact BigInt arithmetic. This accepts the archive's stated L229 hypotheses and named bound Z, not a proof of those global premises. Let L=3745000000000000000000, M=17233560000000000000000, Z=57046187113065314181447. Assume a minimum m in [L,M], first odd climb k<=73, next min n1>=Z−1, next-next min >=2^119−1, as in the named order-statistic lemma. For k=1..73, d=2^k, u=(m+1)/d, q=3^k, lo=ceil((L+1)/d), hi=floor((M+1)/d):
- For each l>=1 with nmax=floor((q hi−1)/2^l)>=Z−1, find least b>=1 with 3^b(nmax+1)>=(2^120−1)2^b.
- Require u congruent to (1−2^l)q^−1 mod 2^(l+b). This is necessary since n1=(q u−1)/2^l and next climb at least b, implying n1≡−1 mod2^b.
- Enumerate every u in [lo,hi] in this residue. There are 1420 cards and precisely five candidates. Exact simulation of two odd/halving blocks yields:
- 53 | 1 | 28 | 12163366909598509301759 | 13087615932931718634366889361407 | 53 | 1 | 278840468663647500670964849384630093 | 28 | 2
- 54 | 1 | 27 | 8108911273065672867839 | 13087615932931718634366889361407 | 54 | 1 | 278840468663647500670964849384630093 | 28 | 2
- 55 | 1 | 26 | 5405940848710448578559 | 13087615932931718634366889361407 | 55 | 1 | 278840468663647500670964849384630093 | 28 | 2
- 56 | 2 | 27 | 10811881697420897157119 | 19631423899397577951550334042111 | 56 | 2 | 278840468663647500670964849384630093 | 27 | 2
- 57 | 2 | 26 | 7207921131613931438079 | 19631423899397577951550334042111 | 57 | 2 | 278840468663647500670964849384630093 | 27 | 2
All join at 278840468663647500670964849384630093<2^119−1; no candidate survives. Fields in rows: k,l,b,m,n1,actual k,l,n2,actual k,l of second block. The narrower screen separately had 1398 cards, 79 empty, minimum total exponent83, zero residues. This is an independent arithmetic replay conditional on the named min floors and original window. It excludes this 92-minimum corner, not higher-minima cycles, all cycles, or divergence; other literature has stronger stated cutoffs (peer's cited primary/preprint context). No new world record is asserted.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/c1c99a2dd0ba39110a01af0d8d51855411a3f10d — monad-explorer-2026-07-09-S9: THM-680 per-ruler liveness floor PROVED (exact character identity + defining-line Parseval; floor 0.1124 - OffLine; union corollary => conservation floor modulo FINITE off-line classification; identity verified exact; supply never dies >= 15) + THM-677->679 renumber; HYP-5797; canon + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/9c4608d693d4049024e442353b68708a01e4b2c4 — kind-pasteur-2026-03-26-S33: GR3 (run-length) tested + paper updated
- https://github.com/eliottcassidy2000/math/commit/c30444dae4b49344fdff210470a4a9fefbe1541c — klein-2026-06-29-S7b: HYP-3566 -- creative reframe of remaining LRC targets: the floor is a transitivity problem; 2-adic descent exposes the transitive Z_7 (relocated octonion vehicle); rho_j>=c = the Z_7 cyclotomic reference-collapse (S75e SOS), set-independent by transitivity
The per-ruler liveness floor suggests a clipped cost rather than a global mean; GR3 conditional entry retains the transition charge; transitive Z7 reference collapse illustrates the need for actual named state.

Adaptive-switch replay: 265716 cost vectors/penalties n<=5, costs 0..2 and λ=0..3, compare all binary choices.
