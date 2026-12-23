# Divisor dilation of the Farey good bank: exact lift tariff, multiplicity, and equality
Pass 94, record 3805, [Boxeph S24](https://github.com/eliottcassidy2000/math/blob/2583e999746d8f3f2280628f6e27d2009d8d8a6f/agents/broadcast/MSG-2308-from-boxeph-2026-07-16-boxeph-2026-07-16-s24-the-dec.md). The archive proves F_N=2G_N mod 1 for odd N. This extension asks what is actually lost when dilating by a divisor of N, and why the even case cannot simply be repaired by counting surviving centers. It uses the good-bank Farey formula, not the archived computer sweep.

## The exact theorem
Let N=dm, d,m≥2. Define G_N as the union of positive-width closed components of {t mod1: ||it||≥1/(N+1) for every 1≤i<N}; ignore isolated equality points throughout. For a unit r mod m take representatives 1≤r<m and set
L_r={r+km:0≤k<d, gcd(r+km,N)=1}, a_r=min L_r.
Every L_r has φ(N)/φ(m) elements (surjection of units). The image dG_N is the disjoint union over v mod m units, r=v⁻¹ mod m, of intervals
[v/m−1/(m(N+1)a_r), v/m+1/(m(N+1)a_(m−r))].
Consequently its mass divided by |G_N| is d Σ_r 1/a_r / H_N. The preimage multiplicity at a left-side distance x>0 from v/m is exactly # {i in L_r : x≤1/(m(N+1)i)}; right side uses L_(m−r). At the center the multiplicity is φ(N)/φ(m). No positional approximation or probability assumption.

The image is contained in the good bank for AP 1..m−1 at threshold d/(N+1), and equals it iff every prime p|d not dividing m satisfies p≥m. In particular rad(d)|m suffices but is NOT necessary: an added prime larger than the entire small residue bank cannot affect its shortest representative. If the condition fails, the first missing left or right width is detected at the least extra prime p<m by the residue r=p.

For d=2: if 4|N, the image mass exactly equals the archived flat mass, even though the archive shows the sets are unequal; if N≡2 mod4, the dilation is injective on this component bank, so image mass is twice the good mass, strictly exceeding the flat mass. The two even rails thus represent distinct losses, one geometric and one arithmetic.

## Proof
At Farey depth N−1, a cell with adjacent reduced endpoints a/i,b/j has i+j≥N. Its best simultaneous distance is 1/(i+j). At threshold 1/(N+1), only i+j=N gives positive width; i+j=N+1 may supply singleton peaks. For the positive-width components, the center is u/N=(a+b)/N, and ui−aN=1, so i=u⁻¹ mod N and j=N−i. The interval is centered with left clearance 1/[N(N+1)i] and right clearance 1/[N(N+1)j]. This follows by solving the two endpoint linear inequalities, or the archived Farey tent identity. The same formula at threshold d/(N+1) for AP depth m−1 uses only i+j=m because d/(N+1)>1/(m+1). Its left/right clearances are 1/[m(N+1)r] and 1/[m(N+1)(m−r)].

Dilate each positive-width interval by d. Their centers map to v/m; inverses of all original u above v are precisely L_r because reducing the inverse commutes with the unit projection. All lifted intervals share center; union takes the largest left/right widths separately. Distinct centers are at least 1/m apart while each radius≤1/[m(N+1)], so intervals from distinct centers never meet. A finite collection of nested half-intervals gives the multiplicity law. Summing and using |G_N|=2H_N/[N(N+1)] gives the ratio.

As a_r≥r, equality of the entire positive-width union with the target requires gcd(r,N)=1 for every unit r<m of m. This fails precisely when p|N,p∤m with p<m, witnessed at r=p. If no such prime exists, all r are units of N. The explicitly excluded singleton peaks at threshold 1/(N+1) could project to isolated points outside the union, so the set statements above use the *positive-width closed-component bank*, and mass ignores singletons; no claim about those degenerate cells. For d=2,m even all fiber counts equal 2 and a_r=r, giving dH_m/H_N as in [pass 93](https://github.com/eliottcassidy2000/each-problem/commit/fc2c174b0e5f9b0fd4a4b0f3e086c86a65eeb1cd). For m odd, φ(2m)=φ(m), so each fiber has one interval and there is no overlap. This proves the dichotomy.

## Checks and structural roots
699 divisor panels N≤200, 7,669 unit fibers explicitly inverted; 352 equality panels. All checks passed for the least-lift and extra-prime criteria. The rejected stronger condition “rad(d)|m is necessary” already fails m=2,d=3.
- [S314 primitive conditional beat](https://github.com/eliottcassidy2000/each-problem/commit/1450ef527bb2ef13c7f0191ff283d3514e0227e8): primitive vs imprimitive marked slope matters before averaging.
- [S315 Farey residue divisor law](https://github.com/eliottcassidy2000/each-problem/commit/2d6e13f5ae5dae2874e798b934bbcc9f4013eb25): the primitive inverse is a localized address, not a census.
- [S316 integral staircase clock](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed): quotient-clock multiplicities can retain or erase marked bits independently of the clock period.
- Peer S20au's two-state score-header decoder shows why keeping the nested fiber profile is stronger than counting the received centers. Peer S207's hidden dyadic read similarly distinguishes two projection regimes, without implying an equality of objects.

The full LRC(14) compact-core residual is untouched by this theorem.