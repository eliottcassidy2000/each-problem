# Archive rotation 4 · S201 — twelve physical templates have exact limiting distributions

Pinned [S201](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S201.md), [central arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/central-arithmetic/PROOF.md), [compact twelve-template menu](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/compact-central-arithmetic/PROOF.md), and [S199 actual digital net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/digital-source-net/PROOF.md).

**Result: proved limit distribution; NOT exact odd-target occupancy.** For independent indices u-1,v-1 uniformly chosen from k- and l-bit shells, let k,l→∞. The count Psi_W(u,v)/(uv) converges in distribution to

    a X Y + b X + c Y + d,

where X,Y are independent uniform variables in [0,1]; (a,b,c,d) are the leading (D,U)×(D,U) block of Q M_W. This follows from the S199 discrepancy theorem: g(u)/u is asymptotically uniform, since g(u)/(u-1) differs only by O(1/u). The E and d coordinates of tau(u)/u vanish uniformly, so the quadratic readout incurs O(1/u+1/v) error.

Matrix multiplication of the three physical operations gives:

|W|a,b,c,d|min,max|4 mean|144 variance|
|---|---|---|---:|---:|
|empty|0,0,0,1|1,1|4|0|
|J|1,0,0,1|1,2|5|7|
|JJ|1,1,1,1|1,4|9|55|
|JJJ|1,2,2,2|2,7|17|151|
|JOZJ|3,3,3,4|4,13|31|495|
|JJZJ|3,3,3,3|3,12|27|495|
|JJJJ|3,3,3,4|4,13|31|495|
|JOOZJ|5,5,7,8|8,25|61|1783|
|JJZZJ|5,5,5,5|5,20|45|1375|
|JOZJJ|5,7,6,7|7,25|59|1975|
|JJZJJ|5,5,6,6|6,22|51|1567|
|JJJJJ|5,6,6,7|7,24|57|1759|

The ordinary mean and variance follow by elementary integration:
mu=d+(b+c)/2+a/4; variance=7a²/144+(b²+c²+a(b+c))/12.

For b,c>0, a>0, define l(z)=max(0,(z−c−d)/(a+b)), h(z)=min(1,(z−d)/b). The limiting density is zero if h≤l, otherwise

    (1/a) log((a h(z)+c)/(a l(z)+c)).

Indeed condition on X=x, for which the output runs uniformly from bx+d to (a+b)x+c+d. The J density is −log(z−1) on 1<z<2 (the product of two independent uniforms); the empty word is an atom at 1.

Consequences: JOZJ and JJJJ have exactly the same normalized limit despite different physical central words; JJZJ differs from both by a deterministic −1 normalized translation. The limit map forgets the bounded parity/constant coordinates and lower-order physical seam. Hence identical continuous distributions never by themselves license merging templates in the finite exact-integer occupancy search.

Verification: matrix table computed with integer arithmetic. Independently calculated all twelve finite means/variances from empirical first/second moments of the four normalized physical coordinates for k=5..12 (without sampling index pairs). Maximum mean and variance errors at k12 are 0.009386 and 0.008918; both decrease across those eight shells. The limit proof, not finite plots, determines the distributions.

## Supporting archive routes

The [atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) separates named Hamilton-spine addresses from forgotten invariants, the [translations tournament directory](https://github.com/eliottcassidy2000/translations/tree/main/tournaments) contains physical-seam crosswalks, and [numerology 43](https://github.com/eliottcassidy2000/numerology/blob/main/43/README.md) records a bounded source-rebase obstacle. The new table is a continuous limit shadow of physical realizable pairs, not a claim that the lattice fills; S199's congruence-escape barrier remains decisive.

Next S202 at zero-based index217 of the initial manifest.
