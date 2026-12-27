# Transfer 2156 — folded signed AP cut-spectrum: primality iff faithful, via rational group algebra

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55573 (S703/HYP-2270). Here the archive's iff-prime conjecture is resolved for the expressly folded *pair-distance multiset on the full antipodal transversal*.

Let C=2N+1 odd and choose A⊂Z/C with exactly one from each pair {x,−x}, x≠0. Put f=1_A−1_{−A}, so f(0)=0 and f(−x)=−f(x). A is the signed AP. The folded distance multiset is equivalent to the entire ordered difference histogram R_A: the coefficient at d≠0 is the number of unordered pairs with folded distance min(d,C−d), and R_A(0)=N. In the real group ring write h=1_{G\{0}}, star=invert indices. Then
4 R_A=(h+f)*(h−f)=h*h−f*f.
Therefore two signings have identical folded spectra iff f²=g² in Q[G]. Global converse f→−f is already quotiented.

Prime C: Q[G]≅Q×Q(ζ_C), and f has augmentation zero. Since a field has no zero divisors, f²=g² implies f=g or f=−g. This proves faithfulness with no genericity or enumeration.

Composite C: choose a proper nontrivial subgroup H of size d, quotient of size b=C/d. Both odd ≥3. Pick a skew sign function a on G/H, zero at the identity coset and ±1 on nonzero inverse pairs; inflate it periodically to G. Pick a skew sign function b₀ on H, zero at zero and ±1 elsewhere on H, extend by zero outside H. Then f=a+b₀ and g=a−b₀ are legal skew signings, neither globally equal nor converse. Also a*b₀=0 because a is constant on H-cosets and Σ b₀=0. Hence f²=g². This constructs collisions for every composite C, including 25,35,49 where no single flip was available. It gives at least 2^((d−1)/2+(b−1)/2−2) distinct collision pairs modulo global reversal (each pair uniquely recovers the two signs up to independent sign reversals).

Further, along any subgroup composition chain 0=H₀<...<H_r=G (r=Ω(C)), take an independent skew sign on each nonzero quotient H_i/H_(i−1), inflate on H_i and extend by zero outside. Their supports partition G\{0}; each pair convolves to zero by the same cancellation. Flipping any subset of layers preserves the folded spectrum, producing 2^(r−1) distinct classes modulo global sign. For a prime power p^r this is sharp: Q[C] splits into Q and r cyclotomic fields, so each nonzero Fourier component has at most two choices of sign. In general the upper bound is 2^(τ(C)−2). The group ring construction is a physical sign operation; the abstract sign choices need not all be physical for non-prime-powers.

This is the same spectral-versus-named distinction as Ramanujan's positive trace-class family, but the invariant here is a cyclic additive autocorrelation. It does not change the ordinary LRC objective.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a — kind-pasteur-2026-03-22-S20ai: G_6 meta-graph -- 56 vertices, 290 edges, 292K chains
- https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20 — klein-2026-06-29-S35: HYP-3729 -- even-n/odd-n LRC = bipartite/non-bipartite via C_n; the even-fold {1..2p-1}->{1..p-1} sends n=14 to {1..6}=6 runners=proven range, M hal
- https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5 — opus-2026-03-21-S142: half-steps ⊥ {-1,0,1} — phase ⊥ sign, i²=-1, OCR=sign/residual=phase, complex roots carry oscillation orthogonal to classification

Exact enumeration: 8190 signed transversals modulo converse, C=5,7,…,27. Prime banks are injective; maximum fiber at 9, 25, 27 is respectively 2,2,4, as predicted.