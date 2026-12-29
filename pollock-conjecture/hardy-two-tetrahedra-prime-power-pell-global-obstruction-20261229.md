# Two tetrahedra: exact prime classification and global prime-power Pell gate

Motivated by [Gauss's two-summand p-adic theorem](https://github.com/eliottcassidy2000/each-problem/commit/bd07dfa79fc10a3dd4559fa73818a1cddab73eb1). Even though two tetrahedral values suffice locally at every prime, positive integral sums have a stringent divisor obstruction.

Write T_a=a(a+1)(a+2)/6, a>=0. If N=T_a+T_b>0 put x=a+1,y=b+1,s=x+y,u=x−y. Then exactly
6N=s(x²−xy+y²−1), 3u²=4(6N/s+1)−s².
Thus s|6N, u² as displayed must be a nonnegative square with s≡u mod2 and |u|<=s−2. These conditions are sufficient by x=(s+u)/2,y=(s−u)/2. The cubic bounds are
s³>6N, s³/4−s<=6N.
The first follows from x,y>=1, the second from x³+y³>=s³/4. This is a finite exact divisor test, not a congruence-only sieve.

## Prime and prime-power theorem
The only prime sums of two nonnegative tetrahedral numbers are 2,5,11 (all use two positive summands). For p>=7, either s|6 or s>=p. The latter is impossible since p³/4−p>6p. For s<=6, enumerate x,y>=1, giving prime totals 2,5,11. For p=2,3,5 the possible tetrahedral values at most 5 are 0,1,4, giving 2,5 but not 3. This establishes every prime, not just a high cutoff.

For every p>=29 and e>=1, p^e is a sum of two tetrahedra iff e=3h and there exists positive integer v with
3v²−2p^(2h)=1.
The unordered representation is then unique, x=p^h+v,y=p^h−v. Indeed let q=p^h and e=3h+r, 0<=r<=2. Every possible divisor s has form d p^j, d|6.
* r=0, q>=5: bounds give (6)^(1/3)q<s<3q (at 3q the lower cubic bound exceeds 6q³). For p>=5 this forces j=h,d=2 (j<h gives s<=6q/p, j>h gives s>=pq), hence the displayed Pell equation. This part holds for ALL p>=5.
* r=1: j>=h+1 is impossible by the lower bound at s=pq. If p>=37, j<=h is impossible by the upper bound s³>6p q³. At p=29,31 the only possible s<=6q is 6q, giving 3v²=(p−9)q²+1 from u=2v. At p=29 this is impossible mod5, since 3v²=1 mod5; at p=31 it is impossible mod3. Hence no r=1.
* r=2: j<=h is excluded by s³>6p²q³ for p>=29; j>=h+1 impossible by s³/4−s>=p³q³/4−pq>6p²q³. No r=2.
For e=3h and the Pell solution, v<q, so both x,y are positive integers. There is no h=0 prime-power case because e>=1.

## The cube condition is a primitive odd-index clock
Every positive solution of 3v²−2q²=1 is given by
(v_1,q_1)=(1,1), (v_(n+2),q_(n+2))=(5v_n+4q_n,6v_n+5q_n), n positive odd.
Proof: the inverse (5v−4q,5q−6v) preserves the norm and is strictly positive with smaller q when q>=4: v²=(2q²+1)/3 gives the signs directly. q=2,3 are impossible and q=1 gives v=1. Thus descent is complete. Equivalently (sqrt(3)+sqrt(2))^n=sqrt(3)v_n+sqrt(2)q_n. First q_n=1,11,109,1079,10681,105731,...

If q_n is a prime power of p>=5, n>1 MUST be prime. For a proper odd divisor d>1 of n, write n=dm (m>1 odd). Expanding the displayed radical power shows q_d|q_n and
q_n/q_d = sum_{j odd} binom(m,j)(3v_d²)^((m−j)/2)(2q_d²)^((j−1)/2).
Thus q_d is a positive power of p and the first j=1 term has valuation exactly v_p(m), since 3v_d²≡1 modp. For every odd j>=3, v_p(binom(m,j))>=v_p(m)−v_p(j) and the extra q_d^(j−1) forces strictly larger valuation. Hence v_p(q_n/q_d)=v_p(m). But the quotient is strictly larger than m (positive first term alone), contradicting its being a pure p-power of exponent v_p(m). This eliminates all composite odd indices using only the elementary valuation identity. Conversely a prime index whose q_n is a p-power gives the explicit unique tetrahedral cube representation.

At a prime index n, any p>=5 dividing q_n has ord(5+2sqrt(6))=n in the split or quadratic finite-field chart: squaring the radical formula at q_n=0 gives (5+2sqrt(6))^n=1; the unit is not 1 modp for p>=5. Its order divides p−(6/p) by the norm-one torus. This is a literal primitive-prime clock, not an assumption of a new Fermat prime.

## Exact replay and scope
All 1,992 p^e tests p prime, 5<=p<=1000, 1<=e<=12, evaluated complete divisor/square criterion. Hits (p,e)=(5,1),(11,1),(11,2),(11,3),(11,4),(13,2),(23,2),(109,3). In particular 11³=T_1+T_19, 109³=T_19+T_197. All cube hits obey the exact Pell test. The finite scan is not an all-prime-power classification at the exceptional small bases, and the question which prime odd indices give a prime-power q_n remains open. The theorem does not resolve Pollock's conjectured five-summand bound; it proves a sharp global obstruction to replacing local coverage by a two-term positive construction.

Three archive lenses: [Jacobsthal path-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10). Compare the [fifth-level Pell bridge](https://github.com/eliottcassidy2000/each-problem/commit/3ff341fc499297e3afef3536468776497e94a55b), whose norm-four descent selects a different recurrence. Here a sum of two tetrahedra factors into a literal bounded divisor and a positive-definite quadratic norm, retaining height information absent in the local p-adic contraction.
