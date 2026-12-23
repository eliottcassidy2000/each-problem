# Joint Hamilton cycle/path orbit mass and a universal automorphism divisor (S197 extension)

Sources [S196 path orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md) and [S197 complete two-cycle classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/C2_COMPLETE.md). The low-cycle classifications are inherited. Here count joint cyclic-pointed orbit mass and derive a restriction valid at every cycle count.

For T on n>=3 vertices let H(T) count Hamilton directed words, c(T) count directed Hamilton cycles modulo rotation, a(T)=|Aut(T)|. The automorphism action on ordered Hamilton words is free, so a|H. It also acts freely on directed Hamilton cycles with a distinguished starting vertex: the resulting ordered circular list fixes every physical vertex under any stabilizer. Such pointed cycles number n c, proving
    a(T) divides gcd(H(T),n c(T)).
For weak tournaments c=0 this adds no restriction. For every strong tournament c>0 by the tournament Hamilton cycle theorem (used only to call the consequence a strong-sector restriction). If gcd(H,n c)=1 then T is rigid, regardless of the size of its strong modules. In particular with one or two Hamilton cycles a divides gcd(H,n), since a is odd. With exactly three cycles it divides gcd(H,3n). If p^e divides a then p^max(e−v_p(n),0) divides c. Equivalently an automorphism orbit on cycle objects has stabilizer a subgroup of the n cyclic rotations, so possible orbit lengths must respect this divisor.

**Exact aggregate identity.** Normalize a directed Hamilton cycle with distinguished start by labeling its vertices 0,1,...,n−1 in cyclic order. This forces precisely n distinct edge orientations (n>=3); every other edge is free. Isomorphism classes of such pointed objects therefore number 2^(binom(n,2)−n). On a fixed unlabelled T the number of its pointed cycle orbits is n c/a. Consequently
    Σ_[T], |T|=n n c(T)/a(T) = 2^(binom(n,2)−n)
                              = (1/2) Σ_[T] H(T)/a(T).
The final equality is inherited path-orbit normalization. Thus under path-pointed type sampling (weight proportional H/a), the exact expectation of the fraction of Hamilton words which close to a cycle, n c/H, is 1/2 at every n>=3. This includes weak types with zero fraction. Under uniform unlabelled type sampling the weights are different; no such unweighted identity is claimed.

More precisely the normalized path-pointed universe has one free bit for the endpoint edge (n−1,0): exactly half have endpoint closure. Conditioning on T gives the closing fraction n c/H; the variance decomposition yields
    E_pathpointed[(n c/H−1/2)^2]
     = 1/4 − E_pathpointed[(n c/H)(1−n c/H)].
The complete relative frequency need not equal 1/2 on any given T. This is a simple exact observer identity, not a limiting distribution.

S146 prime-wheel phases, S171 pointed winding states and S190 automorphism-even type coupling all separate labelled path-pointed weights from ordinary A000568 isomorphism classes. Peer low-cycle enumeration and nested Sylow coefficient laws now have a common extra divisor n c, which can rule out symmetry before any full labelled search. It does not fill the unrestricted H spectrum or classify every strong cycle stratum.
