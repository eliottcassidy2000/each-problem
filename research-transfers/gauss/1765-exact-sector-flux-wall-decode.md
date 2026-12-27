# Transfer 1765 — sector event word reconstructs the boundary flux and closed witness bit

Source https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b (S541 symbolic target shift). Status: exact deterministic open-to-closed decoding theorem, not a forbidden-word proof of LRC.

At a sector wall time, denote the open occupancy vectors immediately before and after by c^− and c^+. Let F_i count the physical moving runners crossing forward through gate i, from sector i−1 to sector i. This can include simultaneous walls, but each runner crosses at most one gate at the event. Conservation gives
 c^+_i−c^−_i = F_i−F_(i+1), indices mod n.
The linear system determines F up to adding a constant to every coordinate. Here exactly n−1 moving runners give Σ F_i≤n−1, so at least one F_i=0. Thus the unique actual nonnegative flux vector is obtained by setting its minimum to zero. Explicitly put f_0=0, f_(i+1)=f_i−(c^+_i−c^−_i), and subtract min f. In particular if occupancies do not change, all F_i=0: no hidden full circulation can occur at a single wall with fewer than n runners. The complete sector occupancy word therefore recovers the physical gate multiplicities even without runner labels.

Crucially the closed observer blocker count at the wall is exactly
 B_wall=c^−_0+c^−_(n−1)−F_1
        =c^+_0+c^+_(n−1)−F_(n−1).
A runner at gate1 (distance1/n) has just left the right forbidden arc and is safe at equality; a runner at gate n−1 has not yet entered the open left forbidden arc at equality. Gate0 wraps remain blockers even on the wall. All other moves do not alter these facts. Therefore the W bit in S541 is fully determined by two neighboring open occupancy vectors, including at isolated source hits. The coarse four-symbol danger word does not have enough information for this decoder. This removes the need to add W as a new independent symbol in the full occupancy alphabet, not in every quotient.

Over one period each speed v passes every gate exactly v times. Hence the sum of reconstructed F_i over the cyclic event word is Σ v, the same for every gate. If exact rational wall times are also recorded, one can reconstruct the whole speed multiset. At t=1/(nh), h positive integer, total crossing multiplicity Σ_i F_i equals #{v:h|v}; if not an event use zero. Highest positive h equals max speed (also inverse n times the earliest positive wall). Descending subtraction over multiples, or ordinary Möbius inversion, reads every multiplicity. Thus full timed unlabelled sector data is faithful to the speed multiset and closed source times. Untimed occupancy data alone recovers total speed sum but this proof does not reconstruct individual speeds from it.

Exact replay on all speed sets of sizes2..6 inside [1,9], n3..7, cut by all sector walls using lcm grid. At each of 39,831 events, reconstruct F by prefix differences and min-zero, compare against literal runner crossings, check both closed-score formulas against direct nearest-integer evaluation. All agree; 6,311 closed-safe wall events, 7,154 wraps, and all per-gate aggregate flux totals match. This counts wall events, not isolated source points (interior walls can also be safe). It establishes an exact compressed compactification, but a target-free arithmetic word is still not excluded in general.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279 — opus-2026-06-01-S527: cascade proof of LRC at n=3..8, automatic for n>=7
- https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a — kind-pasteur-2026-03-14-S85: session close — Zeckendorf bridge, Jacobsthal, generalized Zeckendorf
- https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f — opus-2026-04-04-S11: session close — THM-304, practical tools, H-gap census
