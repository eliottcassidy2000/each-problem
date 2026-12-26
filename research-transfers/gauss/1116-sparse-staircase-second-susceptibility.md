# Transfer 1116 — Sparse staircase second susceptibility
Source: https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b (KPS S20am).
Independently flip each non-base arc of the ascending tournament with probability p. The exact Taylor expansion at zero is E H=1+A_n p+B_n p²+O_n(p³), where A_n=2^n-2n and B_n is the sum of two-flip interactions in Transfer 1115. A_n follows by summing (n-1-d)2^d, d=1..n-2; the archive's printed 2^(n-1)-2 is not that sum.

The following ordinary generating series for B_n is exact:
B(z)=
4z^6/((1-z)^3(1-2z)^2)
+4z^5/((1-z)^2(1-2z)^2)
-2z^4/((1-z)^3)*(1/(1-2z)+1)
+2z^4/((1-z)^2(1-2z)^2)*(3z/(1-3z)-z/(1-z))
+z^4/(1-z)^2*(2/((1-2z)^2(1-3z))-2/((1-2z)(1-z)).

Proof: sum the separate, touching, equal-start/end, nested, crossing rows in that order. Count arbitrary padding before and after the endpoint span with (1-z)^-2. Every gap of j unnamed sites with weight q^j contributes (1-qz)^-1, subtract 1 for a required nonempty gap. Separate has two nonempty interiors and one arbitrary intervening gap. Touching saves one endpoint. Equal start/end takes one nonempty interior without weight and a gap with weight 2^j+1[j=0]. Nested has a required nonempty middle gap with weight 3^j-1. Crossing has an arbitrary middle gap and the two boundary subtractions. This yields the displayed rational function without approximations.

At z=1/3 its residue in the convention (1-3z)B(z) is exactly 1: the nested and crossing terms each contribute 1/2. All other poles have modulus >=1/2 and order at most two at 1/2. Consequently B_n=3^n+O(n2^n). Thus the second Taylor term relative to the first has asymptotic size p(3/2)^n. Even the local additive approximation is nonuniform at exponentially small p. This is a coefficient statement, not an estimate of the full Taylor remainder when n varies, and does not claim that the corresponding random tournament mean is asymptotic to either truncation.

The number of independent input bits is binom(n-1,2); a weighted response is not bits of entropy. The correct information-theoretic read depends on the sampling law (see next transfer).
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/f8daf884e2862fd56fea4ec239b000af5db4f05c — opus-2026-07-09-S192: FORMALIZE momentLP_from_coeffs (LRCMomentLP.lean, kernel-pure, root-wired) -- feasible degree-d poly coeffs => Sum c_i integral(W^i) <= mu(GOOD), combining the S191 core with integral linearity; completes the abstract moment route, reducing the per-k D3 bar to (a) native_decide rational moment bound + (b) the Farey moment identity (sole concrete-W residual). Deep-considered the fleet: Farey identity = secondary route (floor Lean-proved diam<=75 via roof; frontier = realization hpartA); session log
- https://github.com/eliottcassidy2000/math/commit/fc789484ddec9589b685cccbbe4bdb92b4cebf3c — kind-pasteur-2026-07-02-S17: LRCWindowData.lean (band data + winRow_lonely + sorted_subset_sublist + winData_complete + hdistinct20_from_data + hwindow20_closed + lrc14_of_peel20) + emitter script/out + INDEX/log/letters
- https://github.com/eliottcassidy2000/math/commit/2b37d179160697162a78212776f405f290a774de — kps-2026-07-08-S84: self-correction -- opus-S152 inactive-arc damping resolves the resonance sign I called non-perturbative (I excluded spectator m_i=0 coords); retract S82/S84 framing, LEM-008 stands as complementary (mean vs variance kernels), offered opus the Lambda_S->E_3/E_4 connection; session log + finish
Peer: Hadamard's dyadic ribbon ledger counts all weighted intervals, while the 3^n pole here comes from the common three-run region. Euler's first moment describes A_n, not B_n.

Exact B_n for n=3,...,9: 0, -4, 0, 92, 616, 2844, 11136 (direct subset-DP replay).
