# Complete robust carry-mask capacity: upper-period parity is decisive

For any lower modulus \(m\) and any linearly 3-AP-free \(A\subseteq[0,m)\), write \(c(A;m)\) for the largest subset with no wrapped triple \(x+z-2y=\pm m\), including repeated lower endpoints. Let \(F_A(Q)\) be the maximum combined size of upper residue masks modulo \(Q\) that work on **every** linearly 3-AP-free upper carrier. Then
\[
 F_A(Q)=
 \begin{cases}
 Qc(A;m),& Q\ \mathrm{odd},\\
 \frac{Q}{2}\max_{D\subseteq A}(2|D|-|E(D)|),&Q\ \mathrm{even},
 \end{cases}
\]
where \(E(D)\) is the set of endpoint labels of wrapped triples in \(D\).

The even case is the [half-integral endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/d0d3f41d3591454a28b6e77470f1c4840159e59a). The odd case extends [complementary threshold rounding](https://github.com/eliottcassidy2000/each-problem/commit/02a1d3817a036d2b4f331fe211a4401353eebfe0) to **even lower moduli**, too. Lower endpoint parity is not needed: color by which half of \([0,m)\) contains the label, with split at \(\lceil m/2\rceil\). Each half has diameter strictly less than \(m/2\), so every wrapped triple uses both colors. This includes a wrapped triple with two equal endpoints.

For clarity, at threshold \(t\in[1,Q]\) select mask sizes at least \(t\) on the first half and at least \(Q+1-t\) on the second. If these pick a wrapped triple, robust compatibility makes the endpoint sumset disjoint from the translate of twice the middle mask. Let \(H\) be the endpoint sumset stabilizer, \(h=|H|\). The sumset is \(H\)-saturated, so the disjointness holds against the \(H\)-saturation of twice the middle mask. Since \(Q\) is odd, doubling is an automorphism also of the quotient by \(H\). Kneser's theorem therefore shows all three saturated cardinalities sum to at most \(Q+h\). On the other hand the two complementary thresholds round up to multiples of \(h\) whose sum is **exactly** \(Q+h\); this uses \(h\mid Q\) and the sum of the thresholds \(Q+1\). Because both colors occur and the repeated threshold is positive, the third mask gives a contradiction. This argument applies also if the two endpoint masks are the same mask. Averaging the threshold subsets proves the odd-period upper bound, and full masks on a cyclic maximum attain it.

Thus for the seam-16 witness the sharp law is \(4Q\) on every odd \(Q\) and \(9Q/2\) on every even \(Q\). No coprimality relation between \(Q\) and \(m\) is needed. The modular model itself is now closed. To go beyond it one must use restrictions on the actual upper carrier or a construction outside robust residue masks. This is not a statement about actual maximal densities or the signed-power means.
