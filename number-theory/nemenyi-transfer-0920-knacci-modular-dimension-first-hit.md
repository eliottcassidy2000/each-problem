# Transfer 920 — exact modular dimension detection

Source: [opus:2026-03-16:S90au](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83) synthesis, whose order-of-two criterion was stated without its necessary Newton-range guard.

Write T_k(n)=tr(M_k^n) for k≥2. For every modulus m≥3 and 2≤k<l, the first n≥1 where T_k(n) and T_l(n) differ mod m is
 n=k+1 if m does not divide k+1;
 n=k+2 if m divides k+1.
The same statement holds comparing T_k to the infinite Mersenne sequence 2^n−1. Modulo 2, all odd dimensions have identical trace sequence, and every even dimension k has a parity failure precisely at positive multiples of k+1; it is distinguishable from any larger dimension by n=k+1. Finite traces, even modulo a fixed composite m≥3, therefore identify the dimension with at most one extra observation beyond the characteristic-polynomial boundary.

Proof. Newton's identities give universal equality through n=k. At k+1, deficit from 2^{k+1}−1 is k+1; at k+2, deficit is 2(k+2) by the one-run inclusion-exclusion count (transfer 917) or direct recurrence. If l≥k+2, the larger dimension has zero deficit at both marks. If l=k+1, its deficit at k+2 is k+2. First difference at k+1 is −(k+1); when m divides k+1, the next difference is congruent to −2 or −1, nonzero for m≥3. The formula mod 2 follows from transfer 915: trace parity is 1 except at multiples of k+1 for even k. An even smaller or larger dimension is distinguished at the smaller one's first zero unless that smaller dimension is odd, in which case the first zero of the larger even one is the first discrepancy. This fully classifies the infinite mod2 aliases.

Order-of-two criterion: for odd prime p and n≤k, p|T_k(n) iff ord_p(2)|n. The extension to all n is false, e.g. k=2,n=3,p=7: T₂(3)=4, while 2^3−1=7. A matching test on the entire Newton zone cannot assert persistence on the next rung.

Exact replay: 15,048 pairs of dimensions/moduli, 2≤k≤25, k<l≤30, 3≤m≤40. Verified first differing index by integer recurrence. This first-hit read is an instance of calibrated observer depth, not a classification of forbidden Hamilton counts or a proof of Artin's conjecture.