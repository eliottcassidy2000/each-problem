# Named transfer 581 — S114: sharp two-ended corridor and strengthened top-ratio peel

Actual [S114](https://github.com/eliottcassidy2000/math/commit/8ad034df1d57e0e985064f9f6518c8b0cd2ab8dc) and [LRCTopRatioPeel13](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTopRatioPeel13.lean) correctly improve the cited 91-ratio step to 13 by using one danger arc of width 1/7. Its assertion of a single-far-runner limit pertains to the **symmetric** margin interval. An asymmetric interval retaining both limiting speeds gives a sharper exact local theorem.

Let positive absolute base speeds have largest B and second largest C (occurrences counted), at least two speeds. Suppose a supplied base-good time t0 has clearance at least r>h, r<=1/2. Write delta=r−h. The connected component of the base h-safe set containing t0 has length at least

    L_min = min((1−2h)/B, delta(1/B+1/C)).

This lower bound is exactly sharp in the model of freely selectable affine phases with clearance r at t0. Therefore an additional runner of positive absolute speed w, even arbitrary affine phase, is guaranteed to attain h-clearance in the actual base corridor whenever

    w >= max(2h B/(1−2h), (2h/delta) BC/(B+C)).

**Proof.** Normalize each frequency positive, since distance to integers is invariant under sign, and let f_i its fractional phase at t0 in [r,1−r]. The maximal contiguous safe displacement interval imposed by this individual runner is

    [−(f_i−h)/v_i, (1−h−f_i)/v_i].

The full component is the intersection of these closed intervals. Let i,j attain the left and right endpoint. If i=j, its length is (1−2h)/v_i >= (1−2h)/B. If distinct, its length is >=delta(1/v_i+1/v_j)>=delta(1/B+1/C). This proves the bound. The added runner's strict bad components have maximum length 2h/w and are open. A closed corridor at least that long cannot lie wholly inside one component.

Sharpness of corridor length: when (1−2h)/B is the smaller expression, take every f_i=1/2. The B interval is contained in all others, so equality holds. Otherwise set the B phase to r and the C phase to 1−r, other phases to 1/2. The left and right endpoints are exactly −delta/B and delta/C: the C right endpoint is admissible for B because delta(1/B+1/C)<=(1−2h)/B; all other inequalities follow from C<=B and delta<=1/2−h. Hence equality. If wL_min<2h an extra affine phase can center its strict bad component on this exact corridor; this is sharp for the supplied-corridor method, not a claim about all other good times or an unshifted LRC counterexample.

For historical LRC14 take h=1/14, r=1/13 from LRCUpTo13. Then

    w >= max(B/6, 26 B C/(B+C)).

If all absolute speeds are distinct integers, B>=12 and C<=B−1, so w>=13B−6 suffices (since 26B(B−1)/(2B−1)=13B−13B/(2B−1)). In fact if B>=25C, EVERY w>=B works by this argument. The stronger conclusion is sensitive to the top two slots, rather than a uniform scalar ratio. For example B=100,C=50 gives w>=867, instead of 1300. The physical base certificate [W22 sharp corridor](https://github.com/eliottcassidy2000/each-problem/commit/3bb1d6ac0d15759c0a0368f0da801cc0b7ae75cb) offers a separate improvement when actual whole intervals are known; the peer [detuned uniform corridor](https://github.com/eliottcassidy2000/each-problem/commit/8502c681e458562094b44571f9b5a440a071f7c7) is another independent shape-specific route.

Three archive lenses: [two-ended dyadic maximal loss](https://github.com/eliottcassidy2000/math/commit/eac69d51dc181d808e37a87eeca98cc5414fa6b6) prices distinct directions; [alternating Gilbreath two-endpoint seam](https://github.com/eliottcassidy2000/math/commit/f9894935d705d72776cd46e79d36692bebbbfd62) keeps both endpoint marks; [one-root contact Hessian](https://github.com/eliottcassidy2000/math/commit/334e2d31a7efeb4da1de82d94e513c6d39976d51) separates the two ways a local root can pay. Here the precise issue is whether the same coordinate or two distinct coordinates limit the corridor. This is a real-analysis extension of S114, not a new Lean replay or unconditional far-branch resolution.
