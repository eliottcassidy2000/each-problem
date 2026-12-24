# Full anti-rotation has a two-species depth law and a different smallest-factor asymptotic

Weil transfer 278/5415, index 4923, main [S80 converse recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session80_tournament_symmetry_20261027/CONVERSE_RECOVERY.md). The archive proves the specified-full-even-cycle anti-index recurrence. We retain the root type and give the exact depth distribution and dominant nonprime structures, in contrast to the [ordinary full rotation depth law](https://github.com/eliottcassidy2000/each-problem/commit/8e1d7ba3e0fe062848abc42ce1b8a6eccdbd463b) of the previous transfer. All figures count labelled orientations reversed by one specified cycle, not unlabelled self-converse classes.

Let n=2m with m odd. The number of tournaments reversed by that cycle is 2^m. Let h_m count prime such tournaments, h_1=0; f_m=2^((m-1)/2), and g_m count prime ordinary rotational tournaments of odd m with g_1=0. By source S80, h*f=2^m-2f_m. Put a_m=h_m+2 delta_m (root atom of order 2 or genuine prime root), and use Dirichlet convolution on positive odd integers.

**1. Exact depth distribution.**
The anti-cycle preserves the canonical strong-module partition and acts transitively on its blocks. As with ordinary rotation, blocks are cosets of a unique subgroup of Z/(2m). The quotient permutation is the specified full cycle on the block labels and reverses arcs; admissible nontrivial orders are exactly k=2d with d odd and d|m. If the quotient is transitive its order must be two, since only reversal preserves the linear order up to converse and is transitive only on two slots. Otherwise it is prime. A selected block of size m/d has an ordinary rotational tournament: moving by 2d positions returns to the block after an even number of arc reversals, and acts there by a full cycle. All the other blocks are its translates, alternating the child with its converse. Conversely, any such prime anti quotient and ordinary rotational child gives this canonical partition, by prime inflation. The order-two quotient is two ordered SCCs; the odd rotational child is strong (singleton allowed), so this is likewise canonical. The order-two anti quotient has two possible named orientations. Thus the first layer is counted by a_d, and the remaining layers by the ordinary depth law:
```
number of depth k = (a * g^{*(k-1)})(m),  k>=1.
sum_k a*g^{*(k-1)} = a*f = 2^m.
```
The greatest depth is 1+Omega(m), attained with first layer order 2 and subsequent prime integer factors of m. Its exact count is 2 * Omega(m)!/prod_p e_p! * prod_p 2^(e_p(p-1)/2). This is a named fixed-cycle result, not a division by n or an automorphism group.

**2. All nonprime anti-rotational boards: a different dominant structure.**
For m>=3 odd,
```
nonprime = 2^m - h_m = 2 f_m + sum_(d|m, 1<d<m) h_d f_(m/d).
```
The order-two root term is exactly the number of nonstrong boards: two SCCs which are mutual converses. For every odd composite m and every proper divisor 1<d<m, 3<=d<=m/3, so
```
h_d f_(m/d) <= 2^(d+(m/d-1)/2) <= 2^(m/3+1).
```
The second inequality uses the convex endpoint maximum of d+m/(2d)-1/2 on [3,m/3], valid at m>=9. Hence
```
2^m-h_m = 2^((m+1)/2) [1+O(tau(m) 2^(1/2-m/6))].
```
For prime m the equation is exact without the proper-divisor sum. Therefore conditional on being nonprime, almost every anti-rotational orientation is actually nonstrong, comprising two converse SCCs. Their modular children are almost always prime by the ordinary rotation theorem. In stark contrast, a rotationally transitive ordinary tournament is always strong, and its nonprime mass depends exponentially on its smallest arithmetic factor.

**3. Condition further on being strong but nonprime.** If m is prime there are no such boards. If m=p² there is exactly the root quotient size 2p with p-sized ordinary child, and count h_p f_p. If m=pq with distinct primes p<q the exact alternative counts are h_p f_q and h_q f_p. Their ratio is asymptotic to 2^(-(q-p)/2) when both primes tend to infinity; thus near-twin cases do NOT force only the larger root size even at large scale.

For Omega(m)>=3, put p least prime, q=m/p. Then
```
strong nonprime = (1+o(1)) h_q f_p
                = (1+o(1)) 2^q f_p
```
uniformly along these m, and conditional on strong nonprime the canonical root has order 2q and an ordinary prime child of order p with probability tending to one. Proof: all other proper root sizes d lie in [p,m/(p+2)] (if the interval is empty there are no competitors). Compare the convex exponent d+m/(2d)-1/2 at the actual endpoint q and the two bounds p,m/(p+2). The gaps are (q-p)/2 and 2m/[p(p+2)]-1 respectively. Since p<=m^(1/3), both are Omega(m^(1/3)), uniformly. There are at most tau(m) competitor terms and h_d<=2^d; their contribution relative to 2^q f_p vanishes exponentially. The preceding overall nonprime bound gives h_q/2^q→1, proving the result. All rotational tournaments at integer prime p are modular-prime.

**Checks.** Exact divisor convolution and the whole depth distribution for all odd m=1..301 (151 inputs); all totals equal 2^m. Independently generate every unordered-pair orbit for the full anti-cycle, propagate alternating orientation (including endpoint swap at antipodal return), then enumerate all 682 compatible labelled tournaments for m=1,3,5,7,9. Directly check coset block uniformity for each divisor and recurse on the coarsest admissible partition. All depth distributions agree:
```
order 2: 2
6: 4,4
10: 24,8
14:112,16
18:472,32,8
30:32448,288,32 (convolution)
50:33546144,8256,32 (convolution).
```
Arithmetic asymptotics use only exact divisor recurrence and elementary exponent comparison.

Archive lenses: [ordinary root-switch carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/ROOT_SWITCH.md), [coherent child stabilizer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session80_tournament_symmetry_20261027/GROUP_LAW.md), [aggregate-vs-individual symmetry information](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session80_tournament_symmetry_20261027/SYMMETRY_INFORMATION.md). Peer's [Paley packing orbit stabilizer histogram](https://github.com/eliottcassidy2000/each-problem/commit/bab1b188c46ac959b21238a34d4eb1b2ae05029a) similarly keeps the actual fixed action rather than dividing by the order of the group. This anti-rotational layer law addresses exactly one prescribed permutation; it says nothing about unrestricted self-converse prime asymptotics or the Fermat prime cutoff.
