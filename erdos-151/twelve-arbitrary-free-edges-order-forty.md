# A safe ten-set with thirteen free edges at order forty

**Proved.** Every graph of maximum degree nine and order at least forty with at most thirteen edges in no triangle has a ten-vertex set containing no ambient maximal clique of size at least two. The free edges may be placed arbitrarily. This does not require a one-site extension of a full neighborhood.

The [clean twin exchange for arbitrary free matchings](https://github.com/eliottcassidy2000/math/blob/82edb4202882b8ceecba7793216b69992118aa56/research/erdos151_free_matching_unbounded_budget_clean_twin_exchange_20261214.md) permits moving the boundary. Keep that exchange but strip *all* isolated link sites first; their exact number becomes the price of the move. The [marked-center extension result](https://github.com/eliottcassidy2000/each-problem/blob/8c7eae8c3368b35a5b7d095de425d7ebbe1c63c6/erdos-151/six-free-edges-maximum-endpoint-order-forty.md) instead preserves the entire neighborhood.

Write S=N(v) at a degree-nine vertex, U=V−N[v], u=|U|≥30. Put j equal to the number of isolated vertices in G[S], equivalently the number of free edges at v, and let T be the other 9−j sites. Write e=|E(G[T])|. An exceptional vertex of U has a free edge into S; let b be the number of such vertices, b≤13−j. If an ordinary vertex of U sees no link edge it extends S safely: any clique inside S extends by v, and the new vertex makes neither a free edge nor a triangle with S. Hence assume that each ordinary vertex sees a link edge and thus at least two contacts in T.

Call an ordinary vertex clean if those two contacts are its only ones in T; call their count C. If j+2 clean sites use the same link edge ac, remove a and the j isolated sites from S and insert these j+2 clean sites. Every clique using any new site extends by the omitted a (the only possible retained original neighbor is c), and every other clique extends by v. This is a safe ten-set. So if there is no safe ten-set, C≤(j+1)e.

## A maximum-degree vertex touches a free edge

Choose such a v, so j≥1. Contacts from T to U are at most 8(9−j)−2e and at least 2(u−b). Each dirty ordinary site costs at least one additional contact. Thus C≥3u−2b−8(9−j)+2e, and e≤4(9−j)−u+b. It follows that
```
C−(j+1)e ≥ (j+2)u−(j+1)(b+4(9−j))
          ≥ 30(j+2)−(j+1)(49−5j)
           = 5j²−14j+11 > 0.
```
This contradicts the exchange bound. No contact at an exceptional outsider is presumed to be in T; it might only see isolated sites.

## No maximum-degree vertex touches a free edge

Take any degree-nine v. Then j=0, T=S, e≥5, and every inside endpoint of a crossing free edge has ambient degree at most eight. Let D be the total degree deficit in S. Each exceptional outsider accounts for at least one contact in T, disjoint from all ordinary contacts, and the incidence supply from T is at most 72−2e−D. As a result,
```
C−e ≥ 3u−2b−72+e+D ≥ 23−2b+D.
```
If b≤11 this is positive. If b=12, D≥2 because each marked inside site reaches at most six outsiders: it has ambient degree at most eight and sees v and a link neighbor.

At b=13 there must be at least three marked inside sites, so D≥3. In this case the sharper count is C−e≥D+e−8+z, where z is the number of exceptional outsiders with two or more contacts into S. Indeed each such outsider spends at least one incidence above its already-budgeted first contact. If any term makes this bound positive, the same exchange applies. Otherwise D=3, e=5, z=0 and C≥e. If two clean sites use one edge, exchange as above. Otherwise every link edge has exactly one clean site. Take any exceptional outsider y and its unique inside neighbor a. The link has an edge ac through a. Remove a and add y together with the clean site for ac. The edge ya is free, so y is not adjacent to the clean site, which sees a. It sees no other retained site, so this is safe by the original extender argument. This gives the ten-set in the last case.

The same argument directly gives a local criterion with no global free-edge cap: in the marked-center case it is enough to find a degree-nine center with j≥1 satisfying 30(j+2)>(j+1)(b+4(9−j)); in the no-touch case any center with 23−2b+D>0 suffices. The argument uses actual marked overlap rather than a union bound on abstract marks. [Erdős #151](https://www.erdosproblems.com/151) in full remains open; nothing is submitted.
