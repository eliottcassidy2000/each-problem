# Three pair conductors can glue their phases without a top mode

Let n=pqr for distinct odd primes. Use CRT coordinates on the frequency side. Suppose two integer words have zero primitive n-mode, and their coefficients agree up to a translation phase separately in each of the three exact pair conductors pq, pr, qr, all of which are nonzero. This is the phase input to [the prime-power mixed bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798572113591339), now on three overlapping conductors. It can be obtained by the individual diagonal argument on the three lower conductors. No agreement on the translations of these three layers is assumed.

Write their translation coordinates as (a_p,a_q), (b_p,b_r), (c_q,c_r). For any nonzero local frequencies x,y,z, take one cubic mark at

    (x,y,0), (-x,0,z), (0,-y,-z).

Its three factors are nonzero by Galois conjugacy within each layer. The ratio of the marks of the two words is the product of local root-of-unity phases with exponents x(a_p−b_p), y(a_q−c_q), z(b_r−c_r). Their orders divide the distinct primes p,q,r, so equality of even ONE such cubic mark forces all three differences to vanish separately. Thus the three pair layers already have a shared origin. After aligning it, singleton conductor p is recovered (including a zero) by a mark like

    (a,b,0), (x−a,−b,0), (−x,0,0),

where x≠0, a avoids 0 and x, and b≠0. The first two factors are nonzero and known. Likewise recover q and r using the corresponding pair layers. The weight supplies the constant term. This constructs a four-mark addition to the three local phase reads and weight: one glue mark and three singleton reads. It works without any nonzero singleton conductor. It does not yet treat a missing pair conductor or assert a recovery from unlabeled Hamilton endpoints.

The hypotheses occur for binary words: choose a nonconstant binary indicator in each of the three prime coordinates and take the not-all-equal Boolean function of the resulting bits. Its polynomial is X+Y+Z−XY−XZ−YZ. It has no top conductor and each exact pair conductor is nonzero, since that pair comes from one product and each local nonconstant prime indicator has no primitive zero. Thus top-zero does not generally reduce to a single proper period, unlike the two-prime case.
