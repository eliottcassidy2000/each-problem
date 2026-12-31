# Exact local-to-global rigidity: the entire AP loneliness profile is a Farey tent bank (S584)

Actual [S584 source](https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55) correctly identifies the primitive clock witnesses for AP {1,...,n−1}, but the asserted global time-unit symmetry is not correct away from the marked clock. The following exact all-order formula replaces the qualitative rigidity argument and gives every local maximum, not only global optimizers.

Let m≥1, F_m the Farey sequence of reduced fractions with denominators ≤m. Write f_m(t)=min_{1≤v≤m}||vt||. For consecutive Farey fractions a/q<b/s, for EVERY real t in that closed interval,
```
f_m(t) = min(qt−a, b−st).
```
Its unique local maximum inside this gap is the mediant t*=(a+b)/(q+s), height 1/(q+s), with left slope q and right slope −s. Thus the AP is exactly a concatenation of Farey tents. At the global height 1/(m+1) the peaks are precisely the primitive numerators modulo m+1; the left/right slope pair is the two respective Farey denominators, hence depends on the inverse numerator.

## Proof

There is no rational center j/v with v≤m in the open gap, by consecutive Farey property. For each v, ||vt|| on this gap is the minimum of affine nonnegative distances from the nearest bounding centers; consequently it is concave there. The pointwise minimum of all these concave functions is concave (its hypograph is the intersection of convex hypographs). At the endpoints f_m=0 because q,s≤m; everywhere it is bounded above by qt−a and b−st, supplied by the two endpoint speeds.

At the mediant, the determinant-one identity proves the fraction is reduced. Since q+s>m, no speed v≤m annihilates that denominator, so ||v t*||≥1/(q+s) for every v. The two named endpoint speeds achieve that value. Concavity of f_m now puts it above each of the two straight chords joining the endpoint zeroes to mediant height 1/(q+s); these chords are exactly the claimed upper tent. Equality throughout follows.

Consequences:
- All local peaks indexed by ordered coprime denominator pairs q,s≤m, q+s>m; each height lies between 1/(2m−1) and 1/(m+1) for m≥2.
- At any threshold h>0, the exact strict-safe measure is Σ_{gaps}(1−h(q+s))_+/(q s). Each positive summand corresponds to exactly one safe component. This extends the preceding [basepoint measure formula](https://github.com/eliottcassidy2000/each-problem/commit/67bc29076b5188c6e0f76828349ac7ae80e2d64f) to every real threshold.
- At a primitive j/(m+1), the binding speeds are a=j^−1 mod(m+1) and m+1−a, and the local slopes are +a and −(m+1−a) (read which one has residue +1). Thus unit-related global peaks have equal height but different local slopes. They are not locally isometric as time profiles generally.
- The claimed modular unit permutation controls the *marked rational clock*, not the whole real-time function. For an integer unit u>1, sufficiently small positive t has f_m(t)=t but f_m(ut)=ut≠t. In particular the global unit-invariance extrapolation fails; the correct global structure is the determinant-one Farey adjacency, not a real-time group action.

Exact check: for every m=2,...,50, every Farey gap, at its two endpoints, mediant, and two half-interval midpoints, a direct all-speed integer remainder calculation agrees with this formula (67,260 checks). The concavity proof establishes the intervening continuum and all m.

Three archive lenses: [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's rational-aperture compiler keeps one pinned phase interval; here each interval has a complete exact two-endpoint profile. This is a theorem for APs, not a characterization of all extremal LRC inputs.
