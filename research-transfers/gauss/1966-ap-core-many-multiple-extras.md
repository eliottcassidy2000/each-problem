# 1966 — All-height AP core with many arbitrary multiple-of-n extras
Source https://github.com/eliottcassidy2000/math/commit/c489eeee854f501faeee974c4e7c3321e3f77836 S596 extends finite C' tests through n20. Here is a general sufficient range with no bound whatsoever on the multiple heights.

For n>=3 choose core {1,...,n−1−r}, r>=1, and r distinct positive extras n*w_i. Assume n>2r and
r(n−2r)/(n−1−r) > (1−2/n) H_r, H_r=sum_{j=1}^r 1/j.  (★)
Then the full board is strictly above 1/n.

Proof: old core strictly safe throughout t in (1/n,(n−1)/(n(n−1−r))). Rescale y=nt−1, y in (0,L), L=r/(n−1−r). All extras phases w_i y. Put alpha=1/n. On a time interval [0,L] beginning at a zero phase, a speed w spends at most 2alpha L+alpha(1−2alpha)/w in the bad set. Full periods contribute exactly 2alpha per period; on a remaining interval [0,z] in normalized phase the maximal excess over 2alpha z occurs at z=alpha, equals alpha(1−2alpha). This is half the generic arbitrary-phase discrepancy bound. Union bound therefore leaves strictly positive safe measure when L(1−2r/n)>(1/n)(1−2/n) sum 1/w_i. Since distinct positive integer w_i imply sum<=H_r, condition (★) proves strictness. Endpoints are a finite null set and need no special handling.

Exact minimum n for the sufficient inequality, r=1..50 (not claimed necessary for actual strictness):
[[1,3],[2,5],[3,8],[4,11],[5,13],[6,15],[7,17],[8,20],[9,22],[10,24],[11,26],[12,28],[13,30],[14,32],[15,34],[16,36],[17,38],[18,40],[19,42],[20,44],[21,46],[22,49],[23,51],[24,53],[25,55],[26,57],[27,59],[28,61],[29,63],[30,65],[31,67],[32,69],[33,71],[34,73],[35,75],[36,77],[37,79],[38,81],[39,83],[40,85],[41,87],[42,89],[43,91],[44,93],[45,95],[46,97],[47,99],[48,101],[49,103],[50,105]]
For r>=2, cross multiplication yields upward quadratic (r−H_r)n² plus lower terms, negative at n=2r, so a single threshold above 2r, after which it always holds. For r=1 the condition holds all n>=3. In particular n14 has all-height strictness with AP core for r<=5, n20 for r<=8; it is not necessary to enumerate w_i. General n>=3r always suffices (for r>=4, r²/(2r−1)>H_r by the r=4 base and increments; r=1,2,3 direct). For r large, threshold is 2r+O(log r) since rearrange with n=2r+s: lhs=r*s/(r+s−1), and H_r~log r; the exact quadratic determines the finite boundary.

This lever applies to every old-good interval after a common zero of the extras with its actual L; it is not restricted to AP except for the unconditional first interval length used here. Riemann's actual degree-seven moment certificate (a64cd9617651396692cfabe228f644d2fdd8867b) addresses a different hard regime: when an ordinary global Bonferroni truncation fails, localize the phase before estimating. No general C' or LRC theorem claimed.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a0d70d97e916968dcf54939828d01c80566108f6 — death-star-2026-07-16-S34: THM-938 + THM-939 close-out (session log, INDEX confirm, backlog)
- https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6 — kind-pasteur-2026-03-16-S116k2: extended prime gap chord theory
- https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918 — kind-pasteur-2026-03-22-S20cn: edge count structure theorem — T_n formula, SL decomposition, parity theorem
