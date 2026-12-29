# Nine offsets have unconditional c-averaged safe mass at least 2/147

Keep the [eight-offset problem's](https://github.com/eliottcassidy2000/each-problem/commit/73bbcfa968c64918a99b7639545e864e6ac8f64a) two independent Haar coordinates x,c and nine distinct integer offsets. Let C count offsets a with ||ax−c||<1/14. Then Pr(C=0)≥2/147, with no assumption on the offsets and no restriction to a fixed safe core.

We have E C=9/7 and E(C)_2=72/49 by the two-coordinate torus map. For three sorted offsets a<b<d put q=(d−a)/gcd(b−a,d−b). Conditional on the two endpoints, the middle has q equally spaced phase lifts, so the triple moment probability is ≤ceil(q/7)/(49q). Only arithmetic progressions have q=2 and budget 1/98. Every other triple has q≥3 and budget ≤1/147: for 3≤q≤7 check directly, and q≥8 uses ceil(q/7)≤(q+6)/7≤q/3.

In any set of nine distinct real numbers there are at most 16 three-term arithmetic progressions: at index i the middle pairs inject into both the i−1 lower points and the 9−i upper points, giving the summed bound 16. Hence E(C)_3≤6(16/98+68/147)=184/49. The integer moment minorant
    P(C)=(1−C)(C−3)(C−4)/12
equals 1 at zero and is nonpositive at every positive integer. In falling factorials it reads 1−C+(5(C)_2−(C)_3)/12. Averaging gives 1−9/7+(360−184)/(12·49)=2/147. The threshold uses a pair of adjacent roots, not the terminal root 9.

Three archive connections: [exact AP endpoint](https://github.com/eliottcassidy2000/math/blob/52e71f44e8ecbfab4474b7ad29d2ae40083b0910/04-computation/lean/TournamentH7/TournamentH7/LRCAPTight.lean) keeps the equal-spacing exception named; [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) motivate falling factorial moments; [the adaptive adjacent-pair LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) motivates using the right integer roots. This gives neither a core-conditioned bound nor a general Lonely Runner theorem.
