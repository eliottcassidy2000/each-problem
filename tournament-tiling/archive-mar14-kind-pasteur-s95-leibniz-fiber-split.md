# Smallest failure of the proposed tournament Leibniz statistic

Source: [March 14 S95](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835). The source asserts that S=C3/3−C5/5 is constant within the H-fibers at order five. It fails exactly at H=15: counts (C3,C5)=(4,3) and (5,2) give S=11/15 and 19/15, respectively. Witness outneighbor rows (bit j marks an arc to j) are [16,9,3,5,14] and [24,17,3,6,12]. For n≤4 no directed 5-cycle is possible, and no two odd cycles are disjoint, so S=(H−1)/6; the failure is minimal in order.

A direct audit of the 64 Hamilton-spine charts at n=5, equivalently all 1,024 labelled boards, gives the complete profiles by H:

    1:(0,0)  3:(1,0)  5:(2,0)  9:(3,1)
    11:(4,1) 13:(4,2) 15:(4,3),(5,2).

Replay: fix a directed Hamilton path and orient each of the six remaining pairs independently. For k=3 and 5, count cyclically closed directed words of k distinct vertices with their least vertex first. The odd-cycle packing formula is H=1+2(C3+C5) here. So on any fixed fiber S=8 C3/15−(H−1)/10. The statistic is precisely a signed contrast within the unresolved H fiber; one additional triangle-count read recovers both counts at five. In general a finite observer may retain more signed moments, but on orders ≥6 another unknown, the vertex-disjoint pair term, already enters the H read.

That audit also corrects the exact expectation: E[C_k]=(n)_k/(k·2^k), since every directed cyclic word requires k distinct independent arc orientations. Therefore at n=5, E[C3/3−C5/5]=5/6−3/20=41/60, explaining the reported decimal 0.683… without any limit involving π. The signed contrast is useful because it genuinely differs at identical path counts, not because of numerical proximity.

Roots S58 pack weights, S73 orthogonal moments, S93 exact triangle projection. Like Shannon S286's hidden interactions, the scalar collision is broken by a specific marked quadratic contribution, not by arbitrary rounding precision.
