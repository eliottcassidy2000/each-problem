# Signed wrapper reads: the integral trace lattice and its missing coefficient

Let K(x,z) count packs of disjoint directed odd cycles by number of cycles x and number of unused vertices z. The full color polynomial is K(2z,z). The repeated negative-wrapper register is G(z)=K(2z−4,z); its triangular read starts at the nodes 1,0,−1,… with nonzero pivots, as in the previously derived sole-exit wrapper formula. We refine the interpolation stage, rather than deriving a new wrapper.

For a difference D of two order-n pack polynomials with equal color polynomial, the empty pack cancels and D=x(x−2z)E over the integers. Put m=n−6. Give x weight 3 and z weight 1. Then E has weighted degree at most m and E(−x,−z)=(−1)^m E(x,z), since every cycle occupies an odd number of sites. We work with n≥6. The statements about the lattice are formal: they concern integer coefficient differences on allowable support, not which such differences are realized by tournament pairs.

## Exact trace lattice

Write P(z)=E(2z−4,z). Its lattice is exactly

    span_Z{z^j : 0≤j≤m, j≡m (mod 2)}
    + span_Z{4z^j : 0≤j≤m−3, j≢m (mod 2)}.

Indeed, use u=x−2z as the alternative variable: this integral change preserves the weight filtration and simultaneous sign parity. The monomial u^i z^j becomes (−4)^i z^j. Use i=0 for equal parity and i=1 for the opposite parity; larger i do not enlarge the lattice. In particular the z^(m−1) coefficient is absent. In the other opposite-parity slots the obstruction is divisibility by four, not just a vanishing test.

At m≥1 the trace lattice has rank m. For m distinct integer nodes t_0,…,t_(m−1), its evaluation matrix has determinant, with columns in ascending exponent order,

    4^floor((m−1)/2) · (sum_i t_i) · product_(i<j)(t_j−t_i).

To see this, write N(z)=product_i(z−t_i). In a Vandermonde determinant replace its last column z^(m−1) by z^m: reducing the latter by N produces (sum_i t_i) times the missing column, plus earlier columns. Then insert the factors 4 for the opposite parity lattice directions. If the node sum vanishes, N itself lies in the rational kernel and some integer multiple lies in the lattice; otherwise evaluation is injective. At m=0 a single node suffices.

On consecutive nodes 1,0,…,2−m, the node sum is m(3−m)/2. Thus m=n−6 reads suffice for n≥7 except n=9, where the first three nodes leave z(z²−1) invisible and a fourth suffices. The counts are sharp **for the formal trace lattice**, since at least its rank many reads are needed and three symmetric nodes fail at m=3. The completed [nine-site twins](https://github.com/eliottcassidy2000/each-problem/commit/ebe4956c48dd4523841520f7302e946169b75d00) realize this exception: D=−xz(x−2z)(z²−1), P=−z(z²−1), so the first three signed reads tie and the fourth separates. In the line evaluation ΔG(−2)=192. This is the line value, not a claim that the literal wrapper's fourth output gap is 192.

At odd primes with nonzero node sum, the Smith factors for this *trace evaluation* on consecutive nodes, up to units, have valuations from

    0!, 1!, …, (m−2)!, (m−1)! · m(3−m)/2.

For m=1 keep only the final factor. Over an odd-prime localization, the 4 factors can be divided out. Convert the first m−1 columns to the monic Newton basis with roots in the given order. Modulo N(z), the coefficient of the last needed Newton term in z^m is the node sum; subtract earlier terms. Forward difference row operations are unimodular and make the Newton evaluation diagonal with factors ±k!. In particular the vanishing test over Q and integral recoverability without loss are different, even before the wrapper's own pivots. The full determinant at 2 includes 2^2 per opposite-parity slot; individual 2-primary Smith factors are not stated here. For m=1,2,3,4,5,6 the first consecutive evaluation determinants including signs are 1,−1,0,−96,−23040,4976640. Checked the determinant by exact integer elimination for m≤14 and four starting nodes.

## Cheapest determinant among freely chosen integer nodes

For m≥1 the minimum absolute nonzero determinant is

    4^floor((m−1)/2) · product_{j=0}^{m−1} j! · m/gcd(m,2).

For consecutive nodes the Vandermonde factor is the product of factorials, and the smallest nonzero sum is m for odd m and m/2 for even m. For a nonconsecutive sorted bank there is an enlarged gap. The Vandermonde factor is at least that of the consecutive bank with just this one gap enlarged by one. Enlarging the gap after j nodes multiplies the factor by binom(m,j): telescope the changed pairwise differences. This is at least m, and the node sum of any nonsingular integer bank has magnitude at least one. These facts prove both optimality and the asserted costs. Thus an off-center consecutive bank already minimizes the index among freely chosen sets. The actual sequential wrapper does not grant this flexibility.

## Formal ambiguity after arbitrarily many reads

The complete common kernel after all signed reads and all color reads is exactly

    D = x(x−2z)((x−2z)^2−16) Q,

where Q is integral of weighted degree at most n−12 with simultaneous parity (−1)^n. The affine lines x−2z=±4 both divide D by parity; x=0 and x−2z=0 give the other two factors. They are distinct prime polynomials over Z. The top weighted term of the product is x^4, hence the precise budget. At order 12 the only possible difference is an integer multiple of that product: one count of four disjoint directed triangles would suffice to resolve it. This does not assert an actual order-12 collision.

More generally an extra affine specialization x−2z=c at a nonzero absolute offset |c|≠4 contributes a conjugate pair of factors ((x−2z)^2−c²), costing six in weight. Thus in the formal class the number of further distinct absolute offsets required is max(0,floor((n−12)/6)+1). An extra affine specialization is not assumed to be physically available from the same wrapper.

## Archive comparisons

- [Tight-point denominator localization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11350-L11363) keeps arithmetic at the actual nodes, analogous to the role of the node sum rather than node count.
- [Ordered-pair deletion deck sector](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45664-L45677) carries a side register before forgetting the cut. Here that register records four-divisibility and is invisible to rational rank.
- [Finite residue bases are atlases](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69513-L69526) is a reminder that a fixed finite set of offsets does not separate every order. Here the weighted kernel quantifies exactly when that formal failure starts.
