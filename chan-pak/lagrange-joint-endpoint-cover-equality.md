# Simultaneous right and left endpoint-cover equality

Use the [weak-deletion ratio framework](https://github.com/eliottcassidy2000/each-problem/commit/6916b4c153302ec64bb63883532ccc2e3b5b5e45) and the structural endpoint criterion (right: outdegree one and deletion nonstrong; left: converse). Fix distinct named a (right), c (left) at order n≥4 and write R for the tournament on the other m=n−2 vertices.

If a→c, all the other contacts are forced, c→R→a, and every R works. Otherwise c→a, write b for the unique outneighbor of a and d for the unique inneighbor of c; b and d can be equal. Suppose R has ordered strong components C₁,…,Cₖ, and b∈Cᵢ,d∈Cⱼ. The exact rule is 1<i≤j<k.

Indeed T−a is R with c added, with every arc from c except d→c. Its first component comprises c and C₁,…,Cⱼ: c reaches all those components directly or through an earlier one, and they reach c via d. Exception: when C₁={d}, the first component is just {d}. Either way the requirements are j<k and i≤j (if k=1, the residual has at least two vertices and the added card is strong). The converse argument in T−c gives 1<i and i≤j. Both requirements also guarantee T is strong: a enters the first component of T−a through b, and any later component gives a return to a. This proves necessity and sufficiency, including b=d.

Thus for a fixed R the number in the reverse-contact case is the sum of |Cᵢ||Cⱼ| over 1<i≤j<k. In particular the first and last SCCs never supply a port in that case. Let T(z)=∑2^binom(m,2) z^m/m!, S=1−1/T, and D=z d/dz. An equal-component choice contributes D²S; a strictly ordered pair contributes (DS)². Separating the surrounding component runs gives the reverse-contact EGF
(T−1)² [T² D²S + T³ (DS)²] = (T−1)² [D²T − (DT)²/T].
Each positive-length outer run is required. Adding T for the a→c type and multiplying the mth EGF coefficient by m! n(n−1) gives the labeled count. The endpoint criterion makes each named pair unique at order ≥4. Literal labeled enumeration gives forward/reverse splits 24/0, 160/120, 1920/2160 at n=4,5,6 respectively.
