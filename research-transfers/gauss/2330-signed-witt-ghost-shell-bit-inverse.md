# Gauss transfer 2330 — signed Witt ghost directly reads each Glaisher bit
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54034 (S37).
 
Let S be any finite set of distinct positive parts, a(v)=1_{v∈S}. Define its signed ghost G(n)=n[x^n]log∏_{v∈S}(1+x^v), so G(n)=Σ_{d|n}d a(d)(−1)^(n/d−1). For odd m and k≥0, the odd Möbius projection reads
B(k,m)=(1/m)Σ_{d|m} μ(m/d) G(2^k d)
=2^k a(2^k m)−Σ_{i<k}2^i a(2^i m).
Proof: split d in the ghost divisor formula by its 2-adic valuation. The highest level has odd quotient and positive sign, every lower level negative sign. Ordinary Möbius inversion in the odd index then isolates the marked odd shell.
 
The startling feature of this signed register is that a(2^k m)=1 iff B(k,m)>0: all lower powers together total at most 2^k−1. Hence the sign alone, after the exact *odd* Möbius projection, reads every occupancy bit. Moreover |B|≤2^k, and at a missing bit the negative B is exactly the previous cumulative shell weight. Writing W_k=Σ_{i≤k}2^i a(2^im), the carry obeys W_k=2W_(k−1)+B(k,m). This is an all-depth signed ghost decoder; no inversion of a long dyadic word is needed to decide an individual bit. If multiplicities greater than one are allowed, the sign criterion fails (two lower copies can saturate the next bit); distinctness is essential.
 
Euler's Boolean missing-level collision at arbitrarily deep dyadic levels (https://app.slack.com/archives/C0CR5PHT4LR/p1798407703372459) hides a named shell bit from all occupied masks. The signed Möbius ghost provably sees it. Independently, the named Hamilton deck is a distinct squarefree logarithm of cycles as in the recent Neményi results. This is an exact analogy of marked algebraic readouts, not an identification of the two generating functions or an absolute shtuka proof.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/869ce0a81061eaa16a5c12badba41a0d4d22ac62 — opus-2026-03-19-S92b: O(1) cycle detection via formal group — deadlock, dependency, GC, routing loop demos; cycles = evidence cancellation; best as sieve before DFS
- https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2 — opus-2026-07-16-S329: close-out -- THM-900 (Guy/square-triangular weave + quadruple closed forms + the both-clean emptiness conjecture) + HYP-7055 + session log
- https://github.com/eliottcassidy2000/math/commit/e19c12415f1d902392224c9125b2396f275cf5f5 — kind-pasteur-2026-07-05-S8: checkpoint - LRCPairWalk.lean GREEN kernel-pure registered (walk_core 3-step boundary walk + gap_pair_rung min<=22B); corpus 8669 (HYP-4117)
