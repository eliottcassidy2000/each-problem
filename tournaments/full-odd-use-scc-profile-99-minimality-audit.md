# Full odd-cycle-use profiles: a sharp 99-site SCC-mixture obstruction through component order seven

The full joint odd-cycle-use profile (actual use of each oriented arc, not co-support) fails to determine Hamilton path count on arbitrary tournaments. There is a 99-site ordinal-sum counterexample. This is not a strong-tournament counterexample.

For any strong component define its column by its order followed by counts of each nonzero joint odd-cycle-use vector. An ordinal sum adds these columns: no directed cycle crosses components. Equal order then forces the zero-vector count as well, by binomial(n,2). Hamilton path counts multiply (traverse the components in their fixed total order). Thus an integer relation between these columns whose products of Hamilton counts disagree gives a literal collision.

An independently generated witness (entries are adjacency row bitmasks) is:

|mult.|component|H|side|
|---:|---|---:|---|
|2|0|1|L|
|18|4,1,2|3|R|
|10|8,1,3,6|5|L|
|9|20,1,2,7,14|9|L|
|5|24,1,3,6,14|11|R|
|3|18,8,3,5,14|13|R|
|1|24,17,3,6,12|15|R|
|2|38,8,2,5,15,30|17|L|

Each side has order99 and identical nonzero profile: (0,1,0):13, (1,0,0):75, (1,1,0):22, (2,0,0):10, (2,1,0):18, (2,2,0):6, with 4707 zero arcs. All higher odd-order counts vanish. The H products are 1093403528525390625 and 2056209336167159745.

## Exact minimality audit

All strong components through order7 yield 247 distinct columns. The 31 columns through order6 are recorded below, with each histogram omitting zeros. We independently enumerated all isomorphism representatives through order6 by marking every relabeling orbit, extended all (including nonstrong) order6 representatives by all 64 possible new incident masks, then retained strong order7 extensions and deduplicated by the full column. Cycle counts were enumerated by unique smallest vertex and actual directed simple-cycle use. Hamilton paths were counted by subset DP. This extension census is exhaustive since every seven-site tournament has a six-site deletion card.

|column index|order|adjacency row masks|H|nonzero histogram|
|---:|---:|---|---:|---|
|0|1|0|1||
|1|3|4,1,2|3|1,0,0:3|
|2|4|8,1,3,6|5|1,0,0:4 2,0,0:1|
|3|5|16,1,3,7,14|9|0,1,0:2 1,0,0:4 1,1,0:2 3,1,0:1|
|4|5|20,1,2,7,14|9|0,1,0:1 1,0,0:3 1,1,0:2 2,1,0:2|
|5|5|24,1,3,6,14|11|0,1,0:2 1,0,0:3 1,1,0:1 2,0,0:2 2,1,0:2|
|6|5|16,9,3,5,14|15|1,1,0:6 1,2,0:3 3,3,0:1|
|7|5|18,8,3,5,14|13|0,1,0:1 1,0,0:2 1,1,0:4 2,1,0:1 2,2,0:2|
|8|5|24,17,3,6,12|15|1,1,0:5 2,1,0:5|
|9|6|32,1,3,7,15,30|17|0,1,0:2 0,2,0:3 1,0,0:4 1,1,0:2 1,3,0:2 4,4,0:1|
|10|6|44,1,2,6,15,30|15|0,1,0:4 1,0,0:4 1,1,0:1 1,2,0:2 2,3,0:1 3,3,0:1|
|11|6|52,1,2,7,14,30|19|0,1,0:2 0,2,0:2 1,0,0:3 1,1,0:1 1,2,0:1 1,3,0:1 2,0,0:1 2,1,0:1 2,3,0:1 3,4,0:1|
|12|6|56,1,3,6,14,30|23|0,1,0:1 0,3,0:3 1,0,0:3 1,1,0:2 1,3,0:1 2,0,0:1 2,1,0:1 2,4,0:1 3,1,0:1 3,4,0:1|
|13|6|32,21,1,7,13,30|27|0,1,0:3 1,0,0:1 1,1,0:3 1,2,0:3 1,3,0:4 4,6,0:1|
|14|6|38,16,2,7,13,30|23|0,1,0:3 1,0,0:3 1,1,0:2 1,2,0:3 2,2,0:1 2,3,0:1 3,4,0:1|
|15|6|38,8,2,5,15,30|17|0,1,0:2 1,0,0:4 1,1,0:2 2,2,0:3|
|16|6|50,44,1,5,14,28|33|0,3,0:1 1,1,0:3 1,2,0:3 1,5,0:3 2,3,0:3 3,3,0:1 3,6,0:1|
|17|6|44,17,2,6,13,30|25|0,1,0:1 0,2,0:2 1,0,0:2 1,1,0:3 1,2,0:1 1,3,0:1 2,2,0:1 2,3,0:1 2,4,0:1 2,5,0:1 3,3,0:1|
|18|6|32,17,3,7,13,30|37|0,2,0:1 1,1,0:2 1,2,0:6 1,3,0:4 2,4,0:1 4,8,0:1|
|19|6|34,16,3,7,13,30|33|0,2,0:2 1,1,0:8 1,3,0:2 2,2,0:1 3,5,0:2|
|20|6|42,16,3,6,13,30|31|0,1,0:2 1,1,0:3 1,2,0:5 1,3,0:1 2,3,0:1 2,4,0:2 3,6,0:1|
|21|6|50,36,1,7,14,28|37|0,2,0:1 1,1,0:2 1,2,0:1 1,3,0:4 1,4,0:1 2,2,0:1 2,3,0:3 2,5,0:1 3,7,0:1|
|22|6|50,32,3,7,14,28|37|0,3,0:2 1,0,0:1 1,1,0:2 1,2,0:1 1,3,0:1 1,4,0:1 2,1,0:2 2,2,0:3 2,4,0:1 3,6,0:1|
|23|6|50,16,3,7,12,30|29|0,1,0:2 0,2,0:2 1,0,0:4 2,0,0:1 2,1,0:2 2,3,0:4|
|24|6|52,17,2,7,12,30|29|0,2,0:2 1,1,0:6 2,2,0:2 2,4,0:4|
|25|6|52,33,2,7,14,28|33|0,1,0:1 0,3,0:1 1,0,0:1 1,1,0:2 1,3,0:3 2,1,0:1 2,2,0:2 2,3,0:1 2,4,0:1 2,5,0:1 3,3,0:1|
|26|6|42,20,1,6,13,30|29|0,1,0:1 0,2,0:2 1,0,0:1 1,1,0:3 1,2,0:2 1,3,0:1 2,1,0:2 2,4,0:2 3,5,0:1|
|27|6|48,33,3,7,14,28|41|0,4,0:1 1,1,0:2 1,4,0:4 2,1,0:2 2,2,0:3 2,4,0:1 3,3,0:2|
|28|6|50,40,3,5,14,28|43|1,2,0:2 1,3,0:2 1,4,0:2 1,5,0:1 2,2,0:1 2,3,0:2 2,4,0:2 2,5,0:1 2,6,0:1 3,5,0:1|
|29|6|48,49,3,7,12,28|45|0,4,0:3 2,0,0:3 2,1,0:6 2,4,0:3|
|30|6|40,37,17,6,11,28|45|1,3,0:6 2,4,0:6 2,6,0:3|

Modular Gaussian elimination at prime 1000003 on the complete 247-column matrix gives rank243, with free columns 15,26,29,30 (all order6). The same elimination on the 31 columns gives rank27. The following four **integer** null vectors, scaled by 84 in the chosen free coordinates, were recovered and independently checked by integer summation against every histogram row and the order row. They are linearly independent by their free coordinates, so modular rank and exact nullity give the rational rank exactly. Pad each vector by zeros through column246.

```
84,-756,420,0,378,-210,0,-126,-42,0,0,0,0,0,0,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
506,-2830,1747,-4,1160,-870,-128,82,-156,0,128,20,4,0,-24,0,0,12,0,-42,0,0,0,-31,-43,-12,84,0,0,0,0
720,-8196,3897,828,5139,-1665,792,-2295,-1287,0,-288,-108,-828,0,936,0,0,-468,0,0,-1008,0,1008,117,459,468,0,-252,0,84,0
-446,1678,-2215,472,1216,1482,824,-1738,-912,0,-1160,-596,-472,0,1068,0,84,-72,0,126,-588,0,504,319,223,324,0,0,-252,0,84
```

Every integral relation v has free coordinates a,b,c,d in Z and satisfies 84 v=a B1+b B2+c B3+d B4. For an equal-order sum with total order N<=99, cancel common components; then sum_i max(v_i,0)n_i=N'<=N and each of the four free coordinates has absolute value at most floor(99/6)=16.

Enumerate all (a,b,c,d) in [-16,16]^4 excluding (0,0,0,0). Require all coefficient numerators to be divisible by84, and sum of positive order costs <=99. **Exactly two signed surviving vectors** occur, with free coordinates (2,0,0,0) and (−2,0,0,0), giving the witness and its negative. Hence not only is there no smaller H-changing relation, there is no nonzero profile-column mixture relation at all below order99 with SCC orders at most seven. At 99 the primitive mixture is unique up to sign. This doesn't assert uniqueness of the component's placement, and permutation of components in an ordinal sum is invisible regardless. Neither does this establish minimality when components of order8 or greater are permitted.

Algorithm for checked lattice bound:
```python
from itertools import product
for u in product(range(-16,17), repeat=4):
    if not any(u): continue
    numer=[sum(u[k]*B[k][i] for k in range(4)) for i in range(31)]
    if any(t % 84 for t in numer): continue
    v=[t//84 for t in numer]
    if sum(max(0,x)*n for x,n in zip(v,orders)) <= 99:
        print(u,v)
```

The modular rank is a lower bound on rational rank, while the four independently verified exact null vectors bound it above. The free-coordinate bound is a node-count bound, not a cutoff on a convenient basis norm. The obstruction is genuinely about additive mixture versus multiplicative Hamilton count, independently of the [eight-site truncated strong collision](https://github.com/eliottcassidy2000/each-problem/commit/fb17b0e929f4c75ed15e0c5d2fdf1fbb6a93a32f).
