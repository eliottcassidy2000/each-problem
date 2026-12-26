# Seven-core selectors: the 53 bias in height-counted addresses

Start from the two H(M)=159 lower-center polynomials in the [finite census](https://github.com/eliottcassidy2000/each-problem/commit/4c850922ba6b5224a4376ae5f20621dcdc8ec5c0), on U even and V odd:
`H=1836UV+A U+B V+159(C(U)+C(V))+D`, with (A,B,D) equal to (957,714,814) or (963,720,820). Upper centers add 2. We count physical address pairs, with their multiplicity; the actual image is a separate finite census.

Modulo 53 the carry drops out. The two factorizations are respectively
```
H ≡ 9+34(U−32)(V−42),
H ≡ 9+34(U−10)(V−20).
```
Thus both signatures have the same exceptional center 9, even though their two lines are different. They each supply 105/2809 of leading address mass to that center and 52/2809 to every other class (the uniform residue input has 105 pairs with product zero and 52 for each nonzero product). The upper-center exceptional residue is 11. This is multiplicity bias, not a congruence obstruction or a density theorem for distinct H.

## The two Gamma constants, including the exceptional class

For the height H=QUV+A U+B V+h(C(U)+C(V))+D on arithmetic progressions U=u₀ mod M and V=v₀ mod N, use least positive representatives and fix even U, odd V. Here M,N are 2 or 106. Set
```
v_L=(Qv₀+A+h/2)/(QN), v_R=(Qv₀+A+h)/(QN),
u_L=(Qu₀+B)/(QM),     u_R=(Qu₀+B+h/2)/(QM).
```
The pair count is
```
X [ (log X−log(QMN)−1)/(QMN)
    + 2/(Mh) log(Γ(v_L)/Γ(v_R))
    + 2/(Nh) log(Γ(u_L)/Γ(u_R)) ] + O(X^(3/4) log X)
```
for fixed marker progressions. Proof: use C(n)=n(1−vdc₂(n))+O(log(2n)) from the digit recursion, as in the [C5 analysis](./five-carousel-all-modulus-address-equidistribution.md). Within the even shore, 1−vdc₂ occupies [1/2,1] uniformly across suffix bins; on the odd shore it occupies [0,1/2]. With V fixed and U in its progression, bracket U by X/(QV+A+h y) in each k-bit suffix bin, preserving parity and the independent mod-53 class by CRT. Choose 2^k comparable to sqrt(X/(QV)); the endpoint shift from BV+hC(V)+D costs O(1) in U and the recursion error O(log X). The bin errors and their integral bound total O(sqrt(X/(QV))+log X), uniformly until V≤sqrt(X/Q). Integrating gives 2X/(Mh) times log((QV+A+h)/(QV+A+h/2)). Sum over the V progression using the Gamma product and Stirling. Repeat on the other shore; subtract the overlap square up to Y=floor(sqrt(X/Q)), which contributes Y²/(MN)+O(Y). The actual cutoff removes only an O(1)-wide corner region in that square since QUV differs from X by order Y per lattice step at the corner and H−QUV=O(U+V+1). Summing the slice errors yields the displayed error. For the exceptional class add the two restricted-line counts and subtract their intersection.

At X=10⁸ the two exceptional counts are exactly 3714 and 5644, against the two-term predictions 3713.952 and 5642.478. Both have the same leading coefficient 105/(2809·7344) but different constant coefficients, approximately −.0000566189607692 and −.0000373337042123. Total raw counts are 133197 and 133110. Independently, the distinct lower images have sizes 132672 and 132525 and intersect in 1080, so the union is 264117 (about 1.585% of the 1-mod-6 targets at this cutoff). Within the exceptional class their distinct counts are 3695 and 5596. The near-disjoint finite images in the peer's census at 10⁷ persist here but furnish no limiting estimate.

## Contrast with the new H(M)=95 prime core

For the reported polynomial 1276UV+869U+270V+95(C(U)+C(V))+422+71r−18l, l=U mod 2, r=1−(V mod 2), the degenerate primes are 5 and 19, not 53. On each fixed parity card, completing the product gives exceptional centers
`2+r+2l mod 5` and `17+14r+l mod 19`.
Thus the four parity cards give four distinct exceptional classes at each prime. At the leading address scale the joint distribution modulo 95 is a four-card mixture: within each card the two prime product laws are independent by CRT, but summing cards uses the same parity card at both primes. No assumption about attaining all integer centers or uniqueness of addresses is used.

### Archive connections
- [Dilation slices versus orbit representatives](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3700-L3710): the physical parities and lines must be sliced before taking the height asymptotic, not after assigning equal weights to distinct centers.
- [Half-tiling parity split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32061-L32072): a retained parity card can change the residue offset while preserving the same leading hyperbola coefficient.
- [Heron products and octal odd squares](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54700-L54705): use the factored form to identify a genuine local bias; matching a numerical prime alone would not predict it.
