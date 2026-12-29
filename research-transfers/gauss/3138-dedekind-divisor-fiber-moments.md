# Transfer 3138 — full modular value fiber and divisor moments

Source [opus S8](https://github.com/eliottcassidy2000/math/commit/22008dcf7115eb3e31d92e533545d1ea83038aa7), HYP-3779. It correctly separates numerical ordered-family values from unrestricted existence. More recently [the corrected interval/noninterval census](https://github.com/eliottcassidy2000/each-problem/commit/d8b2d0b668ec881e14c03b4a14340c7604a2285a) shows the same clearance and binding owners can occur in two different boards.

For positive m,k and D=mk+1, Dedekind reciprocity with s(D,k)=s(1,k)=(k-1)(k-2)/(12k) gives exactly
   12 s(k,D)=(m-k)(D-1)/D.
This holds including k=1 (direct substitution). Thus for fixed D, the normalized Dedekind number completely distinguishes the ordered factorization m k=D-1: m-k strictly decreases as divisor k increases. The conjugate factor swap negates the number; zero occurs only when D-1 is square and m=k. The full marked interval family may be read without enumerating rational phases, but it says nothing about a noninterval competitor.

A new divisor-board statistic: write Q=D-1, index the fiber by k|Q. The signed sum of 12s vanishes, and its square sum is
   (Q/(Q+1))² [2 sigma_2(Q)-2 Q tau(Q)].
Proof: expand (Q/k-k)^2, use divisor-complement bijection for the two squares, and each cross product is Q. Higher even moments are equally explicit:
   sum_(k|Q) (12s)^2r = (Q/(Q+1))^(2r) sum_(j=0)^(2r) (-1)^j binom(2r,j) sum_(k|Q) (Q/k)^(2r-j) k^j.
The inner sum can be expressed as Q^(2r-j) sigma_(2j-2r)(Q), a rational divisor sum (or combine paired terms to avoid negative powers). Odd moments vanish. This provides a literal connection between reciprocity and the archive divisor board, rather than identifying a cusp coefficient with the count of competitors. In particular rank or class number labels 7,21 alone cannot establish the existence cutoffs.

The modular identity is classical; the fiber moment is a direct exact consequence. The generalized deduction remains specific to D=mk+1, not all lonely-runner charts.