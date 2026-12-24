# Rotation 491 — S87: three Pascal strands and the exact two-root overlap gate

Historical [S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) identifies the interleaved strands A_k=binom(2k+1,k), B_k=binom(2k+2,k), C_k=binom(2k+2,k+1). Their actual successive ratios are (2k+2)/(k+2), (k+2)/(k+1), (2k+3)/(k+2), tending to (2,1,2), not the archive's numerical cycle. The exact identity C_k=2 A_k has a physical balanced-star extension interpretation, independent of the odd-cycle fugacity: among 2k+1 arcs the two near-balanced degree slices have A_k assignments each. Appending one more fair arc, exactly one of the two choices reaches the even central slice in each word, giving C_k. The adjacent one-off slice has B_k.

## One star

For uniform random tournaments of order n, normalize P=H/(n!/2^(n-1)). If every arc at one root is read, with signed outscore W, the exact conditional mean is

    E[P | star] = 1 + ((n-1)-W²)/(n(n-1)).

This follows from [the even path-forest Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/54f9db2f29bc0665626b1a4396effcb05215a1ea): only degree-two wedges can survive in a star. Thus balanced slices truly maximize the mean under that single observer. At n=2k+3, the central and the adjacent even-degree slices differ in normalized mean by 4/[n(n-1)], not by the Pascal ratio two. This separates the entropy/counting register from the Hamilton response.

## Two full stars: exact joint overlap law

Read every edge incident to either of two roots a,b (including their mutual edge). Let L=n-2, z=±1 the sign a→b, and x_i,y_i the signs a→i, b→i for each of the L other vertices. Put X=sum x_i, Y=sum y_i, t=sum x_i y_i. For n>=4,

    E[P | both stars] =
    1 - [X²+Y²+2z(X-Y)+2t-2L]/(n(n-1))
      + [(X²-L)(Y²-L)-2tXY+2(X²+Y²-L)]/(n)_4.

In particular two root scores (X+z,Y-z) do not determine this response: the overlap t is indispensable. For fixed X,Y,z the expression is affine in t. Whenever t can vary, it strictly decreases with t. The exact feasible extremes are

    t_min = -L+|X+Y|,  t_max = L-|X-Y|,

so oppositely aligned contacts maximize the conditional mean and aligned contacts minimize it. This is a fixed-read conditional mean comparison, not a deterministic completion theorem or a solution of Chan–Pak.

### Proof

Conditioning on the two stars annihilates all Walsh supports involving unobserved edges. In that observed graph any even path forest has at most four edges: there are only two hubs, every edge touches a hub, and each of the hubs has degree <=2 in a path forest. The surviving degree-two sum is determined by the partial signed score vector (X+z,Y-z,-x_i-y_i). The squared norm is (X+z)²+(Y-z)²+2L+2t; the diagonal arc-square contribution is 2(2L+1). The sum of oriented wedge products is minus half their difference. Multiply by 2/(n)_2 for the normalized Hamilton coefficient.

At degree four the possibilities are a single four-edge path or two disjoint two-edge paths. Any four-edge path alternates leaf-a-leaf-b-leaf (and its reverse); its signed sum, counting unoriented paths once, is

    U = sum_(i,j,k distinct) x_i x_j y_j y_k
      = tXY-t²-X²-Y²+2L.

For disjoint wedges both roots are centers. Their unrestricted product sum is (X²-L)(Y²-L)/4. Subtract pairs sharing a leaf by summing x_i y_i (X-x_i)(Y-y_i) over i, then restore identical leaf pairs which were subtracted twice. This gives

    V=(X²-L)(Y²-L)/4-tXY+X²+Y²+t²/2-3L/2.

The Walsh magnitudes are 2/(n)_4 for a single length-four path and 4/(n)_4 for two wedges, so the quartic numerator is 2U+4V exactly as displayed. In particular all t² terms cancel. At n=4 it is identically zero.

The coefficient of t in the complete mean is -2[(n-2)(n-3)+XY]/(n)_4. If one of X,Y is extreme ±L, t is fixed; otherwise |X|,|Y|<=L-2 so the bracket is strictly positive, since L(L-1)>(L-2)² for L>=2. Finally realize both endpoints by pairing two binary strings of fixed weights as disjointly or as similarly as possible, independently of all other arcs.

### Exact validation

Independent integer DP replay for every labeled n=4,5,6 (64,1024,32768 boards), grouped by the literal two-star masks (32,128,512 states). For each observation group with count B and total Hamilton count A, multiply the predicted rational mean numerator over (n)_4 by B*n!, and compare exactly with A*(n)_4*2^(n-1). All 672 groups agree by integer equality. No floating tolerance is needed.

Connections: [root-star perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md), [cross-contact row/column reconstruction](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The [peer two-root boundary question](https://github.com/eliottcassidy2000/each-problem/commit/16e0a7369d503bd61da42e7dd9bae61440c9cb68) concerns the named transfer matrix; here unobserved interior arcs are averaged and the quadratic score and overlap registers suffice exactly. This extends [writhe's symmetric observer](https://github.com/eliottcassidy2000/each-problem/commit/43ca5c623447ad17c7b159e1d5248d2db21b565e) to a truly two-root physical bank. It also distinguishes mean optimization from the [peer deterministic immutable-row threshold](https://github.com/eliottcassidy2000/each-problem/commit/b84d0627f845e817ad55dc98f42597f16e92ac50). No unrestricted H-spectrum or Gilbreath proof.
