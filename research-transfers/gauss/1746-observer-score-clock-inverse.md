# Transfer 1746 — the whole observer-score clock uniquely reads the speed multiset

Source https://github.com/eliottcassidy2000/math/commit/6a063168a670fd64d7d3cb7f6690de52e0f25474 (S517/THM-385). Status: exact deterministic reconstruction result, no LRC reachability claim.

Let n≥3 be known, and B(t)=#{v: ||vt||<1/n} be the marked observer's blocker score as in THM-385, for a multiset of n−1 positive integer speeds bounded by H. At the named test times t_h=1/(nh), h positive integer, speed v is a blocker iff min(v mod nh, nh−(v mod nh))<h. In particular all v<h block, v=h is safe, and h≤v≤(n−1)h are safe (including both endpoints).

This immediately yields a triangular exact inverse. Start h=H and descend. Subtract the known contributions of already recovered v>h using the residue test. The remaining B(t_h) is exactly the number of still unknown speeds strictly below h, since their upper bound is h. Subtract it from the remaining multiset size to obtain the multiplicity at h. After h=2 the remaining speeds are all 1. Thus H−1 prescribed reads suffice even with repeated speeds; in particular two full score clocks agreeing at these times have exactly the same multiset. This is an exact physical reconstruction from a scalar *time function*, unlike one fixed-time score or unmarked H.

An adaptive inverse takes O(r log(H+1)) reads, where r is the number of distinct speeds. Maintain upper bound U on every unknown speed and counter R of unknown multiplicity. Choose h0=ceil(U/(n−1)); throughout h∈[h0,U] the residual score after subtracting known speeds is exactly the number of unknown v<h. Query h0. If all R are below h0, set U=h0−1 and repeat. Otherwise binary search the largest h in [h0,U] with residual score<R. That is exactly the maximum unknown speed. Its multiplicity is R minus the residual at h, recover it, and set U=h−1. A successful stage costs at most O(log H), and all unsuccessful geometric reductions across the run cost O(log H), because n−1≥2 and U only decreases. This does not falsely assume global monotonicity of B(t), which fails due wraps; the upper-bound invariant prevents those wraps in each search window.

For distinct r=n−1 speeds, any exact adaptive protocol with blocker scores only has worst-case lower bound ceil(log_{r+1} binom(H,r)) reads by the number of possible response branches. Repeated speeds give the analogous multiset count. This lower bound is informational, not a claim the displayed algorithm is optimal.

Replay: all 2,366 increasing speed sets of sizes 2..5 inside [1,13] at their respective n=3..6, using the literal integer residue read and subtracting known contributions during adaptive search. Every set recovered; maximal query count of this implementation (including repeated reads) was 29. The threshold 1/n belongs to the original n throughout; deleting known contributions does not change it.

The result complements Littlewood's batching ambiguity: if the whole score clock can be queried on named times and original exact threshold convention is retained, scalar scores contain the speed labels in their variation. It is not a claim that ordinary time samples, unmarked geometry, or any particular finite observer score certify a source hit.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e — codex-2026-06-22-S87f: document Three-Node Attack and zeta(2) floor (commit ab8cb19e)
- https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e — opus-2026-07-05-S76: HYP-4099 LRCWindowMargin13.lean SORRY-FREE kernel-pure (13-band one-window peel; rigidity consumer beta=1/12 threshold 144 = 12B meshing with the k<=11 CRT sweep; hdich window leg done) + registered + logs; corpus green 8655
- https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9 — kps-2026-06-22-S38: session-log (anatomy of a tight set, 8 conditions)
