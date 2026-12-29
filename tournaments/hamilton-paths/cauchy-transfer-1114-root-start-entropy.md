# A sharp entropy law for the starting vertex of a Hamilton path

Transfer 1114, kind-pasteur S20w (2026-03-22), [archive](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6). The archived order-five correlation of kings and Hamilton-start entropy is 0.9314. It does not imply independence of other variables or a growing-order equivalence. The archive's arborescence count also fixes one labeled root, not an unrooted isomorphism invariant.

## Result
Let T be a uniform labeled tournament of order n, H its Hamilton path count, H_v the count starting at vertex v. Let p_v=H_v/H and S=-sum p_v log p_v (natural logarithm). Then

    n(log n - S) -> 1/2 in probability.

At the same time all n vertices are kings with probability at least 1 - n(n-1)(3/4)^(n-2)/2. Thus king count collapses to a constant exponentially fast even though the rooted Hamilton-start distribution has a quantitative entropy deficit.

## Walsh calculation
Use independent signs a_ij=-a_ji in {−1,+1}, positive when i→j. Set s_v=sum_{w≠v}a_vw, P=H/EH, U_v=H_v/(EH/n). Their expectations are 1, and sum U_v=nP. We prove the quantitative estimate

    E[(U_v-P-s_v/(n-1))^2]=O(n^-2).       (1)

For a Walsh support of j arcs to contribute to H_v it must be an unoriented disjoint union of paths. If v is isolated from the support, all path lengths must be even by reversal; the coefficient is w_j=n/(n-j) times that in P (contract and fix the first block). If v is in a nontrivial component, it must be an endpoint of that component: that component's orientation is forced to start at v, but all other paths can reverse and so must have even length. If v is interior the coefficient is zero. In particular degree one of U_v is precisely s_v/(n-1).

For root-absent supports at j≥2 use the exact energy E_j and bound from [transfer 1113](https://github.com/eliottcassidy2000/each-problem/commit/92e454affb8dbb66ab9dbd4d7c29117e6e68b9c4): E_(2r)≤(4e²/n)^r. At j≤n/2, (w_j−1)^2≤4j²/n², and at higher j the crude factor n² is absorbed by the geometric decay. Total root-absent difference energy O(n^-3). The P-energy of supports touching v is at most (3j/(2n))E_j because every even path uses ≥2 edges and the uniform labeling of a support is symmetric. Starting at degree two its sum is O(n^-2).

For U_v touching v, let the root path have positive length a, and let the other k−1 path lengths be positive even integers totaling j−a. Denote the number of such ordered compositions by N(j,k) (at most 2^j). Then the energy, summing over exactly those supports, is

    2^(k-1) N(j,k) (n-j-1)!² / [(n-1)! (n-j-k)! (k-1)!].

Proof: choose and order the nontarget vertices in the rooted path and k−1 other paths, divide the count by 2^(k−1)(k−1)! for their reversals and block order. A valid support's coefficient magnitude is 2^(k−1)(n−j−1)!/(n−1)! since the root path cannot reverse. The displayed formula is the resulting squared coefficient times the support count. Here k≤floor((j+1)/2). Rewrite as 2^(k−1)N(j,k)(n−j−1)_(k−1)/[(k−1)! (n−1)_j]. Since (n−1)_j≥((n−1)/e)^j, the total over k for each j is bounded by K^j/(n−1)^(ceil((j+1)/2)) for an absolute K, absorbing the number of terms in K. This holds even for high degrees where only feasible factorials are used. The j=2,3 terms are O(n^-2); the geometric tail is smaller. By (x-y)^2≤2x²+2y² for touching coefficients this proves (1).

## Entropy passage
Put e_v=U_v-P-s_v/(n−1). Equation (1) implies E sum e_v²=O(n^-1), hence sum e_v²=o_P(1). For scores, E sum s_v²=n(n−1) and Var(sum s_v²)=4n binom(n−1,2) from the orthogonality of distinct wedge Walsh characters, so sum s_v²/(n−1)² -> 1 in probability. The maximum |s_v|/(n−1) tends to zero via a union bound and Hoeffding's inequality. As P->1 in L2 by the forest energy, the deviations δ_v=np_v−1=(s_v/(n−1)+e_v)/P satisfy

    sum δ_v=0, sum δ_v² ->1, max |δ_v| ->0

in probability. Expanding (1+δ)log(1+δ)=δ+δ²/2+O(|δ|³) uniformly when max|δ|≤1/2 proves the stated entropy limit, with no need to assume independent starting-vertex counts. For the king bound, v fails to reach w within two steps iff w→v and no other x satisfies v→x→w; the probability of this event is (1/2)(3/4)^(n-2). Sum over ordered pairs.

## Implications and limits
One named start is an order-n^{-1/2} score observer. The *joint* start register has a nonzero entropy law; an aggregate king count is constant with overwhelming probability. No deterministic entropy-maximizer, regular-fiber limit or Chan–Pak proof follows. The arc signs are independent only in the uniform random ensemble.

Three crosslinks: [rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98), [named deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5), and [archive source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md). Further relevant historical observations are [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) and [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), which distinguish retaining names from averaging and justify products only where the input independences actually hold.
