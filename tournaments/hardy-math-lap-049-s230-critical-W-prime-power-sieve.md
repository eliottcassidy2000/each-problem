# S230 continuation: exact prime-power sieve of the critical W-family

Source [S230/primes/REPORT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/primes/REPORT.md) proves that the alternating-hub critical substitution prime W_(2k+1) has Hamilton value C(k)=(4^(k+1)+6k+5)/9, k≥1.

## Odd unramified primes
For every prime p≥5, let d=ord_p(4). For every a≥1 and every r mod d there is exactly one k mod d p^a with k≡r mod d and p^a|C(k). Indeed write k=r+d z. The numerator f(z)=4^(r+1)(4^d)^z+6(r+d z)+5. Mod p the exponential is constant and the coefficient of z is 6d, a unit. In each lift z→z+p^a u the exponential changes by a multiple of p^(a+1), while the linear term changes by 6d p^a u. This proves the unique lift by elementary induction, including Wieferich primes. Thus density of p^a divisibility is p^(-a), and exact valuation a has density (1-1/p)p^(-a), also for a=0.

## The ramified prime 3 has an exact factorization of valuations
Set t=2k+2; then 9 C(k)=(-2)^t+3t-1. Over Z_3 consider the convergent restricted power series
F(t) = [ (1-3)^t + 3t -1 ] / 9 = sum_{j≥2} (-3)^j binomial(t,j)/9.
Coefficients of the binomial polynomial have denominator dividing j!. For j≥4 the coefficients are divisible by 3 and their minimum valuation tends to infinity (j-2-v_3(j!)≥1). Hence reduction modulo 3 is exact polynomial
F(t) ≡ t(t-1)/2 - t(t-1)(t-2)/2 = -t(t-1)(t-3)/2.
The full restricted series vanishes exactly at the three displayed integers t=0,1,3 (by direct substitution). Dividing by each monic factor t-r preserves restricted integral series: if G(r)=0, write G(t)=sum c_j(t^j-r^j), then each quotient polynomial has integral coefficients tending uniformly to zero in the series. The other roots are retained because Z_3 is a domain and the distinct root differences are nonzero. Therefore
F(t)=t(t-1)(t-3) U(t), U in Z_3⟨t⟩ with U≡-1/2 mod3 (reduce the factorization over the polynomial ring F_3[t]). U(t) is always a unit. In particular no extra 3-adic roots occur, and the EXACT integer valuation is

v_3 C(k)=v_3(k+1)+v_3(2k+1)+v_3(2k-1).

For t≡1 mod3 this is a single simple branch. For t≡0 mod3 set t=3u; the valuation is 2+v_3(u)+v_3(u-1). There are 2 roots modulo 3 at depth1, 4 modulo9 at depth2, and exactly 7 roots modulo 3^a at every a≥3. The apparent multiple root is two genuine roots at mutual distance 1/3, each contributing a threefold lifted fiber, not an unchecked Hensel assumption.

## Exact joint divisibility densities
For any finite set of odd primes at prescribed positive exponents, all divisibility events above are jointly independent in the natural density of k. Process primes in ascending order. The period for each smaller prime l divides l^a ord_l(4), or 3^a at l=3; none is divisible by the new larger prime p. Given a permissible smaller-prime residue, refine its period with d=ord_p(4), still coprime to p. In each refined cell k mod lcm(previous period,d), the unique p^a lift selects precisely one k mod p^a. Thus conditional density p^(-a) is exact, independent of previous conditions. Inclusion-exclusion gives independence also for finite exact-valuation and nondivisibility events. The special 3-density factors are 2/3,4/9,7/3^a for each depth respectively.

In particular the fraction avoiding any fixed odd-prime sieve with 3 included is (1/3) prod_{5≤p≤Y}(1-1/p). Letting Y increase gives density zero of indices k with C(k) prime (apart from finitely many C(k) equal to a fixed sieve prime). This follows from the elementary divergence of the reciprocal prime sum. No claim that prime Hamilton values occur only finitely often, nor that these substitution primes are first creators.

## Checks
Tested 10000 indices k using modular powering to one 3-adic digit above the predicted valuation, with zero mismatches. For p=5,7,11,13,17,19,23,29,31 tested every index in d p^a periods a=1,2 (29,836 additional cases); each has exactly d roots. Proof establishes every higher rung and finite joint CRT event.

Connections: S220 prime ribbon lifts, now with a genuine ramified two-root collision; S223 signed dyadic square-sum Pell parameters, where distinct primitive graph paths have arithmetic constraints; S218 inverse-totient supplier residues, where local clocks reconstruct layered information. Cauchy S201 rank-two but entirely prime-free source warns that the sieve register is weaker than absolute attainment, and Fermat S5983 exact Fourier conductor similarly distinguishes ramified from ordinary primes.
