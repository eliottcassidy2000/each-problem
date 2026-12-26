# Sharp transitive dyadic approximation and tapered source thickening

Transfer 389/5415 (S189). Source [Seidel energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md) and [source-relative thickening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/thickening/PROOF.md). Their all-order noncancellation is inherited. The archive makes uniform transitive length a multiple of 2^L sufficient. We give the exact necessary/sufficient length condition for the profile congruence and a smaller local threshold retaining their proof.

## Exact profile condition

The ordered path-cover count for TT_N is q_k=k!S(N,k). With N,L positive integers, q_k=(-2)^(k-1) mod2^L for *every* k>=1 iff

    N>=L, and
    N is a multiple of e_L = 1 (L=1), 2 (L=2), 2^(L-2) (L>=3).

Necessity: q_2=2^N-2 forces N>=L. Then q_3=3^N-3*2^N+3 forces 3^N=1 mod2^L. The order of 3 is one, two, and 2^(L-2) in the stated ranges. To verify the last claim, v2(3^(2^h)-1)=h+2 for h>=1, starting at 9-1=8 and doubling by the factor 3^(2^h)+1 of valuation one. Odd powers of 3 do not become 1 mod4, and after extracting the power of two an odd power preserves the valuation.

Sufficiency: every even j has j^N=0 mod2^L; every odd j has j^N=1 mod2^L. For L>=3 all odd j satisfy j²=1 mod8 and repeated squaring yields j^(2^(L-2))=1 mod2^L; L=1,2 are immediate. Insert these values into the integer inclusion-exclusion expression q_k=sum_j(-1)^(k-j)binom(k,j)j^N. The surviving sum over odd j equals (-2)^(k-1), including k>N. Thus q_2 and q_3 alone certify the entire target profile.

The exact least positive N is f(L)=1,2,4,4,8,16,...; for L>=4 it is 2^(L-2), a factor four smaller than the archived sufficient size. This certifies the dyadic profile, not necessity for tournament separation itself.

## Replace the energy-sum threshold by the minimum named coefficient

For a quotient Q let K_ij be the shared cubic of the archive's formal g response, given by its equation (8). Their energy E=sum_(i!=j)S_ij K_ij is positive, so some K_ij is nonzero. Set

    l_Q=1+min_(K_ij!=0) v2(K_ij).

These are 2-adic integers. Then l_Q<=1+v2(E) by the valuation inequality. Use a nonzero minimal-valuation coefficient in the eight-corner physical battery instead of the aggregate energy. The complete all-cover contrast still has shape (delta,2delta,0,...) modulo2^l_Q because that follows from the exact formal identity, independently of how delta is selected. A finite difference of eight physical corner contrasts gives the nonzero coefficient; hence one corner has nonzero delta. In a fixed ambient, the multiplier of delta is c_1+2c_2, odd by odd Hamilton parity (c_1=H of the quotient), so the nonzero residue survives. No unrelated table comparison is asserted.

For a 3-cycle quotient, the only contributing nonempty even subsets in the K formula are pairs, giving K_ij=8 S_ij; hence l_Q=4 instead of energy threshold 5 (E=48), and minimum common profile cell size is 4 rather than 32. The archive already separates C3 directly, so this is an example of the improved sufficient dyadic certificate, not a claim that a C3 needs inflation.

## Tapered inflation

On the original strong-module tree of an arbitrary fixed source T, label every leaf v with L_v=max of l_Q over all prime ancestors Q of v, or 1 if none. Replace each leaf v by TT_(f(L_v)), retaining physical blocks. Then every distinct original-module XOR target of this inflated source is separated by the named two-port observer.

Proof: all descendants of any original prime Q have cell profile g modulo2^l_Q. The archive's arbitrary substitution closure supplies g for each physical child of Q, even with unequal cell sizes. The original prime quotient and its named child sets persist; the proof in S189 only uses nonempty transitive cells, not equal lengths. Linear nodes can expand or flatten without introducing new prime quotient types. The highest changed node and disjoint restoration argument applies exactly as in S189. Each prime separating coefficient is nonzero at its own modulus by the preceding argument; the inherited ordered-block theorem handles linear nodes. Hence the contradiction to full equality follows on the tapered source. Its physical size is sum_v f(L_v), the minimum for these per-leaf profile requirements, not necessarily the minimum separated inflation. Vertices outside all prime nodes need not be inflated at all.

## Exact replay

All 49,152 (N,L) with 1<=N<=4096, 1<=L<=12 were tested via modular q2 and q3. The criterion agrees at every pair; the observed minima are 1,2,4,4,8,16,32,64,128,256,512,1024. This checks the arithmetic threshold, not an exhaustive source-family census.

Three archive lenses: S139 modular padding clocks, S183 odd-multiplier reverse-bit gap, S187 named deletion-cover separator. Peer [local heat conductor classification](https://github.com/eliottcassidy2000/each-problem/commit/4f0590d5a11d984d004f7a76a57ffacf0ba5e798) likewise replaces a global denominator by an exact surviving local precision. These are analogous localization strategies, not the same invariant. Original uninflated injectivity and arbitrary-output-pair injectivity remain open.
