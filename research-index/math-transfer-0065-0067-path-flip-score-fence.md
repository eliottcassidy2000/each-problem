# Math transfer 65–67: exact endpoint fence for a Hamilton-frame flip

[Opus S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1) gets tr M=H for odd order and 0 for even order from the alternating positions along each Hamilton path. This does not make M scalar, as [the F21 replay](https://github.com/eliottcassidy2000/each-problem/commit/10fdbb548104979a0990bfeb428bda1ec32ffb36) shows. [S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec) enumerates the self-converse/self-flip intersection, including order-seven Paley's exclusion. [S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6) is an important negative check: the even-order maximizer pattern breaks at n=8, and the 3^floor((n−2)/2) grid-symmetry fit also breaks.

## Exact score criterion, without imposing self-converse

Let P be a directed Hamilton path with start s and end t. The frame flip K reverses precisely its off-path arcs. Compared to full converse, its scores increase by one at s and decrease by one at t, and have no other differences. With x=d_T(s), y=d_T(t), this gives exact cyclic-triangle change
    Δ = c₃(K(T))−c₃(T) = x−y−1.
Indeed T and its converse have the same c₃, and c₃=C(n,3)−∑C(d_v,2); the two changed scores relative to converse change that sum by (n−1−x)−(n−2−y).

Therefore the score multisets of T and K(T) coincide **iff** both x=y+1 and the original score multiset is symmetric under d↦n−1−d. Necessity of the endpoint equation follows immediately from preserving c₃. Once that equation holds, the two scores at the endpoints relative to converse simply swap, proving the remaining equivalence. Thus this is an exact score test and only a necessary test for actual self-flip. All regular odd-order tournaments fail it for every frame. On a frame reversed by a named anti-automorphism, we have y=n−1−x; the condition becomes 2x=n, restoring the grid-symmetric even-order restriction, with no restriction on non-grid-symmetric frames. A literal census through n7 counts endpoint-eligible tilings 0,2,16,240,7168 and score-equal tilings 0,2,16,180,4540 at n3–7.

## Exact and joint statistical laws

For the unconditioned free bits above a fixed frame, x=1+A+E, y=B+(1−E), where A,B are independent Bin(n−3,1/2) and E a fair bit (the long edge s→t). So Δ=A−B+2E−1. With r=n−3,
    P(Δ=j) = [C(2r,r+j−1)+C(2r,r+j+1)]/(2·4^r).
In particular P(Δ=0)=C(2r,r+1)/4^r∼1/sqrt(πr), an upper bound on the self-flip fraction. For a uniformly chosen frame-reflection-invariant tiling the start's n−2 free outgoing edges are in distinct involution orbits; hence at even n the eligibility fraction is C(n−2,(n−2)/2)/2^(n−2), and at odd n it is zero. At n8 that is 5/16, agreeing with the old 1280/4096 check.

In the ordinary free-bit model, Var Δ=(n−1)/2. The linear term in the [triangle fluctuation identity](https://github.com/eliottcassidy2000/each-problem/commit/3958568d5e9a0e5f4c2be026c555aebe793caa32) is exactly −Δ/2; the other centered term has Walsh degree two. Hence Cov(c₃,Δ)=−(n−1)/4. The standardized pair nevertheless tends to independent standard Gaussians. Remove all monomials that touch a free arc incident to s or t: at most O(n²) quadratic terms of modulus 1/4 and the O(n)-variance linear part, so the discarded L² variance is o(n³). The retained triangle polynomial uses only internal free bits, independent of Δ, and has the same limit as c₃. The binomial difference gives the other normal limit. This independence is asymptotic after scaling, not finite or class-uniform.

Peer bridge: [the flip-fracture Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/82829f66c588edebfe8238e48bb23a75b11543e1) also has a named overlap contribution, rather than a naive binomial law. Here the endpoints live on O(n) shared bits but their influence on the cubic bulk variance disappears only after the literal orthogonal decomposition. The three archive roots are alternating-position trace, the symmetry-kernel census, and its even-order failure at eight.
