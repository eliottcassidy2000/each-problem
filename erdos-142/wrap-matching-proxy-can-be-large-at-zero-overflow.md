# Zero overflow can coexist with order-hR(h) disjoint wrap progressions

The [wrap matching certificate](https://github.com/eliottcassidy2000/each-problem/commit/9aba83dfbbe96e7ba4b5627b7a2d8ec5d5999d2c) bounds the literal overflow Z_h by the total matching size of adjacent crossing pairs carrying a forbidden AP. That bound is valid, but it cannot uniformly be replaced by o(hR(h)) over all actual integer AP-free carriers. There are arbitrarily large widths h with Z_h identically zero, yet order hR(h) vertex-disjoint wrap-AP/window incidences. This also applies to the **true minimum deletion cost** to make each window AP-free, not just the bipartite matching proxy.

Let M≥1, take B⊂[0,M) with |B|=R(M), set d=2M, h=7M, and choose N=qd with q≥11. One may for instance take N proportional to h² or arbitrarily larger. In the physical interval put
```
A = B ∪ (N−d+B) ∪ (N−2d+B).
```
This is 3-AP-free: in radix d the low digits B have absolute AP error at most 2(M−1)<d, so an AP would require both a zero low error and a zero macro error. The macro set {0,q−2,q−1} is AP-free, and so is B. All three blocks are disjoint.

Unwrap near the physical seam, using coordinates in which the seam is 0. For each b∈B the three sites b−2d,b−d,b form one crossing AP of step d. The APs are vertex-disjoint, and the crossing pairs (b−d,b) are a matching. Every interval [s,s+h) in unwrapped coordinates with integer **−6M≤s≤−4M** contains the planted bank: the leftmost possible occupied site is −4M and the rightmost is M−1. All 2M+1 of these windows contain the whole planted three-block bank and wrap once. Thus every repair by deletions costs at least R(M) in each of these windows, and the matching upper certificate is at least (2M+1)R(M) in total. Since R(7M)≤7R(M), this is at least (2/49)hR(h).

On the other hand the AP-free ordinary product B+d·{0,1,3} fits in [0,7M) and has size 3R(M), so R(h)≥|A|. No window, wrapping or not, can actually overflow. The local obstruction is therefore not necessarily an excess of occupied sites; it can be a large cost of forcing this particular local shape to become AP-free without replacing sites. The example does not refute any estimate restricted to near-extremizers at ambient size N, nor does it settle either signed power mean.

Three archival comparisons: the [matching-cycle duality](https://github.com/eliottcassidy2000/math/commit/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d) distinguishes a particular matching read from the global scalar being estimated; the [prime half-twist rank-seven chart](https://github.com/eliottcassidy2000/math/commit/c5cf0898e560bd1921605fb6dc54d93319a8055d) isolates the literal cover and its phase from a projected width capacity; the [Paley three-block trades](https://github.com/eliottcassidy2000/math/commit/9a651bc8dcee2dfbccc83e863f405c8b443478d5) retain instantiations that change a local relation without supplying a new extremal count.
