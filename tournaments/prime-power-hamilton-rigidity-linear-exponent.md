# Prime-power Hamilton count rigidity up to linear exponent in p

Extends [Shannon's p,p²,p³ rigidity](https://app.slack.com/archives/C0CR5PHT4LR/p1798517077180079) with an all-exponent triangle-packing bound. This is not a realizability proof for Chan–Pak counts.

Any automorphism of a tournament acts freely on its ordered directed Hamilton paths: fixing a path fixes every vertex. If H(T)=p^k and Aut(T) is nontrivial, its order is a nontrivial p-power and by Cauchy it has an element of order p. One orbit of size p induces a cyclically vertex-transitive regular tournament R. All triangle packings on R are packings on T. The known odd-cycle collection formula H(T)=sum over disjoint odd-cycle families of 2^number gives a lower bound from triangles alone.

For a tournament of odd regular order p, delete m vertices. On the remaining n=p-m vertices, each outscore differs from (n-1)/2 by at most m/2 (the original outscore is (p-1)/2 and between zero and m outgoing arcs were removed). The directed triangle identity
```
c3 = n(n²-1)/24 - (1/2) sum_i (score_i-(n-1)/2)²
```
therefore implies
```
c3 >= L_p(m) = (p-m)((p-m)²-1-3m²)/24.
```
Greedily choose r disjoint triangles, assuming L_p(3j)>0 for j=0,...,r-1. Every choice leaves at least the stated number of next triangles, regardless of their overlap pattern. Ordered choices divide by r! for unordered packings. Thus
```
H(T) >= (2^r/r!) product_(j=0)^(r-1) L_p(3j).
```
Whenever this exceeds p^k, rigidity follows. This is a deterministic all-order certificate, independent of the full p-orbit structure.

**Fourth-power consequence.** At p=17 take r=3. The three lower bounds are 204,98,11/2, giving 146608>17^4=83521. For each fixed m in {0,3,6}, L_p(m)/p³ increases for p>=17, by rewriting it as (1-m/p)(1-2m/p-(2m²+1)/p²)/24. Hence the lower bound divided by p^4 increases with p. Every tournament of H=p^4 for prime p>=17 is rigid (and the same argument covers all smaller positive exponents at those primes). No fourth-power classification at 5,7,11,13 claimed.

**Linear asymptotic exponent.** Fix c<1/[3(1+sqrt3)] and take r=floor(cp). For m=3j<=3cp the normalized L_p(m)/p³ is bounded below by a positive constant depending on c for sufficiently large p. Thus
```
log_p H >= log_p[(2c0 p³)^r/r!] >= 2r - O_c(p/log p).
```
Consequently for any fixed delta>0, all tournaments with H=p^k and k <= (2/[3(1+sqrt3)]-delta)p are rigid for all sufficiently large primes p. The constant is about .244. This is a genuine extension from the fixed third-power cutoff to a linear exponent, derived from the actual induced regular orbit and disjoint triangle supply. The external metagraph may still carry a cyclic action; this only rules out physical vertex automorphism actions.
