# Cassidy bit: exact finite-wheel period bound and first new prime defect

The [normalized A000568 third-bit identity](https://github.com/eliottcassidy2000/each-problem/commit/a1e2e413f74cb74340cceebb05d92c44c4d4c41f) uses the parity of distinct odd triples a<b<c summing to n and pairwise coprime. For a finite set S of odd primes, let W=∏S and retain only its local tests (for every prime in S no two parts may both be zero modulo it). Write c_S(n) for the parity of those triples.

**Period.** Index odd n=2m+3. Put a=2i+1, b=a+2(u+1), c=b+2(v+1) with i,u,v≥0. Then m=3+3i+2u+v. Reducing each variable modulo W preserves the wheel tests, and adding W to the three variables adds respectively 3W,2W,W to m. Over F₂,
```
Σ_{m≥0} c_S(2m+3) x^m = N_S(x)/[(1−x^W)(1−x^(2W))(1−x^(3W))]
N_S(x)=Σ x^(3+3i+2u+v) over eligible 0≤i,u,v<W.
```
The numerator has degree at most 6W−3. The denominator, with y=x^W, is (1+y)^4(1+y+y²), which divides 1+y^12. Upon multiplying by the quotient, the resulting numerator has degree below 12W. Thus the parity is purely 12W-periodic on the odd index, not just eventually periodic. The Jacobi correction (2/n) also has period dividing 12W in m. Small direct polynomial checks give least period 12W for W=1,3,5,7,11,15,21,35,105 for c_S (not claiming it for all W).

**Exact first unseen prime.** Let p be the least odd prime not in S. The full coprimality bit agrees with the finite wheel until n=4p+1, where it differs. Indeed, failing an omitted prime q needs two distinct odd multiples of q, of sum at least 4q; with the third part the total is at least 4q+1. At equality the only new forbidden triple is (1,p,3p). It passes all tests in S, so changes the parity by one. More generally for any two sets of odd primes, finite or infinite, their first parity disagreement is at n=4p+1 where p is their least differing prime, because this is the unique triple newly removed by the first differing prime. Consequently the parity operator is injective on prime sets. This explains the first departure from the Jacobi-only approximation after sieving 3 and 5 (p=7, n=29).

Neither a periodic approximation nor the exact first disagreement says the full parity tape is nonperiodic: the wheel periods grow much faster than their verified agreement lengths. In particular the Hardy bound and the literal angle's transcendence still do not follow.
