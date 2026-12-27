# Optimal fixed-shear memory for single-update named-read steering

The [41 cyclic-center read certificate](https://github.com/eliottcassidy2000/each-problem/commit/9c2e3df87e9917fd5014f4a74c59e356afd80388) supplies every center-line shear from its annihilator bank, and the [basis-center exact cost distribution](https://github.com/eliottcassidy2000/each-problem/commit/8c6325401483bb53d487227d3be1e43284f9d6b8) counts one/two/three updates in a restricted basis. If the offline menu is enlarged to centers projecting to every projective read direction, the one-update endpoint has a different exact memory tariff. Count **stored fixed elementary shear directions**, not merely center lines whose whole annihilator is available on request.

## Theorem

Let V=F_q^d, read C:V->F_q^r surjective, and allowed prebuilt nontrivial shears I+u f with u!=0, f(u)=0, and Cu!=0. Online choose one such shear and raise it to a field scalar power, changing the read by lambda f(v) Cu. Suppose a one-update guarantee is required for every nonzero v and every nonzero requested read difference Delta.

For a fixed projective read direction ell in PG(r-1,q), let F_ell be the distinct covectors of stored shears whose Cu lies in ell. Then this one-update guarantee in direction ell is equivalent to F_ell spanning V^*. Indeed any v!=0 has a nonzero evaluation by some f in the bank exactly when their common kernel is zero. The power lambda can then be chosen uniquely to realize Delta along Cu. In particular there must be at least d fixed shear directions per projective read direction, hence at least
```
d*(q^r-1)/(q-1)
```
fixed shears in the full one-update menu. A fixed shear belongs to only one nonzero projected direction, so it cannot pay multiple entries of this count.

The bound is sharp whenever each read direction admits two distinct full center lines and the allowed kernel supplies the entire annihilator of each. For a direction ell, choose independent u,w with Cu,Cw in ell. Store d-1 shears at u with a covector basis of u^perp, plus one shear at w whose covector vanishes on w but not on u. Their covectors span V^*. For a current v outside the first center line at least one of the first d-1 shears works; if v lies along u, the last shear works. Thus precisely d fixed shears suffice, not two complete annihilator bases (2d-2). Exactly two distinct full center lines are also necessary for a universal one-power guarantee, since a v on the sole center line is killed by every covector of that line.

In the abstract full SL_d kernel with dim ker C>=1, the two full center lines for each direction exist without any search: choose Cu=a representing ell, choose k!=0 in ker C, and use u and u+k. They are independent because Cu!=0 and Ck=0. The actual literal prebuilt word lengths needed to realize these lines and their covectors remain separate, as does any requirement to keep older registers fixed. This theorem applies once the independent full kernel is already verified.

For the dimension-20, three-read, p=41 kernel, the exact one-power fixed-shear memory minimum in this model is
```
20*(41²+41+1)=34,460.
```
There are 3446 full center lines in the two-per-direction organization, but storing both full annihilator bases would waste 31,014 extra fixed shear directions: 2*19*1723=65,474. The asymmetric (19+1) organization meets the lower bound. For each read target, choose at most one power in the isolated cyclic group; at p=41 this needs at most 40 repetitions of its prebuilt block. All these numbers are field-level storage and update counts, not raw shell-letter or final CRT clock costs.

## Lower bound for a robust two-secant center menu

If an alternate construction requires each projective read direction to lie on at least two secants whose **full center 2-planes** meet only at zero, then any n stored center lines give at most binom(n,2) read secants (possibly repeated). Each projective line has q+1 points when r=3, and counting the incidence demand of at least two per point gives the necessary bound
```
binom(n,2)(q+1) >= 2(q²+q+1).
```
This is only a lower bound on that robust two-secant design, not a characterization of all two-update strategies. It does not require columns to be distinct projected points; parallel pairs cover fewer directions. At q=41 it gives n>=14. In general n>= (2-o(1))*sqrt(q). Contrast the one-update center-line requirement 2(q²+q+1), which has a different offline/online tradeoff. Whether a small literal conjugacy menu attains these lower bounds is a separate constructive problem.

Archive lenses: [cost-one transvection obstruction](https://github.com/eliottcassidy2000/math/commit/9dcdf8ca0eed67f74c6ef6e4e1ebb60f48f7c4ba) distinguishes a field move from its physical lift; [named pivot height](https://github.com/eliottcassidy2000/math/commit/175fefa320f341aabea3cb2f05a94f069123f1be) retains a nonzero source coordinate. The exact memory lower bound arises from spanning the dual, not from the cardinality of projective read directions alone. No conclusion about absolute odd-count realization follows.
