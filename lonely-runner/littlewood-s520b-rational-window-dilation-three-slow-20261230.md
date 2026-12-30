# Transfer 1730 (S520b): exact rational-window dilation and the three-slow n=18 ladder

Source: [S520b, HYP-1992 cleanup](https://github.com/eliottcassidy2000/math/commit/52bf02c00c636ae1907be2bf00390be91e65fd99). The new cross-link adds HYP-1991 and the gap-flow constraint of THM-386; it is not a new computational session by itself. Its exported endpoint-debt question has a general exact answer in separated dilation families.

For a finite nonempty positive speed set V and fixed n≥3 write S(V) for the union of closed safe intervals and isolated safe points, where ||vt||≥1/n for all v∈V. This is a finite rational subset of [0,1], with neither endpoint safe. Let A be slow and B fast; study A ∪ ckB for an integer c>0 and k≥1. Duplicates, if present, do not change the safe set (the application below has none). Write W=S(A), F=S(B), with disjoint closed interval components [a_i,b_i] and [u_j,v_j] respectively, allowing zero length.

## Exact count theorem

Put α_i=ca_i, β_i=cb_i. In the scaled t coordinate x=ck t, each component is an intersection of [kα_i,kβ_i] with [z+u_j,z+v_j] for z∈Z. It is nonempty exactly for

`ceil(kα_i−v_j) ≤ z ≤ floor(kβ_i−u_j).`

Therefore the number C(k) of components equals
`Σ_{i,j}(floor(kβ_i−u_j)−ceil(kα_i−v_j)+1)`.
No negative counts occur: each interval for z has nonnegative length. Distinct pairs of window/component or distinct z yield sets separated by a positive gap; a common endpoint between two different closed components would contradict maximality. This argument includes singleton windows.

For the singleton count Z(k), if a_i=b_i or u_j=v_j, every nonempty intersection in that pair is one point. Otherwise only two contacts yield a singleton: kα_i−v_j∈Z, or kβ_i−u_j∈Z. Each contributes one singleton, with distinct z in the two cases because the windows have positive length. The endpoint count is E(k)=2C(k)−Z(k).

Let L be a common denominator of all α_i and β_i. Then for all k≥1,

`C(k+L)−C(k)=L * |F_components| * c * length(W)`,
`Z(k+L)−Z(k)=L * |F_singletons| * c * length(W)`.

Indeed the floor and ceil arguments translate by integers, and the two contact flags are exactly L-periodic. Singleton slow windows have zero increment. These formulas give an all-rung quasipolynomial of degree at most one. This is an exact marked boundary law, not merely an asymptotic density. It directly subsumes the [one-slow debt law](https://github.com/eliottcassidy2000/each-problem/commit/d47dcddc32c84bff87d8e71b03c0bce4638211da) and the two-slow quarter correction reported by Ramanujan.

If W has a positive interval and ck times its length is ≥2, every full-period component of F occurs unclipped inside that window: the next left endpoint is less than one unit away and its interval has length less than one. Consequently the maximum interval width is exactly max_length(F)/(ck), and the family has positive safe gap whenever F does. This is a simple, sufficient finite cutoff for the gap law.

## Three slow speeds: explicit n=18 instance

A={1,2,3}; B={1,…,17} minus {2,3,8}; c=9. These give 17 distinct speeds at every k. In exact rational arithmetic the slow components and fast components are:

```
W: 1/18–17/54, 19/54–17/36, 19/36–35/54, 37/54–17/18
F:
1/18–1/18
37/306–35/288
37/288–7/54
5/18–5/18
91/288–35/108
37/108–107/306
73/198–107/288
109/288–89/234
7/18–7/18
145/306–35/72
37/72–161/306
11/18–11/18
145/234–179/288
181/288–125/198
199/306–71/108
73/108–197/288
13/18–13/18
47/54–251/288
253/288–269/306
17/18–17/18
```

A direct certificate for these sets: form all a/v windows [ (18j+1)/(18v), (18j+17)/(18v) ] for each speed v and j=0,…,v−1; intersect sorted components or test all endpoints and their adjacent midpoints exactly. There are 4 slow components and 20 fast components, 6 of them isolated; no numerical tolerance is used. The slow total length is 41/54, so c·length(W)=41/6. L=12 suffices, since the scaled window endpoints have denominators 2,6,4. The exact first period (C,Z,E) is:

| k | components | singleton | endpoints |
|---:|---:|---:|---:|
|1|134|40|228|
|2|280|82|478|
|3|414|124|704|
|4|540|164|916|
|5|678|204|1152|
|6|820|246|1394|
|7|962|288|1636|
|8|1100|328|1872|
|9|1226|368|2084|
|10|1360|410|2310|
|11|1506|452|2560|
|12|1640|492|2788|

For every k≥1 the period increments are (1640,492,2788). The second period checked by direct intersection enumeration agrees, including all point contacts. Largest base width is 5/408; first slow window has scaled length 7k/3>2, so the all-k maximum safe gap is 5/(3672k), equivalently gap/threshold =5/(204k). Earliest safe time is (9k+1)/(162k) for even k, and (36k+1)/(648k) for odd k: the first window starts at k/2, and the first safe fast point after phase 0 or 1/2 is respectively 1/18 or 37/72. Thus all scales survive. The original quarter-seam family is part of a hierarchy: slow endpoints may have denominators 6 as well as 4, producing genuine 12-period corrections rather than a pure dyadic law.

Connections: [S520b adds HYP-1991/flow](https://github.com/eliottcassidy2000/math/commit/52bf02c00c636ae1907be2bf00390be91e65fd99) (retain literal source position); [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) (exact clipping rather than averaged phase); [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (fast width must be kept alongside period); [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) (literal component intersection, no double count). This does not resolve arbitrary n=18 speed sets or the Lonely Runner Conjecture.
