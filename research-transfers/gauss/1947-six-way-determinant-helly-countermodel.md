# Transfer 1947 — six-way minimal determinant-language obstruction at n=14

Source https://github.com/eliottcassidy2000/math/commit/98f3394e7cb3c6a9231502693e3fe56372f1b693 (Codex S599 / HYP-2144).

For a rational open old-good component (L,R), containment in one closed killer cap of v=nw is equivalent to
 ceil(nw R−1/n) ≤ floor(nw L+1/n).
This is a literal two-block integer feasibility condition. It automatically implies w≤2/[n²(R−L)] and the interval for the center integer has length<1, so never two centers. The archived samples' singleton/pair empty certificates are not a generic Helly theorem for such rational component languages. We give an exact countermodel in the same signed endpoint convention, but NOT an old runner realization.

Choose distinct primes p_1,...,p_r<n. Put P=product p_i, W=P−1. For each p choose a narrow interval I_p about center 1/(np), with each side shorter than 1/(2n²W). For all w∈[1,W], if p|w the center is exactly a killer cap center and the whole interval lies strictly inside its cap. If p∤w, center distance ||w/p||≥1/p>1/n, so containment fails at the center. Thus the allowed multiplier language of I_p is exactly multiples of p in [1,W]. Intersection of all r languages is empty, since any survivor must be a multiple of P>W. Omitting the p-language admits the witness P/p≤W that satisfies all other languages. This proves Helly number AT LEAST r for the abstract two-block languages in a contiguous bounded multiplier window.

The intervals can be made to have literal signed endpoint format from runner owners: put M_L=2nW+2 (≡2 modn), M_R=2nW+n−2 (≡−2 modn); choose L=(M_L−1)/(n p M_L), R=(M_R+1)/(n p M_R). The left numerator is +1 mod n, the right −1 mod n, with owners p M_L and p M_R. Both deviations from the center are <1/(2n² W). The intervals for distinct p are disjoint (their centers' separation is at least 1/[n p_i p_j], whereas W≥p_i p_j−1 when r≥2; direct stronger bound follows from their individual half-widths). Their endpoints need not be individually reduced; the signed-owner format is the relevant requirement.

At n=14 take p=2,3,5,7,11,13; W=30029. These six signed component languages are minimally infeasible, and each proper subfamily admits its exact missing-prime witness:
[{"p":2,"L":[840813,23542792],"R":[840825,23543072],"witness":15015},{"p":3,"L":[840813,35314188],"R":[840825,35314608],"witness":10010},{"p":5,"L":[840813,58856980],"R":[840825,58857680],"witness":6006},{"p":7,"L":[840813,82399772],"R":[840825,82400752],"witness":4290},{"p":11,"L":[840813,129485356],"R":[840825,129486896],"witness":2730},{"p":13,"L":[840813,153028148],"R":[840825,153029968],"witness":2310}]
Executed 180174 exact BigInt floor/ceiling checks for all six languages and w≤W. As n increases the abstract Helly lower bound grows with the number of primes less than n. Even at n14, a blanket pair or four-row bound is false for this class of rational signed endpoint languages.

Scope: these intervals are engineered independently. We do not assert they occur simultaneously as the connected components of one physical G(S') from n−2 runner speeds, nor that the earlier dominance cutoff is exactly W for some runner set. Establishing extra constraints imposed by that common old-good set is precisely what could still make pair-Helly possible in the actual residual. This result isolates the missing hypothesis rather than mislabeling a countermodel as a Lonely Runner failure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631 — codex-2026-06-05-S652: order tangent handoff entries
- https://github.com/eliottcassidy2000/math/commit/b263221ee37bc63f50761e0148e3530ab7095157 — opus-2026-07-01-S9: HYP-3781 -- creative geometry of the transition. (1) EQUIDISTRIBUTION BAND-BARRIER: construction=interval band-gap 3 all n; beaters band-gap 4 (thin shell); spread equidistributes ~1.5 ln n; shell collapses at transition (character-sum mechanism, grounded, not proof -- sharp version = all-moduli Erdos-Turan). (2) covering = integer program over the Toeplitz-PSD hyperbolicity cone (barrier=HYP-3769). (3) FAREY BRIDGE: the two hyperbolics (cone vs geometry) meet at the Farey tessellation of H, glued by the Dedekind cocycle -- refines mac-mini HYP-3780. (4) Morse/Borsuk-Ulam leads
- https://github.com/eliottcassidy2000/math/commit/f93477091486c02ba244ce88eb2148f7fa92d459 — codex-2026-06-05-S653: add Basel pi period carrier

Euler–Heegner boundary carriers, the equidistribution band barrier and the pi trace/norm arithmetic each expose the difference between a local admissible relation and realizable global geometry. Here endpoint format alone cannot recover the observed pair-Helly phenomenon.
