# Actual contact deficits sharpen the shadow-free maximum-degree test

Let v have maximum degree d≥6 in an n-vertex graph. In S=N(v) let k be the number of isolates, e the total number of link edges, D the sum of ambient degree deficits d−deg(a) over a in S, and K=2(e−ceil((d−k)/2))+D. Put ε=d mod 2, δ=(d−k) mod 2, and s=n−floor(d²/2). The loss from nonminimal link size and ambient degree deficit can be charged to the actual support threshold, yielding a stronger local condition than an order bound alone. A safe set avoids every ambient maximal clique of size at least two.

## Exact lower bound using the actual exterior supply

Use the [shadow-free full-link support argument](https://github.com/eliottcassidy2000/math/blob/f858ff2c54b54608f2108d7dd71d99d24a2efa9e/research/hadamard_erdos151_marked_centers_shadow_free_margin_20261214.md), with one change: use the **exact** S-to-exterior contact total L=d(d−1)−2e−D, instead of its upper bound d(d−2)+k−δ. Put u=n−d−1 and t=2u−L; so t=t₀+K with t₀=2s−2−ε−k+δ. Under failure w≥t, where w is the number of simple mates. Let k_S count isolated parents with simple mates. Let D_S be the sum of ambient degree deficits at simple parents and D_N=D−D_S the sum at nonsimple ones. The count of two-contact outsiders on the simple supports satisfies
```
M ≥ [w²−6w+3t+k_S−δ−K+D_N]/2
  = [w²−6w+3t+k_S−δ−2(e−ceil((d−k)/2))−D_S]/2.
```
Indeed at least u+t−2w outsiders have precisely two contacts. The nonsimple parents have at most (d−w)(d−2)+k−k_S−D_N exterior contacts, and at most w(d−w) mixed supports are available by pair uniqueness. Combining those two constraints gives the displayed formula. Crucially substituting the actual t into the earlier formula without its −K term would count missing contacts more than once.

Compare instead at the same order with t₀=2s−2−ε−k+δ. The bound becomes
```
2M ≥ w²−6w+3t₀+k_S−δ + 4(e−ceil((d−k)/2)) + 2D + D_N.
```
This is the usable improvement: an extra link edge returns four units, an ambient degree deficit two, and a deficit on a nonsimple parent another one.

**Concrete consequence.** Whenever t₀≥4 and
```
4(e−ceil((d−k)/2)) + 2D ≥ 6 ,
```
the right side is at least w²−6w+18−δ, and w≥t=t₀+K≥6. The same Mantel/equality-K_(2,3) contradiction as in the original proof now applies. For example, at d=9 and order 45 with three or four isolated link sites, t₀=4. Any two surplus link edges, one surplus link edge plus one ambient deficit, or three ambient deficits suffice, with no restriction on the shadow. This saves one vertex over the prior shadow-free order 46 for those local types. All these tests concern a supplied center, not the unrestricted quadratic boundary.
