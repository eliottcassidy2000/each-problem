# All multipliers at fixed nonunit conductor: exact common Green lattice and full Smith quotient
2027-01-01. Extends Nemenyi's all-intercept fixed-multiplier index and Lagrange's exact Smith factors (https://github.com/eliottcassidy2000/each-problem/commit/0181757cf65b58e447ad4adbed227a995271ba50). Uses Hardy's unit-power congruence denominator N_k, but concerns the unscaled Green normalization, not an image-J equivalence.

Let m=dn, d>=2. Fix k>=1, and require integrality of G_k^{-1}R_(a,b)G_k for every multiplier a mod m with gcd(a,m)=d and every intercept b. G_k is inverse Laplacian power on zero-sum vectors, identity on constants. Fold the input to F∈Z^d by sums over residue classes mod d; let S=sum F. Folding is surjective.

**Theorem.** Define
    N_k=2^(3+v_2(k)) prod_{p odd, p-1|2k} p^(1+v_p(k)),
    H = prod_{p|n,p|d} p^min(v_p(n),v_p(d)) *
        prod_{p|n,p∤d} p^min(v_p(n),v_p(N_k)).
Then the common input lattice has exact quotient Smith factors
    n/H, n e_1, ..., n e_(d-1),
where e_i are the Smith factors (padded with ones) of multiplication by u^(2k+1) on Z[u]/S_d, S_d=((1+u)^d-1)/u. Its index is n^d d^(2k+1)/H. This replaces the fixed multiplier h=gcd(n,d(1-a^(2k))) by a uniform conductor factor H, with no change to any other invariant.

## Proof
Take base multiplier a0=d (also valid when n=1 since a0=0 mod m and the formulas remain valid using the representative d). Let q0=1-d^(2k), h0=gcd(n,d q0)>0. The exact all-intercept condition for any fixed a is (G_(d,k)F - a^(2k)S/d * 1)/n ∈Z^d. Subtract this vector for a0: the extra requirements are precisely
    dn | (a^(2k)-d^(2k)) S   for every a=d u, gcd(u,n)=1.
The base all-intercept lattice is parametrized by
    F=n L_d^k z + n sum(z)/(d q0)*1,
    d q0 | n sum(z).
Its sums S are exactly (dn/h0) times arbitrary signed integers t, because S=n sum(z)/q0. Hence every additional multiplier just requires h0|(a^(2k)-d^(2k))t. The intersection is obtained by requiring t divisible by h0/H, where
    H=gcd(h0, {d^(2k)(u^(2k)-1): u units mod n}).
Thus the common domain is sum(z) divisible by d|q0|/H.

For local p|n, write e=v_p(n), delta=v_p(d). The gcd of u^(2k)-1 over units mod n is gcd(n,N_k): CRT supplies all p-unit residues and the elementary unit-group/LTE argument yields the stated N_k. If delta>0, q0 is a unit at p, so v_p(h0)=min(e,delta); all additional differences are divisible by p^(2k delta). Hence H has that same valuation. If delta=0, d is a p-unit and q0=1-d^(2k) vanishes to at least min(e,v_p(N_k)); hence the extra gcd leaves exactly min(e,v_p(N_k)). This proves the factorization.

Finally the domain basis is the augmentation differences e_i-e_0 and the marked column (d q0/H)e_0. Its image, after extracting n/H and a cyclic shift, has presentation
    Z( S_d + (-1)^k d q0 u^(2k)) + H u^(2k+1) R, R=Z[u]/(u S_d).
This is precisely Lagrange's separated-column argument with h0 replaced by H (H divides d q0). Subtract (-1)^k q0 times the leading row from the bottom row of the small presentation to remove the boundary corner, since its constant coefficient is d. The resulting mixed Smith factors are therefore n/H followed by n times the uncorrected bank, as claimed. Its determinant product is n^d d^(2k+1)/H.

This resolves the intersection over every multiplier with ONE fixed gcd conductor. Intersecting different conductors involves different folding maps and is a separate problem. The formula is for unscaled G_k, not the 12-normalized Bernoulli powers.

Archive lenses: prime determinant order 58bd143224ce0b6775f90081dc01476b27f8619f, augmentation descent 26f68aa9494b8cda1fae3bcd6a758fbcdffe47af, separate clocks 3e81b8657650234674de4893aa3acfe6108a29ac.
