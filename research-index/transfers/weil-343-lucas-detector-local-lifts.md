# Transfer 343 — exact local lift tariff for the Lucas-block detector

Source: [Kind-pasteur Oct18 S2](https://github.com/eliottcassidy2000/math/commit/1793ad1974adf754c0300c3df95755dc9260d495), index 4988, HYP-9330.

Use source notation F=F_p, V=V_p and first coefficient u1. Assume p∤u1. The block test B1' for unit integer m modulo p² is equivalent to V(1/m)=u1 q_p(m) F(1/m) mod p. On residue r∈Fp×, writing m=r+pt gives

    q_p(r+pt) ≡ q_p(r) − t/r (mod p).

This follows by binomial expansion modulo p². Therefore if F(1/r)≠0 exactly one of p lifts passes B1', explicitly t=r(q_p(r)−V(1/r)/(u1 F(1/r))). When F=0 there are either all p lifts (V=0) or none (V≠0). Put s=#unit roots of F, g=#common unit roots of F and V. The exact number of passing unit residues mod p² is

    p−1−s + p g,

so passing proportion among units is (p−1−s+pg)/(p(p−1)). The supersingular weight dichotomy from the source, wherever it holds, becomes g=s in weight2 and g=0 in weight1; here no proof of either polynomial conjecture is assumed. The ordinary-only detector that ignores the singular cases has p−1−s passing ordinary lifts, or p−1−s+ps if treating every singular class as an automatic pass.

For two families with nonzero u1 at a shared ordinary r, their passing p-lifts coincide iff the two normalized slopes V/(u1 F) are equal. Thus a common CRT filter must retain those slopes, not merely ordinary/singular labels. For a finite set of distinct primes, the exact joint local density is the product of the per-prime fractions by CRT. This does not prove any global CM-only conclusion or the independence of successive primes at bounded integer height.

Independent brute check on u_k=binom(2k,k)^3, F=Σ_{k<p}u_k x^k, V=Σ_{k<p}(u_{p+k}−u1 u_k)/p x^k: nine primes 5..31, every unit m modulo p², integer arithmetic. (p,s,g,passing)=(5,1,1,8),(7,2,2,18),(11,3,3,40),(13,1,1,24),(17,2,2,48),(19,3,3,72),(23,6,6,154),(29,3,3,112),(31,6,6,210). Direct test x^p Σu_{p+k}x^k−u1 xΣu_k x^k mod p² with x=m^-1. 
