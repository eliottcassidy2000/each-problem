# Arc flips and Ω3: a sharp distant-endpoint bridge tariff

Source [Opus S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff) gives the allowed-path arc-flip relation and studies the unresolved absolute H2 invariance. The [endpoint graph model of Ω3](https://github.com/eliottcassidy2000/each-problem/commit/b062bf04d0c9df8afadd04b6db45560361f0b17e) gives an exact local rank update even for blocks whose endpoints are far from the flipped edge.

Flip u→v. For any ordered distinct roots (a,d) avoiding u,v, the forbidden-face graph keeps every edge except possibly the one from path (a,u,v,d); after the flip it may acquire the edge from (a,v,u,d). These are the only allowed paths with these endpoints whose directed adjacency tests or middle-face tests involve the flipped edge. If both paths are legal in their respective boards, a beats both u,v and both beat d. Both paths are DT and give loops at ground, so the forbidden rank is unchanged. If precisely one is legal, delete/insert its corresponding edge in the graph on a fixed universe of possible forbidden-face nodes plus ground; keeping isolated nodes has no effect on incidence rank.

**Exact law:** the forbidden rank changes by −1 when the removed edge is a bridge, by +1 when the inserted edge joins two different old components, and by zero otherwise. If neither or both paths occur, it is zero. This is integral since each such matrix is a graphic incidence matrix with unit Smith factors. Thus the total distant-endpoint contribution has magnitude at most (n−2)(n−3).

**Sharpness:** take the cyclic composition {u}→{v}→M→{u} for arbitrary remaining M. In every ordered block (a,d)∈M² with a≠d, the old path a,u,v,d has two forbidden middle faces. Its negative face node (a,v,d) can only arise from the intermediary u because v beats all of M; its positive face (a,u,d) can only arise from intermediary v because u loses to all of M. The edge between them is therefore isolated from every other edge, hence a bridge. After flipping u→v this path disappears and the reverse one is illegal. All distant blocks lose one forbidden rank, attaining exactly −(n−2)(n−3). The converse flip attains the opposite extreme. In particular this is not just a small perturbation at the blocks touching the flipped endpoints.

For the underlying allowed paths, |A2|=choose(n,3)+2c3 and |A3|=choose(n,4)+2(n−3)c3 (the four-site Hamilton count is 1+2c3). Therefore the archived relation Δ|A3|=(n−3)Δ|A2| is exact; the new correction is

    ΔΩ3−(n−3)ΔΩ2=(n−3)Δrank J2−Δrank J3.

The rank-J2 term is the change in the number of arcs supported by a cyclic triangle. The distant part of rank-J3 is precisely the bridge tariff above; the remaining endpoint-touching blocks are still not reduced to one scalar. Neither the dimension calculation nor the graph rank asserts that absolute H2 is invariant under all arc flips.

## Finite replay

For every labeled 5-site tournament and fixed flipped pair {0,1}, generated the six remaining ordered endpoint graphs before and after. Compared the actual incidence rank difference against the bridge computation in their common subgraph. Exact results:
{
  "checks": 6144,
  "nonzero": 1968,
  "H": {
    "0": 272,
    "1": 120,
    "2": 144,
    "4": 96,
    "6": 16,
    "-2": 144,
    "-4": 96,
    "-6": 16,
    "-1": 120
  },
  "max": 6,
  "w": {
    "mask": 2,
    "a": 3,
    "d": 2,
    "delta": -1
  }
}

All 6144 comparisons passed; 1968 nonzero individual changes. Both total ±6 occur. The shared-contact form resembles the [named triangle-pair overlap read](https://github.com/eliottcassidy2000/each-problem/commit/cd18ce47799b4b1a774708a0aaccdf09dc826482) in keeping the physical interfaces, not the total count. Here the rank change has the stronger graphic bridge interpretation.
