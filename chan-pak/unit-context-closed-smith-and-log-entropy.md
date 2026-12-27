# The unit-only context Smith bank has a canonical order

Fix an odd prime p. Let u_i be the i-th positive integer coprime to p, and keep the formal context evaluations (u_i−1)! u_i^e Q(u_i²) for e=1 or 2. At precision p^r consider the image of integral polynomials Q. The exact local Smith exponents in this unit bank, in increasing order, are
\[
 a_i=v_p((u_i-1)!)+A_i+v_p(A_i!),\qquad A_i=\left\lfloor\frac{2(i-1)}{p-1}\right\rfloor .
\]
They are independent of parity. Consequently the base-p logarithm of the state count is
\[
 H_{\rm unit}(p,r)=\frac{(p-1)^2}{6p}r^2+\frac{(p-1)^2}{3p}r\log_p r+O_p(r).
\]

## Exact pivots

Use Newton polynomials ∏_(l<i)(X−u_l²), a monic integral basis; multiply evaluation at u_k by its factorial weight and u_k^e. Because u_k,u_l are units and p is odd, the valuation of their squared difference is the number of levels j≥1 at which their residues are the same modulo p^j up to sign. For each j the ordered unit residues in one full period consist of two consecutive lists, each containing one representative of every sign class: the residues below p^j/2, then their reflections in reverse order. Each such list has length M_j=φ(p^j)/2. The first i−1 nodes put at least floor((i−1)/M_j) in every sign class, with equality in the class of u_i. Thus the natural node sequence simultaneously minimizes the incremental product valuation at every level. Later rows also have at least as large a factorial valuation. The i-th column divided by p^a_i has integral entries over Z_p and a unit diagonal, with earlier rows zero. This proves the Smith form for every finite truncation and for the whole modular image, since the factorial weights eventually vanish modulo p^r. Summing floor((i−1)/M_j) over j gives A_i+v_p(A_i!) because M_j=((p−1)/2)p^(j−1).

## Second-order state count

Legendre gives a_i=(u_i−1+pA_i−s_p(u_i−1)−s_p(A_i))/(p−1). The affine slope is 3p/(p−1)². With m=floor((p−1)²r/(3p)), replacing the sum of positive parts by the sum of r−a_i for i≤m costs O_p(log²(r+2)): each valuation differs from its affine slope by O_p(log(i+2)) and the sequence is increasing. The affine part contributes (p−1)²r²/(6p)+O_p(r).

Write i−1=(p−1)q+t with 0≤t<p−1. Then u_i−1=pq+t, so all but the units digit in its digit sum come from q, which runs through consecutive integers with a fixed multiplicity. Also A_i is a consecutive integer run with fixed multiplicity (p−1)/2. For consecutive integers the mean digit sum over the first m is ((p−1)/2)log_p m+O_p(1) by decomposing each position into full periods, with the total error from incomplete periods O_p(m). Applying this to both sequences gives the stated coefficient of r log_p r. The proof uses the literal signed residue classes, not merely marginal frequency.

## Realization boundary

This completes the exact state-count side of the unit-only projection discussed alongside [S295](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/bridges.md). If a physical common-order construction maps onto it, length-L binary one-apex words require L≥(log₂ p)H_unit−O(1). This note does not prove the Hermite realization theorem or give a physical steering upper bound. In particular it does not say that the nonunit evaluations can be set independently of the units or that prescribed positive path counts are covered.
