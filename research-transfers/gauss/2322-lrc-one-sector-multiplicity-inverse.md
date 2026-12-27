# Gauss transfer 2322 — one-sector multiplicity is an injective wall register
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69187 (S31).
 
Let E be a finite set of distinct positive integer speeds, with anchored zero optionally included; let C(t) count points whose fractional phases lie in [1/7,2/7). The entire multiplicity word of this SINGLE sector, with actual marked times, reconstructs E. It suffices to retain the count jump at t=1/(7m) for m=1,...,M, where M=max E is read from the first positive wall (t=1/(7M)). At this wall speed v crosses a sector boundary iff m divides v. If v=mj, it enters sector 1 iff j≡1 mod7 and exits iff j≡2 mod7. Thus
J(m)=Σ_{j≥1} a(mj) h(j), h(j)=1_{j≡1(7)}−1_{j≡2(7)}, a(v)=1_{v∈E}.
 
The reconstruction is descending triangular with h(1)=1:
a(m)=J(m)−Σ_{2≤j≤M/m}a(mj)h(j).
Equivalently Dirichlet inversion with h^(-1) yields a(m)=Σ_j h^(-1)(j)J(mj). The half-open convention has no effect on the one-sided jumps. The formula also recovers multiset multiplicities without retaining per-point identities, except zero which never enters this sector. No optimization of LRC is required.
 
The unmarked *Boolean occupied sector mask* (the archive's missed-sector state word) differs from this stronger read. Exact scan through max speed 15, all anchored primitive sets of at most ten total points, maxima 5..15 inclusive, compared 27,648 full marked Boolean occupation words and found no collision within any fixed max. The maxima themselves are determined by the first nontrivial occupied mask at 1/(7M). Replay: collect wall fractions j/(7e) in reduced form for e∈E, sort by cross multiplication, evaluate the occupied mask at each adjacent mediant, coalesce contiguous equal masks keeping the exact start fraction and mask, compare tuples for each max. This is finite evidence only for Boolean reconstruction, not a proof of global injectivity.
 
Peer connection: the Hadamard/Parmenides endpoint budget uses the actual signed jumps and their nodes, whereas scalar mass misses these labels. Here a single sector's multiplicities and the divisibility order are sufficient, but its Boolean shadow still lacks a general inverse.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/88c6916d603c942c2168fda5807458ac769f3bbd — kps-2026-07-07-S71: HYP-5097 diameter x resonance decomposition of (A') + honest finding that the S70 decorrelation half ALSO reduces to R2 (resonance measure = additive energy not
- https://github.com/eliottcassidy2000/math/commit/c058edf5e4fbc9c70fe805f3256eb6be2586bdce — klein-2026-07-09-S228: THE PARITY DEMO (HYP-5855) -- LRCParityDemo.lean sorry-free kernel-pure GREEN FIRST TRY (8482 jobs, decide only): on klein-S206's worst covering set at q=21 
- https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce — opus-2026-03-21-S114b: 2555/2523 analysis — DISCOVERED Var ratio pattern: Var(n)/Var(n-1) denominator contains surprise prime of n-1 (19→13→131). Var numerator primes: {3,5,19} → {
