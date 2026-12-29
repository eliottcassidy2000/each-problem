# Three pair conductors can glue their phases without a top mode

Let n=pqr for distinct odd primes. Use CRT coordinates on the frequency side. Suppose two integer words have zero primitive n-mode, and their coefficients agree up to a translation phase separately in each of the three exact pair conductors pq, pr, qr, all of which are nonzero. This is the phase input to [the prime-power mixed bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798572113591339), now on three overlapping conductors. It can be obtained by the individual diagonal argument on the three lower conductors. No agreement on the translations of these three layers is assumed.

Write their translation coordinates as (a_p,a_q), (b_p,b_r), (c_q,c_r). For any nonzero local frequencies x,y,z, take one cubic mark at

    (x,y,0), (-x,0,z), (0,-y,-z).

Its three factors are nonzero by Galois conjugacy within each layer. The ratio of the marks of the two words is the product of local root-of-unity phases with exponents x(a_p−b_p), y(a_q−c_q), z(b_r−c_r). Their orders divide the distinct primes p,q,r, so equality of even ONE such cubic mark forces all three differences to vanish separately. Thus the three pair layers already have a shared origin. After aligning it, singleton conductor p is recovered (including a zero) by a mark like

    (a,b,0), (x−a,−b,0), (−x,0,0),

where x≠0, a avoids 0 and x, and b≠0. The first two factors are nonzero and known. Likewise recover q and r using the corresponding pair layers. The weight supplies the constant term. This constructs a four-mark addition to the three local phase reads and weight: one glue mark and three singleton reads. It works without any nonzero singleton conductor. It does not yet treat a missing pair conductor or assert a recovery from unlabeled Hamilton endpoints.

The hypotheses occur for binary words: choose a nonconstant binary indicator in each of the three prime coordinates and take the not-all-equal Boolean function of the resulting bits. Its polynomial is X+Y+Z−XY−XZ−YZ. It has no top conductor and each exact pair conductor is nonzero, since that pair comes from one product and each local nonconstant prime indicator has no primitive zero. Thus top-zero does not generally reduce to a single proper period, unlike the two-prime case.

## Two pair layers force the shared singleton in the binary case

Suppose exactly pq and pr are active pair conductors. With top and qr zero, inverse Fourier says f(x,y,z)=g(x,y)+h(x,z). At each fixed x, a binary additive matrix can vary along at most one axis: if two summands vary, their combined min, max, and an intermediate value are distinct. Activity of both pair conductors forces some nonconstant y-slice and some nonconstant z-slice. Their slice means are respectively i/q and j/r with 0<i<q, 0<j<r, hence unequal. Consequently the exact p-conductor, which sees the nonconstant slice means, is nonzero.

Read the p-layer separately by its local phase invariant. One cubic mark with frequencies (a,b,0),(x−a,−b,0),(−x,0,0), all eligible as above, couples pq to the origin of p. The analogous mark couples pr to the same origin. After alignment, two more marks recover q and r (require the singleton target frequency nonzero and avoid zero in the two input q- or r-coordinates). This is another four-mark addition after the appropriate local phase reads.

If just pq is active, the word is an additive sum of a function of (x,y) and a function of z, so the binary condition forces the latter constant. Descend to pq with nonzero top mode. If no pair is active, the sum of three singleton functions likewise varies along at most one axis, so descend to that prime, or use the weight for a constant. These cases complete the three-distinct-prime top-zero *binary* reconstruction with adaptive choice of local phase reads. Knowing which layers vanish can be obtained from the second-order diagonal values or included as part of the phase input.
