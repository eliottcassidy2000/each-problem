# Named transfer 680 (KPS 2026-07-04 S5): sharp two-far arbitrary-phase connected peel

Archived source [S5](https://github.com/eliottcassidy2000/math/commit/d29b06add7acce258122f2d37827f30252913d53), actual frozen [LRCDominantPeel.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCDominantPeel.lean) and [LRCOneSwapLadders.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCOneSwapLadders.lean) read. The source uses a closed base interval, then one fast danger gap. The strict hypothesis w>13B can indeed be replaced by >= at the scalar geometry level. The six residue ladders establish explicit witnesses, not all upper bounds; the [peer exact interval-cap transfer](https://github.com/eliottcassidy2000/each-problem/commit/e10c39fe6f6b75df244980076d9af6cd9823171e) strengthens these and covers multiple arbitrary-phase gates by individual danger mass. We give an alternative genuinely sharp connected COMPONENT result for two arbitrary-phase gates, extending the [actual unshifted two-runner component replay](https://github.com/eliottcassidy2000/each-problem/commit/eb8d2580e1490f11ed06ad56f8729413be2b33d9).

## Exact arbitrary-phase two-runner hole

Let beta in (0,1/4), b=2beta, 0<v<=w. For arbitrary real phases alpha,gamma the bad sets are {t: ||vt+alpha||<beta}, {t: ||wt+gamma||<beta}. Let A=bw/v, f={A}. Then the supremum over phases of lengths of connected components of their open union is exactly

    L*(v,w;beta) = [A+b+1_(f>1-b)(1-f)]/w.

This piecewise expression has a genuine upward jump from the right at f=1-b. Equality f=1-b is the SHORT branch because the bad intervals are open and mere endpoint contact cannot join them. In particular every closed interval of length >=L* contains a point safe for both, uniformly in phases; below L* an adverse phase pair covers a closed interval of the specified length.

Proof. Scale time by w. Fast bad intervals are translated copies of (0,b) mod1. Slow intervals have length A and their safe gaps have length (1-b)w/v > b (since b<1/2 and w>=v). Hence one connected component of the union contains at most one slow interval: without an intervening slow interval a connected chain across its safe gap would need a single fast interval of length >b. Components containing no slow interval have length b. For a slow interval [x,x+A] with endpoints understood as open in the union, put θ={x} relative to fast start. Left extension is θ if 0<θ<b, otherwise zero. Right extension is b-u for u={θ+A}∈(0,b), otherwise zero. At exact coincidence with a fast endpoint, one-sided extension is zero unless that endpoint is strictly interior; no closure convention adds a bridge.

If only one side extends, total extension is at most b. If both extend without wrapping θ+f mod1, their sum is b-f<=b. If both extend with wrapping, θ+f>1 and θ<b imply f>1-b, and the sum is b+1-f. Conversely when f>1-b choose 1-f<θ<b, giving exactly this latter extension. Otherwise θ approaching b from below yields a left extension approaching b (the right contribution is nonnegative), so b is sharp as supremum. The phases can freely position the resulting component. This proves both inequalities and the claimed sharp refusal of an open cover at the closed interval of exactly L*. The argument includes v=w (A=b, no wrapped double extension).

## New two-dominant peel for LRC(14)

Suppose the eleven base runners have witness clearance >=1/12 and maximum B. Their closed 1/14 interval has length 1/(42B). For two remaining speeds v,w as above, the exact arbitrary-phase test
    (w/v)/7+1/7+1_({w/(7v)}>6/7)(1-{w/(7v)}) <= w/(42B)
is sufficient for all thirteen runners to reach clearance 1/14. No covering divisibility hypothesis. The lower-order witness is explicit input (or use LRC(12)); this does not imply unrestricted LRC(14).

A strict new example: v=7B,w=90B. Then f=41/49<6/7; L*=1/(49B)+1/(630B)=97/(4410B)<1/(42B). The individual cap criterion at this same length fails, even with non-strict inequality: v contributes 1/(49B), w contributes 3/(630B)=1/(210B), whose sum 37/(1470B)>1/(42B). Also v<12B and w<13v, so neither the equal-threshold two-dominant peel nor the single dominating runner condition covers it from their respective estimates. This is a nonempty, genuinely unequal-speed sector, not merely restating the old sum cap.

## Exact finite check

For integer grid scale 1000, b=20,40,...,480, A=b,b+17,...<=6000, θ=1,8,...<1000, checked the extension bound directly on 1,162,590 triples. All passed. Recreate:

    for b in range(20,481,20):
      for A in range(b,6001,17):
        f=A%1000; cap=b+(1000-f if f>1000-b else 0)
        for theta in range(1,1000,7):
          u=(theta+A)%1000
          left=theta if theta<b else 0
          right=b-u if 0<u<b else 0
          assert left+right<=cap

Endpoints are treated by the proof above, not numerical epsilon tolerances. The piecewise model permits arbitrary phases, hence no missing joint phase assumption. It gives no conclusion about the unresolved compressed core in general.

## Fresh archive lenses and peer connection

The exact support cutoff is analogous to the [marked contact graph](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862), the [gap race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer exact mass cap transfer and the connected unshifted two-runner register cited above motivate preserving strict boundary overlap rather than approximating bad mass. No independent Lean kernel replay was performed.
