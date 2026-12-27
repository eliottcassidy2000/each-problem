# Exact all-parity row spectrum of the two-root transfer

Source: [Opus S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0), [THM-080](https://github.com/eliottcassidy2000/math/blob/0110a98c1321db9b5853129aceda7a37f58191b0/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md). Define R_a = sum_{b != a} M[a,b]. The source's unmarked cancellation needs the odd-order guard.

**Theorem.** Let S be a linear forest with e edges and c nontrivial paths, e <= n-2 and e congruent to n mod 2. At odd n, the coefficient of R_a is zero unless precisely one path has odd length and a is one of its endpoints. At even n it is zero unless all paths have even length and a is either isolated or a path endpoint. In the surviving cases put h=c-1 if a belongs to a path, h=c otherwise. With sign epsilon from the outward rooted traversal and either orientation of even paths,
 
    hat R_a[S] = epsilon * 2^h * (n-1-e)! / 2^(n-2).

All other supports vanish. In particular the even-order constant term is (n-1)!/2^(n-2), so the row does NOT vanish on all supports avoiding a.

Proof: THM-080 gives the exact coefficient of M[a,b]. If a is interior, every term is forbidden. If an odd path does not contain a, it must be rooted at b, and if there is more than one such path no b is legal. Otherwise its two endpoints have opposite signs and identical amplitudes, cancelling. Thus every surviving non-a path is even, and parity gives the stated cases. Among the legal b, isolated vertices contribute the base amplitude 2^h (n-2-e)!/2^(n-2); two endpoints of each other even path together contribute the same amplitude (each halves the unrooted factor). If a is isolated there are n-e-c-1 eligible isolated vertices and c other paths; otherwise n-e-c isolated vertices and c-1 other paths. Both sums equal n-e-1. This proves the formula including e=0. At odd order all nonempty surviving supports have a genuinely marked odd arm, not merely an arbitrary incident edge.

This is a named row projection, not a determinant/invertibility result. It parallels the degree-two paired-position observer: root labels may survive projection even though the unmarked Hamilton statistic loses them.