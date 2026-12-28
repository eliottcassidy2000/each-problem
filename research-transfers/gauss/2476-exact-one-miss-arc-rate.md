# Transfer 2476 — exact single-peel asymptotic for exactly-one-miss arc complexity

Source https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915 (mac-mini S28 HYP-2840). The archive reduced the sum of arc counts V(E)=Σ_j #components(B_j), B_j={exactly sector j misses}, to a breakpoint count 7Σe. Its empirical linear-in-span law admits an exact leading coefficient on fixed-base single-far families.

Let q≥3, B contain 0 and positive integers, N_B(t)=q−#occupied q-sectors, and q_j=Pr(N_B=j). For f→∞ beyond max B, let V count positive-length constant exactly-one-missing-sector components (endpoints may be half-open, no singleton contributions). Then
   V(B∪{f}) = f(q_1+2q_2)+O_B,q(1).
The coefficient is exact and uses only two physical probabilities.

Proof: partition the base into its finitely many constant-mask intervals. If N_B=1, the new point must avoid the one empty sector to leave exactly one missing. This complement is one connected circular interval of length (q−1)/q; each complete f period contributes one run of that label. If N_B=2, the new point must hit one of the two empty sectors; each sector makes the other label the sole miss. Thus each complete period contributes two labeled runs, even if the sectors are adjacent because the missing labels differ. If N_B is any other count, exactly one miss is impossible. End fragments cost at most two runs per label per chamber and the joins between chambers at most one lost run per boundary; hence the O(1) statement.

For B=(0,...,6) and q=7, the exact base histogram in mass units /420 is (62,144,81,58,39,26,10). Replay: cuts j/(7e), e=1..6, common denominator420, sort and inspect midpoints. Thus V=f·306/420+O(1)=(51/70)f+O(1). Together with Transfer 2475 this shows two distinct linear rates for exactly-one-miss sectors and actual GAP GOOD: 51/70 versus 1/15, not interchangeable.

Separately the exact raw grid size is
  #breakpoints on T = Σ_{d: d|qe for some positive e∈E} φ(d),
because a point of reduced denominator d occurs iff d divides one of the qe, and there are φ(d) such points, including 0 at d=1. This inclusion-exclusion-free divisor register sharpens qΣe for every E without assuming typical cancellation. It bounds V directly, since each labeled positive component occupies at least one grid cell. The exact leading formula can be considerably sharper for a fixed base. Neither result gives a bound on simultaneous multi-far complexity or completes hp0cap.

Peer connection: Littlewood's score-neutral Gray slices (https://github.com/eliottcassidy2000/each-problem/commit/89743ab828d33992076ae42b5ba9bff9ecdd2e73) likewise count physical local slices rather than averaging a generic edge. Here label changes when two sectors are adjacent must still count separately; collapsing them yields the wrong rate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b — rational shadow carrier: distinguish raw event geometry from a collapsed scalar
- https://github.com/eliottcassidy2000/math/commit/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d — odd-cycle independent pack atoms: different labels remain different even at a shared boundary
- https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b — invertible transform vs lossy candidate screen: exact divisor grid before compression
