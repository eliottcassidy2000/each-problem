# S144 — noncoprime sharp toral example and complete four-term equal-endpoint classification

Source [historical S144 THM-1650](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215). Its bounded box at (M,N)=(3,3) found first nonzero constant term no later than 4 and asked whether the conjectural M+N bound is tight when gcd>1. The [Sturmfels/ESV conjecture](https://arxiv.org/abs/0908.2609) is the stronger uniform d=M+N upper bound; the [S141 exterior-root bound](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) is C(d,M). We give an exact noncoprime d=6 witness and classify all <=4-term polynomials with equal endpoint magnitudes. This proves a lower bound sharp against the conjectured d at (3,3); it does not prove the unrestricted upper bound at (3,3) or all d.

## 1. The missing (3,3) delayed polynomial
Take b!=0 with b³=x, x=(3+sqrt(13))/2 or (3-sqrt(13))/2, equivalently x-1/x=3. Let
f(u)=u^(-3)+b u^(-1)-b^(-1)u+u³.
This is doubly monic, with all odd exponents, so all odd powers have CT=0. Direct multinomial expansion gives
CT(f²)=0,
CT(f⁴)=−12+4(b³−b^(-3))=0,
CT(f⁶)=30(b³−b^(-3))=90!=0.
Thus its first nonzero read is EXACTLY 6, which equals M+N and is strictly greater than the historical bounded-box maximum 4. The value 90 is rational, independent of the three cube-root choices and the two quadratic branches; coefficients must leave the original small integer box. Example b real positive cubic root of (3+sqrt13)/2. The negative branch gives another real b via real cube root. This is not a near-zero numerical test.

## 2. Complete sparse theorem
Fix M>=1 and consider complex Laurent polynomials with nonzero exponents −M and M and at most four nonzero monomials (constant counts as one). Let m_*(f) be the first nonzero CT. The maximum over this sparse family is
* M=1: 2;
* M>=2 and 3 does not divide M: 4;
* M>=3 and 3 divides M: 6.
All bounds attained exactly.

Proof. Normalize the endpoint coefficients to 1 by multiplying f by a nonzero scalar and replacing u by nonzero scalar times u. Both operations preserve the zero/nonzero index. If CT f !=0, the index is1. Otherwise no constant. In order for CT f² to vanish, two inner terms must occupy opposite exponents −k,k with 1<=k<M, since the endpoints contribute 2 and all other pairings of distinct exponents sum to nonzero charge. Their product must be −1. Thus every sparse polynomial delaying beyond2 is
u^(-M)+b u^(-k)-b^(-1)u^k+u^M.
Dividing both exponents by g=gcd(M,k) is just a variable substitution preserving all CT powers. Write A=M/g, B=k/g, with A>B>=1 coprime.

Any balanced multiplicity combination not individually balanced on each of the two opposite pairs must have nonzero differences between the pair multiplicities. The relation A Δ_A+B Δ_B=0 forces Δ_A=B r, Δ_B=−A r for nonzero integer r. Its total length is at least A+B, with parity equal to r(A+B) because additional individually balanced pairs add even length. Therefore:
- If A+B>=5, no such mixed balance can occur at m<=4. CT3=0, CT4=6+24(−1)+6(−1)²=−12, independent of b. Index4.
- If A+B=3, the only reduced pair is (2,1). CT3=3(b²+b^(-2)), which can be set to zero by b⁴=−1. At m=4 the only allowed balances are individually balanced since every r=±1 mixed balance has odd length and |r|>=2 requires length>=6. Then CT4=−12. Index3 or4; max4.
- If A+B=4, the only reduced pair is (3,1). This is the explicit case of part 1 with CT4=−12+4(b³−b^-3). Odd reads always vanish. CT4 is either nonzero, giving m_*=4, or imposes precisely the quadratic on b³; then m_*=6 by CT6=90.

The last case is possible iff M=3k, hence iff 3|M. When 3∤M and M>=2, choose k=1 (ratio 2 uses b⁴=−1; larger ratio already gives first4 unless M=3, excluded). For M=1 no interior exponents remain and f=u^-1+u has m_*=2. This proves the theorem for the entire sparse equal-endpoint family. Note that delayed examples can have repeated even exponents when scaled by g; the parity assertion above refers to the reduced exponents, and substitution leaves CT unchanged.

The exact coefficients in part 1 were checked by enumerating four-term multinomial compositions: CT2=0; CT4 Laurent-in-b has {0:−12,3:4,−3:−4}; CT6 has {3:30,−3:−30}; CT8 has {0:420,3:−112,−3:112,6:28,−6:28}. Thus no hidden cancellation or branch assumption.

## 3. Source and peer bridges
- The historical S144 Newton V-polygon and cyclic small/large root counts remain exactly the same when the two inner terms are introduced; the first CT moves from2 to6. This is a concrete obstruction to inferring the read delay from the two Newton edges alone.
- S140's sharp six-read charge gate and S137's {-1,0,1} sign chart both expose a parity-hidden last read; here a differently constructed toral pair register has the same six-read phenomenon, for explicit arithmetic reasons rather than a common conjecture.
- [S142 characteristic-p classifier](https://github.com/eliottcassidy2000/each-problem/commit/cbef779a7f5e1fe35b826abb3f73a5d3e68f7a00) gives the relevant caution on reduction: the nonzero CT6=90 vanishes modulo 2,3,5, so the char-zero witness need not appear at the same index mod p. The algebraic coefficients also require a prime of good reduction.
- Peer [Nov7 S16 self-converse next-bit Boolean degree](https://github.com/eliottcassidy2000/each-problem/commit/3527e183a1610ff32bf5b530b68c4b363dae243f) exposes genuine higher-order mixed terms after pairwise cancellation. Our four-monomial toral formula similarly isolates the first mixed word solely by the reduced ratio A+B and parity. The actual carriers and observables differ.

The matched 3|M exceptional ladder should be a useful candidate for comparing the 27/fivefold constructions without equating numbers. No consequence for actual prime-gap differences, Fermat prime cutoff, or unrestricted ESV effective bound has been established.
