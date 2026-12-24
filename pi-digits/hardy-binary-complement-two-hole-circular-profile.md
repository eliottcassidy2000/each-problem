# Two-hole extension of the binary alternating-repunit convolution

[Archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). The one-hole binary formula extends to a marked second forbidden word without any asymptotic argument.

In G=Z/M with M=2^r+1, remove two distinct residues a,b from the full group, and let F_m count ordered m-fold sums of the remaining alphabet. J is the all-ones vector, H=delta_a+delta_b. Since J*H=2J and J*J=MJ,

    F_m = ((M-2)^m-(-2)^m)/M J + (-1)^m H^{*m}.

This identity holds for every finite abelian group of odd size. Write d=b-a, q=ord(d) (odd). On the coset ma+<d>, H^{*m}(ma+jd)=W_m(j)=sum_{k≡j mod q} binom(m,k), and zero elsewhere. The entire correction is a circular Pascal row, not a single exceptional residue.

Define the doubled circular distance D_m(j)=min_{ell∈Z}|2j-m+2q ell|. W_m is constant on equal distances and decreases strictly as D increases whenever the smaller of the compared values is positive. More precisely all positive levels are strictly ordered by distance, and only the zero tail can tie across different distances. Induction starts with the point mass m=0. At each step an interior distance D has value w_{m-1}(D-1)+w_{m-1}(D+1); reflect at 0 and q. For adjacent levels D,D+2 in a new row the difference telescopes to w(D-1)-w(D+3), with reflection replacing the outer negative index by its magnitude and q+1 by q-1. The old distances are ordered; if the farther new level is positive, at least its nearer summand is positive, and the two outer comparison indices are different (q>=3, including the two-level boundary). This proves strictness by induction, including the endpoint cases.

Consequences:
* Even m: unique maximum at ma+(m/2)d. Its exact excess over the constant baseline is W_m(m/2).
* Odd m: maximize by minimizing W_m. If q<M then all M-q outside-coset residues maximize, together with the q-min(m+1,q) unseen residues inside. If q=M and m<q-1, the maximizing count is q-m-1. For q=M and odd m>=q-1, the unique maximum is the antipodal index j=(m+q)/2 mod q; its correction is negative. At m=q-2 there is exactly one missing antipode and the two cases meet.
* The max-min spread is W_m(central) when q<M; otherwise W_m(central)-W_m(antipodal). Exact circular edge weights retain the order of the difference d, information invisible in a two-hole count.

Checked 4,900 circular Pascal rows for every odd q from 3 to 99 and m=1..100: all equal-distance equalities and pairwise order/strictness comparisons passed. This is a modified binary alphabet model, not a fact about digits of pi.

Three sources: [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [antipodal contact-word inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [C5 group algebra character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Fermat's [twisted Lucas census](https://github.com/eliottcassidy2000/each-problem/commit/2baf59a328bb8641d3bedee5da919a2eaf96dc8b) likewise depends on the order of a named cyclic shift rather than primality of the modulus.
