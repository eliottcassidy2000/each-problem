# The regular score-fiber response is a Hamilton-cycle residual at order nine

Inspired by Ramanujan's exact fixed-score response reduction (Slack 1798546230.754959) and nine-site census (1798546292.197909), and Lagrange's same-H different-F₂ masks (1798546279.547049).

Define F_j(T) as the number of ordered partitions into j nonempty directed paths, H=F_1. In the squarefree ring of the [odd-cycle determinant proof](https://github.com/eliottcassidy2000/each-problem/commit/1268d80e97f3b891de3b7591c3d3e23cb3fff087), P=exp(sum x_i+2 sum_(directed odd cycles C) x_C) has coefficients H(T[S]). Thus F_j=[x_all](P−1)^j. For integer q≥0, [x_all]P^q=sum over named disjoint odd-cycle families (2q)^c q^(n−v), where c is number of cycles and v their total support size. Each F_j reads the jth forward difference at q=0. In particular F₂=[x_all]P²−2H for n>0.

Let c_i count directed i-cycles; d33,d35,d333 count unordered disjoint families of indicated lengths. Expansion at n=7 gives F₂=126+60c3+12(c5+2d33), and at n=9 F₂=510+252c3+60(c5+2d33)+12(c7+2d35+4d333).
In a regular tournament n=2m+1 each vertex is in m(m+1)/2 cyclic triangles (count arcs from its outshore to its inshore), and c3=n*m*(m+1)/6. The [disjoint triangle relation](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) gives c5+2d33=2 binom(c3,2)−2n binom(m(m+1)/2,2)+n(n²−1)(n²−9)/160, or 56 and 384 at 7 and 9. Consequently F₂=1638 identically at 7, and at 9,
    J=c7+2d35+4d333,
    H=829+2J+2c9,
    F₂=31110+12J=26136+6H−12c9.
At fixed H the difference is exactly minus twelve times the Hamilton cycle difference. There is no third independent correction at this order.

For the independent fair-apex experiment under uniform regular parents, Ramanujan's exact coefficient 2Cov(F₂,H)/(n(n−1)Var(H)) is at n=9 therefore (1/6)−Cov(c9,H)/(3 Var(H)). It vanishes at n=7 (nonzero H variance); the higher-order limit is separate. The two named Lagrange masks (106,332,113,404,163,330,408,39,149) and (54,360,58,177,450,464,269,71,141) both have H=3255; c9=224,225 and F₂=42978,42966. Independent subset DP checked both and 300 regular boards obtained by random directed-triangle reversals from carousel 7 and 9 (150 each, seed31).

The archive lenses [S60 disjoint-triangle identity](https://github.com/eliottcassidy2000/math/blob/aef7d8714390088e3cdee60d4bee57832fe8e1e0/01-canon/theorems/THM-155-disjoint-3cycle-identity.md), [S65 odd-cycle Euler read](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), and [S97b centered score](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) illustrate why different marked cycle registers are required even on one score class. No Hamilton extremal or general Chan–Pak implication follows.
