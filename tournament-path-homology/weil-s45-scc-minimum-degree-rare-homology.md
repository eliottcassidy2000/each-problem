# Exact rare minimum-degree homology by number of SCCs (S45)

**Complete all-order counting and asymptotic theorem for standard regular GLMY**, not a resolution of the general strong-founder odd-Betti or seesaw conjectures. Source [S45](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md). Its statistical comparisons pool tournaments with different numbers of SCCs. In the archived distinct-vertex convention both universal high-degree conjectures are already refuted ([prior exact join witnesses](https://github.com/eliottcassidy2000/each-problem/commit/4d462b204f5f95ac67666fb5ed855049e97d3b43)); for the regular convention the following separates the entire minimum-degree phase, and gives its exact rare-event rate.

## 1. Minimum homology degree in any SCC-count layer

A tournament with exactly k strongly connected components is their uniquely ordered ordinal sum. The augmented directed-join chain product gives shifted reduced Betti series multiplication over every field ([exact join proof](https://github.com/eliottcassidy2000/each-problem/commit/c8c58f84a7f438c3d38f874cc40ecc14e9d8ccfd)). Each nonempty tournament is weakly connected, so each factor has no reduced degree zero. Therefore all H_i vanish for 1<=i<2k−1, and

    beta_(2k−1)(T)= product of beta_1(SCC_i).

By the [integral H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/1fe4fde31ed90d5b2de871f92bccfe60643b703a), that rank equals 1 iff each SCC is a nonempty module substitution of a regular odd carousel of order >=3. In that case each SCC has integral homology of the circle in all degrees, and integral Kunneth implies T has exactly Z in degree 2k−1 and H0=Z, nothing else. This includes every nonstrong T with H3 positive (exactly two such SCCs). No restriction on homology above the minimum degree when this phase fails.

## 2. Exact fixed-size counts

Write c_j for labeled H1-positive tournament counts, a_j=2^C(j,2), C(x)=sum c_j x^j/j!, A(x)=sum_(j>=1) a_j x^j/j!. Every positive board has its intrinsic prime carousel quotient, uniquely recovered by maximal proper modules. A regular odd carousel of size q has q automorphisms (cyclic shifts): fixing one vertex fixes both ordered transitive shores. Hence

    c_n=sum_(odd q>=3) (1/q) sum_(s_i>=1,sum=n) n! product (a_(s_i)/s_i!).

Let d_(k,n) count the just-classified phase, labeled. Then d_(k,n)=n![x^n]C(x)^k exactly. Integer replay: c_3,...,c_10=2, 24, 304, 4800, 103088, 3432576, 213963136, 28593327360. d_(2,n) at n=6..10: 80, 3360, 108416, 3451392, 121155072; d_(3,n) at n=9..12: 13440, 1209600, 73624320, 3970391040. For k>=1 at n=3k the exact minimum order count is (3k)!/3^k, all factors literal directed triangles. The recurrence was independently evaluated through n=15,k<=5. This is combinatorial enumeration from the proved classification, not a fresh direct high-dimensional path-rank census.

## 3. All fixed-order rare-event expansions

Call a *child* one of the maximal proper modules of a carousel quotient lying inside one of the k strong components. Let the unique strict-majority child have size n−s (n>2s). Mark which of k ordered SCCs contains it. Its quotient has an even nonzero ordered list of small children when read clockwise from the giant mark. The remaining k−1 ordered SCCs are positive boards. Exactly as in the [one-component giant module theorem](https://github.com/eliottcassidy2000/math/commit/edd7e3431a7817f9128f1abc1baa66166d3f39e4), no rotation ambiguity remains. Thus this entire giant-child shell is

    C(n,s) D_(k,s) 2^C(n−s,2),
    D_(k,s)=s![x^s] k C(x)^(k−1) A(x)^2/(1−A(x)^2).

In particular for every fixed k and fixed h>=3k−1,

    d_(k,n) = sum_(s=3k−1)^h C(n,s) D_(k,s) 2^C(n−s,2)
               + O_(k,h)(n^(h+1) 2^C(n−h−1,2)).

Proof of the remainder: for s<n/2 bound D_(k,s) by k s! 4^s 2^C(s,2), by ordering the small labels, splitting into child/SCC banks (at most 4^s possibilities), and allowing every internal outside arc. For u=h+1, divide the shell bound by n^u 2^C(n−u,2). Up to a fixed constant the relative factor is (4n)^(s−u) 2^{−(s−u)(n−s−u)}, geometrically summable for s<=n/2 as n grows. When no child is larger than n/2, sum of squared child sizes is <=n²/2, so the internal free pairs sum to <=n²/4−n/2. Every cross edge is prescribed by the two-level quotient. At most n!4^n polynomial-in-n (with k fixed) charts suffice by splitting an ordered vocabulary of labels into children and SCCs. Their total contribution is negligible compared to the first omitted term. This proves the all-fixed-order formula.

The first two coefficients are explicit since C starts x³/3+x⁴+..., and A²/(1−A²) starts x²+2x³+... (a_2/2!=1). With (n)_j the falling factorial, uniform labeled probability of this phase is

    p_(k,n) = (k/3^(k−1))(n)_(3k−1) 2^{−(3k−1)n+C(3k,2)}
        + (k(3k−1)/3^(k−1))(n)_(3k) 2^{−3kn+C(3k+1,2)}
        + O_k(n^(3k+1) 2^{−(3k+1)n}).

The second shell has two distinct sources: increase the residual giant quotient bank by one vertex (coefficient2), or replace one of k−1 small triangular SCCs by a 4-site H1-positive SCC (relative coefficient3 each). For k=2 the leading nonstrong H3 probability is (2/3)(n)_5 2^{−5n+15}, not the total H3 probability (strong H3 founders may dominate).

## 4. Unlabeled orbit version

Use ordinary generating series U(x)=sum_(j>=1) u_j x^j for unlabeled tournaments and V(x)=sum v_j x^j for unlabeled H1-positive tournaments. Exact count in SCC layer is [x^n]V^k. Strict-majority shell is u_(n−s) [x^s] k V^(k−1)U²/(1−U²), by intrinsic quotient and ordered small banks. The same remainder is O_(k,h)(u_(n−h−1)), using u_j asymptotic to 2^C(j,2)/j! (proved in the linked one-component note), the same majority argument, and at most 4^n charts when no child exceeds half. In this case V starts x³+x⁴ and U²/(1−U²) starts x²+2x³, hence the leading and second coefficients in the count expansion are k and k(k+1). Uniform *unlabeled* probability is asymptotic to

    k (n)_(3k−1) 2^{−(3k−1)n+C(3k,2)}.

The two probability models therefore have limiting ratio 3^(k−1), not 1 for k>=2. The missing symmetry is precisely each of the k−1 tiny triangular SCCs, whose 3 rotations survive even though the giant module uniquely roots its own quotient. This is a genuine distinction between labeled and orbit-uniform probabilistic topology.

## Connections
- [All fixed-order giant module law](https://github.com/eliottcassidy2000/math/commit/edd7e3431a7817f9128f1abc1baa66166d3f39e4): the one-component case is the inherited exact child shell, here combined with the SCC homology tensor to obtain the k-phase expansion.
- [Fifth SCC centroid convolution](https://github.com/eliottcassidy2000/math/commit/3640efd49ed36f685b1c02040520d9eebefc62c7): exact rooted contributions require the named SCC order rather than just a global histogram.
- [Local-to-global path filling](https://github.com/eliottcassidy2000/math/commit/22c87460e9563ca19fe5d6751f88ad1d9bc931af): local rank information cannot be naively glued; the directed join chain-product is the precise condition making the group product valid here.
- Compare the current Gaussian Pell grid refinements: the cheap scalar aggregate loses a rational-integer period unless the true conductor intersections are kept. Here the true orbit-uniform model similarly requires keeping each tiny factor's automorphisms, not just the giant module.

This theorem neither bounds strong H3 ranks nor proves H2 vanishing in strong H1-zero boards.
