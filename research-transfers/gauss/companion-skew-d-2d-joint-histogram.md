# Joint skew-difference histogram for d and 2d: two-state transfer

Companion to the [peer's one-difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), not an extra counted archive transfer. Let G be finite abelian of odd order n, S uniformly skew, d order ℓ≥3, b=(n/ℓ−1)/2, m=(ℓ−1)/2. Write N_d=|S∩(S+d)|, N_2d likewise. Set
    A(z,w) = [[w,z],[1,zw]].
Then the unnormalized joint generating polynomial equals
    C_ℓ(z,w) [tr(A(z,w)^ℓ)−tr(A(−z,w)^ℓ)]^b,
where C_3=2, and for ℓ≥5,
    C_ℓ=2 [1,z] A(z,w)^(m−2) [w,1]^T.
All entries are polynomials; no Fourier field assumptions.

Proof: split translation orbits into the central <d> and paired opposite cosets. In a noncentral pair let e_i indicate equality of successive bits around one coset. The reversed complement on its opposite coset makes exactly one selected-selected edge per equal pair. Thus N_d=Σ e_i and N_2d=Σ 1[e_i=e_(i+1)], with indices cyclic. The e-word has odd weight, and each such word lifts to exactly two binary words. A_{ab}=z^b w^[a=b], so the trace with parity extraction gives precisely the factor stated (2 lifts times odd part).

On the central coset, choose m first-half bits, and fill the remaining half by reversed complement and 0 at the origin. The L=m−1 adjacent equality bits are unrestricted and have two lifts. N_d=Σ e_i; the distance-two pairs internal to the half contribute Σ_(i=1)^(L−1) 1[e_i=e_(i+1)], the middle seam contributes 1−e_L, and the antipodal edge and edges incident to zero contribute nothing. For ℓ=3 both central counts vanish. This yields the row-vector expression. Independent orbit choices multiply. Direct central replay: all 510 first-half words for ℓ=3,5,...,17 match these formulas.

## Exact covariance and conditional reads

For ℓ≥5, any three distinct bits in an odd-weight cyclic ℓ-word are independent fair bits (parity affects only the full ℓ-variable moment). The covariance of each e_i with each equality flag 1[e_j=e_(j+1)] is zero, even when i is one of the two positions, by conditioning on e_i. The central equality sequence is also independent fair bits; its lone seam 1−e_L has covariance −1/4 with Σe. Therefore **Cov(N_d,N_2d)=−1/4 for every ℓ≥5 regardless of n or ℓ**. Marginal variances (n−3)/8 give correlation −2/(n−3). For ℓ=3, 2d=−d and the two counts coincide exactly, giving variance (n−3)/8 (degenerate for n=3). This is a genuine two-read seam scar invisible to either marginal.

If the central equality weight is k, the conditional mean second count is L−k(2(L−k)+1)/L for L≥1. In a noncentral paired orbit conditioned on weight k (odd), the conditional mean is ℓ−2k(ℓ−k)/(ℓ−1). Both follow by counting disagreeing adjacent pairs under the uniform fixed-weight law. The full distribution, rather than only this regression, is two-state transfer; multiple orbits retain their weights separately before summing.

Archive lenses: [binary reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), and [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) explain why the cyclic trace and open boundary vector must stay separate. No global Erdős #142 extremal result follows.
