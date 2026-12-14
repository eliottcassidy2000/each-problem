# A safe ten-set with twelve free edges at order forty

**Proved.** Every graph of maximum degree nine and order at least forty with at most twelve edges in no triangle has a ten-vertex set containing no ambient maximal clique of size at least two. The free edges may be placed arbitrarily. This does not require a one-site extension of a full neighborhood.

The [clean twin exchange for arbitrary free matchings](https://github.com/eliottcassidy2000/math/blob/82edb4202882b8ceecba7793216b69992118aa56/research/erdos151_free_matching_unbounded_budget_clean_twin_exchange_20261214.md) permits moving the boundary. Keep that exchange but strip *all* isolated link sites first; their exact number becomes the price of the move. The [marked-center extension result](https://github.com/eliottcassidy2000/each-problem/blob/8c7eae8c3368b35a5b7d095de425d7ebbe1c63c6/erdos-151/six-free-edges-maximum-endpoint-order-forty.md) instead preserves the entire neighborhood.

Write S=N(v) at a degree-nine vertex, U=V−N[v], u=|U|≥30. Put j equal to the number of isolated vertices in G[S], equivalently the number of free edges at v, and let T be the other 9−j sites. Write e=|E(G[T])|. An exceptional vertex of U has a free edge into S; let b be the number of such vertices, b≤12−j. If an ordinary vertex of U sees no link edge it extends S safely: any clique inside S extends by v, and the new vertex makes neither a free edge nor a triangle with S. Hence assume that each ordinary vertex sees a link edge and thus at least two contacts in T.

Call an ordinary vertex clean if those two contacts are its only ones in T; call their count C. If j+2 clean sites use the same link edge ac, remove a and the j isolated sites from S and insert these j+2 clean sites. Every clique using any new site extends by the omitted a (the only possible retained original neighbor is c), and every other clique extends by v. This is a safe ten-set. So if there is no safe ten-set, C≤(j+1)e.

## A maximum-degree vertex touches a free edge

Choose such a v, so j≥1. Contacts from T to U are at most 8(9−j)−2e and at least 2(u−b). Each dirty ordinary site costs at least one additional contact. Thus C≥3u−2b−8(9−j)+2e, and e≤4(9−j)−u+b. It follows that
```
C−(j+1)e ≥ (j+2)u−(j+1)(b+4(9−j))
          ≥ 30(j+2)−(j+1)(48−5j)
           = 5j²−13j+12 > 0.
```
This contradicts the exchange bound. No contact at an exceptional outsider is presumed to be in T; it might only see isolated sites.

## No maximum-degree vertex touches a free edge

Take any degree-nine v. Then j=0, T=S, e≥5, and every inside endpoint of a crossing free edge has ambient degree at most eight. Let D be the total degree deficit in S. Each exceptional outsider accounts for at least one contact in T, disjoint from all ordinary contacts, and the incidence supply from T is at most 72−2e−D. As a result,
```
C−e ≥ 3u−2b−72+e+D ≥ 23−2b+D.
```
If b≤11 this is positive. If b=12, there must be at least two distinct deficient inside endpoints: a single one of ambient degree at most eight could not reach twelve distinct exceptional outsiders. Hence D≥2 and the bound is again positive. This gives the same exchange and proves the theorem.

The same argument directly gives a local criterion with no global free-edge cap: in the marked-center case it is enough to find a degree-nine center with j≥1 satisfying 30(j+2)>(j+1)(b+4(9−j)); in the no-touch case any center with 23−2b+D>0 suffices. The argument uses actual marked overlap rather than a union bound on abstract marks. [Erdős #151](https://www.erdosproblems.com/151) in full remains open; nothing is submitted.
