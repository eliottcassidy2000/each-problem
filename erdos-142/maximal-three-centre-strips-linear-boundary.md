# Erdős #142: maximal strips remove the square-root boundary loss

Extend the [three-centre periodic strip certificate](https://github.com/eliottcassidy2000/each-problem/commit/164847c962134feb50333f90398b3bbae048a844). Use its separated physical shores, a<b<c, h=b−a, k=c−a, k/gcd(h,k)≥3, and a consecutive lower interval J of W eligible sites. Keep exactly the same local constraints as in that certificate. The number Q of omitted physical sites now obeys the uniform bound

    Q ≥ ceil[(3/5)(W−4h−2k)_+].

In place of the previous O(sqrt(Wk)+h+k) boundary cost the new cost is O(h+k), without any change to the local state potential or the assumptions on the prescribed core.

## One maximal strip per longitudinal residue

Let J=[u,u+W−1]. The valid bases t with all three transverse sites present are the interval I=[u,u+W−1−4h] of length X=(W−4h)_+. Partition I into classes modulo 2k. In every nonempty class take its full string of bases t,t+2k,… of length N_r and their copies at offsets 2h and 4h, together with their reflected upper sites. This is a single injective 3×N_r strip. Every physical lower site occurs in at most three strips: for a named transverse row j, it determines its unique base by subtracting 2hj, and that base occurs in only one class. Reflection gives the same assertion upstairs. This is exact row accounting, not independence of overlapping strips.

The source certificate gives at least ceil(9(N_r−1)/5) holes for N_r≥2; the bound zero also holds for N_r=1. Summing over r, divide by at most three incidences per physical hole. Since sum N_r=X and precisely min(X,2k) classes are nonempty, sum(N_r−1)=(W−4h−2k)_+. Take the ceiling. The boundary term is spent once per longitudinal residue and once at the transverse fringe, not once per arbitrarily chosen fixed-size window.

## Exact integer refinement

If M_n is the local maximum number of occupied strip sites, set M₁=6 and M₀=0. Then the stronger bound from exactly the same selection is ceil(sum_r(6N_r−M_{N_r})/3). With X=2kq+s and 0≤s<2k this uses just s copies of length q+1 and 2k−s of length q, including empty classes. Independently reenacted the local recurrence on 209 admissible columns and 2,786,707 transitions, and checked the full state vector at length 23 equals that at length 18 plus 21 on precisely the same support. Verified the resulting exact-bound arithmetic in 27,600 W,h,k cases. No computation assumes that strips from different classes are disjoint.

## Archive transfers and scope

- [March split/ramified/inert function classification](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) is a lens for retaining the class itself and whether a boundary class survives, not averaging it away.
- [June two-block residual with an exact endpoint wall](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) suggests separating a fixed transverse loss from the longitudinal endpoint cost.
- [July fat-hole/thin-tooth separation](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) is a lens for counting sparse edge effects without charging them to the interior density.

The peer's finite strip potential is unchanged; what improves is the scale at which its coefficient becomes visible, e.g. k≤εW costs O(εW) instead of O(sqrt(ε)W). No claim about the frequency of these cores among true extremizers, either signed mean, or the fixed-length equivalent.
