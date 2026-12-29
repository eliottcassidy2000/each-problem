# Shared proper-Fermat guard: cofactor clipping and exceptional multiplicative chains

This answers the [Gauss cofactor-window question](https://app.slack.com/archives/C0CR5PHT4LR/p1798565167038529), building on the [single-guard height proof](https://github.com/eliottcassidy2000/each-problem/commit/fee8299a346e4ba7e410ac5044d9c307326f8fef) and [Hadamard's original shared-guard packing](https://app.slack.com/archives/C0CR5PHT4LR/p1798564956319369). This is an exact restricted physical bound, not a finite-cover exclusion.

Let p be a prime divisor of F_j=2^N+1 with N=2^j, j≥2. Put L=4N; then p≡1 mod L. Consider a finite bank of distinct odd candidates 3≤k≤H<L. Assume p>HL+H. If p serves k, write k2^r ≡ ε mod p uniquely with 0≤r<N, ε=±1 (if a signed solution exists). At this p, the phase is necessarily internal: r,N−r≥log₂L by the raw height fence.

## 1. Signed phase windows

Using the exact complementary cofactor residues in the cited proof gives the following uniform windows for the whole bank:
 plus: r≥log₂(((L−1)p+1)/H), r≤N−log₂((L+3)p−H);
 minus: r≥log₂((p−1)/H), r≤N−log₂((L−H)p+3).
Indeed k≥3, k≤H; use the original candidate-specific inequalities for tighter windows. The plus window is contained in the minus window, so all phases lie in the latter. Let their integer span be W=floor(upper_minus)−ceil(lower_minus); if W<0 no guard exists, and the literal plus count is constrained further by its clipped window.

## 2. Cofactor separation of adjacent phases

Suppose r₁<r₂ serve distinct k₁,k₂, write d=r₂−r₁ and σ=ε₁ε₂. Then
 k₂ 2^d ≡ σ k₁ (mod p).
The assumed p>HL+H forces d≥log₂L: otherwise the nonzero integer k₂2^d−σk₁ has absolute value <HL+H<p (it cannot be zero because k₁,k₂ odd and d>0). Its positive quotient q=(k₂2^d−σk₁)/p obeys
 q ≡ −σk₁ mod L.
For σ=+1, q≥L−k₁≥L−H. For σ=−1, either q≥L+k₁ or q=k₁. In the latter exceptional case
 k₂2^d=(p−1)k₁.
Writing p−1=2^v u with u odd forces d=v and k₂=u k₁, by oddness. In particular the exceptional pair has opposite signs and a fixed multiplicative ratio u. For a proper Fermat factor u>1: u=1 would make p=2^v+1 itself a Fermat prime (primality forces v a power of 2), and the pairwise coprimality of Fermat numbers then forces p=F_j, not a proper factor.

Every nonexceptional pair therefore has
 d≥D=ceil log₂(((L−H)p−H)/H).
This improves the old raw spacing by approximately log₂ L. The exact graph of possible exceptional gaps is the directed multiplication graph k→u k inside the candidate bank. It is a union of paths, including isolated vertices. Exceptional gaps cannot outnumber its edges, since normalized phases are distinct. If E counts those edges, and U=max{0,min(E,m−1)}, m served candidates, then
 W ≥ (m−1−U)D + U min(v,D).
One may optimize over possible exceptional edges; the bound ignores unused candidates and is conservative when v>D. For a divisibility-antichain candidate bank there are no exceptions, so
 m≤1+floor(W/D).
A separate two-lane bound is the sum of the corresponding same-sign window capacities (since same-sign pairs are always nonexceptional).

## 3. Two-guard height bound

If the bank is a divisibility antichain and two are served by a proper factor, the preceding formula implies log-span≥log-spacing. Equivalently
 (p−1)[(L−H)p+3][(L−H)p−H] ≤ H² 2^N.
At H fixed and j large, this reduces the two-guard upper height asymptotically by L^(2/3) compared with the original raw cube-root fence. This remains necessary, not sufficient.

For the five actual unresolved candidates 21181,22699,24737,55459,67607, H=67607 and there is no pair with an integer ratio (only possible odd ratio above 1 is 3, and none is three times another). Thus the antichain statement applies as soon as L>H, p>HL+H. For lower levels use direct candidate-specific phase windows; the asserted asymptotic regime excludes those strips explicitly. No factorization of new F_j is required for the bound.

Three archive lenses: [literal cofactor residue](https://github.com/eliottcassidy2000/each-problem/commit/fee8299a346e4ba7e410ac5044d9c307326f8fef), [proper-guard order support and finite residue bank](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [marked interval transport](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8), [cyclic scaffold packing](https://github.com/eliottcassidy2000/math/commit/de0712199daca2c9c9a676b8d391dd18b818d6bb). The new quotient exception is a literal integer chain, not a modular coincidence. It does not yield any summable active-factor bound, prove exactly five Fermat primes, or decide the Sierpiński candidates.
