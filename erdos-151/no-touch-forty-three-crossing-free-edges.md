# The degree-nine no-touch case tolerates 43 crossing free edges

Suppose G has n≥40 and maximum degree nine, and no free edge (edge in no triangle) meets a degree-nine vertex. If *some* degree-nine center sees at most 43 free edges across its neighborhood boundary, G has a ten-set containing no ambient maximal clique of size at least two. In particular 43 arbitrary free edges are allowed in this no-touch case. The proof combines the [empty link-edge rule for simple mates](https://github.com/eliottcassidy2000/each-problem/commit/78c671485a1a1816b1068278bcf23451186b9c71) with a larger exchange class: outsiders with two contacts, only one of which is free.

Let S=N(v), U=V−N[v], u≥30, e=e(G[S])≥5, and D the degree deficit sum in S. Count b exceptional outsiders (those with a free edge into S), h crossing free edges, w exceptional outsiders with one S-neighbor, and t exceptional outsiders with at least three S-neighbors. Every ordinary outsider sees a link edge or extends S safely. Suppose no safe ten-set exists.

An exceptional outsider is usable at a if its sole free contact is a and it has at most two contacts into S. Any two usable outsiders at a can replace a. Each has at most one retained contact and that contact is not free; the two newcomers cannot be adjacent because both see a and their edges to a are free. Thus no new ambient maximal clique appears. Consequently usable outsiders have distinct marked parents; since those parents are deficient, the usable count is at most D. Each exceptional outsider that is not usable and not among the t high-contact sites has at least two free edges. Therefore
```
h ≥ 2b − D − t.
```
Now count all S–U incidences. Ordinary outsiders use at least two, and the exceptional ones use at least two except for the w simple sites (saving one each), whereas the t high-contact sites use at least three. Hence
```
72−2e−D ≥ 2u−w+t,   so   D+t ≤ 2+w.
```

On the other side of the same ledger, let C count ordinary outsiders with exactly two contacts. The supply bound is at least 3(u−b)−C + 2b−w. Two clean ordinary outsiders attached to one link edge ac can replace a; every new clique extends by the omitted a. A simple exceptional outsider at a and one clean ordinary outsider attached to ac can also replace a: the simple mate has no retained contacts and cannot see the clean outsider. The w simple mates have distinct parents, so at least ceil(w/2) link edges are forbidden to carry clean outsiders, as the link has minimum degree one. Thus C≤e−ceil(w/2), and comparing supply and demand yields
```
b ≥ 23 + (e−5) + D − floor(w/2) ≥ 23 + ceil(w/2),
```
where D≥w was used. In particular w≤2(b−23). Combining all three inequalities gives
```
h ≥ 2b−D−t ≥ 2b−2−w ≥ 44.
```
This is per center and proves the claim. The shortfall is forced into a different observable: once single-free exchange certificates vanish, surviving outside marks must come in double-free contacts. The result does not cover graphs with a free edge at a maximum-degree vertex.
