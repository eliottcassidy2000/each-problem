# Near-top Walsh energy: a cycle partition transition at 79

The fixed-degree clique-bank optimum is not uniform toward the top degree. For a 2-regular named edge-observation graph (disjoint cycles), let f_l(k) be the weighted sum of selected k edges on C_l that form even-length path components, weight 4 per component. Full cycles are excluded; f_l(0)=1. For 0<k<l even and c≥1, the c-component term is l/c binom(k/2−1,c−1) binom(l−k−1,c−1) 4^c (choose positive even run lengths and positive gap lengths, root a run start, divide by c). The Walsh energy at degree k differs from the product-polynomial coefficient only by the common positive factor 1/(n)_k². See [degree-four peer proof](https://github.com/eliottcassidy2000/each-problem/commit/abf6ccf2de39198d4f5cdbcfdc3ae265e8bc1915).

Fix spare-edge count s=n−k; every cycle must have at least one unselected edge, so the partition has at most s parts.

* s=1, n odd ≥3: necessarily one C_n, score 4n.
* s=2, n even ≥6: either one C_n or two odd cycles. One cycle gives 4n(n−3); two odd cycles a,b give 16ab, uniquely maximized (unordered) by the nearest equal odd split. That value is ≥4n²−16>4n(n−3), so exactly the balanced odd pair wins.
* s=3, n odd ≥9: at most three cycles. Three must all be odd, giving 64abc, uniquely maximized by the three nearest equal odd sizes ≥3. Two cycles require one even l and one odd n−l, with spare counts 2 and 1 respectively. If l≥6, split it into two nearest-equal odd cycles; the preceding strict inequality improves the score while leaving the other cycle fixed. If l=4 the score is 16·4(n−4), strictly beaten by (3,3,n−6) with score 64·9(n−6). Thus the only competitors are one cycle or the balanced triple.
A single C_n has m=(n−3)/2 and score
O=n[4+16(m−1)+(32/3)(m−1)(m−2)].
For n=6t+1,6t+3,6t+5, the respective differences O minus balanced-triple score B are
4(16t³−208t²+58t+25),
4(2t+1)(8t²−100t−9),
4(16t³−176t²−198t−43).
For valid n≥9 and t≤12 all are negative (finite exact substitution); shifting t=13+u gives, respectively, 64u³+1664u²+11048u+3116; 64u³+1728u²+12008u+4644; 64u³+1792u²+13352u+11164, all positive for u≥0. Thus the unique maximizing cycle partition is the balanced odd triple through n=77 and the single C_n starting n=79. At n=77 the scores are 1,079,540 vs 1,080,000; at n=79 they are 1,169,516 vs 1,166,400. This is an exact all-order transition at degree n−3, not the fixed-degree asymptotic regime. Enumeration of cycle partitions through n=36 and higher-degree shell coefficients agrees with the corresponding small cases.

Archive lenses: [multi-run component law](https://github.com/eliottcassidy2000/math/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No global Chan–Pak realization or general d≥3 optimum follows.
