# Transfer 1043 — the variance cofactor has actual prime-power periodicity

Source: https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15 (Opus S106, the tentative Von Staudt analogy and corrected overlap model). Use the corrected all-order Walsh energy proved in https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38. Define the integer V_n=4^(n−1) Var(H_n)/n!, the factorial-stripped variance numerator. The Walsh formula immediately gives
```
V_n = sum_{r≥1, 2r<n} (n−2r)! sum_{c=1}^{min(r,n−2r)} 2^c binom(r−1,c−1) binom(n−2r,c).
```
Its first n=3,...,11 values are 2,8,38,208,1310,9432,76790,699104,7046558. This gives a genuine arithmetic replacement for the old speculative surprise-prime rule.

Let p be any prime, e≥1 and t=min{x:v_p(x!)≥e}. For n≥t+1, reduce the expression modulo p^e by retaining only x=n−2r with 1≤x<t and x≡n mod2. The inner sum has c≤x. Each term is polynomial in the binomial basis of r−1=(n−x)/2−1, of degree at most x−1. For integer A≥0 and 0≤j<t, binom(A+P,j)≡binom(A,j) mod p^e for P=p^(e+floor(log_p(t−1))), by Vandermonde: for each 1≤i≤j, v_p(binom(P,i))≥v_p(P)−v_p(i)≥e (when i>P the binomial is zero). Thus V_n modulo p^e is periodic for n≥t+1 with period dividing 2P. This is a bounded-factorial-tail argument, not a global von Staudt-Clausen description of all prime factors. In particular for e=1, t=p and the period divides 2p.

Exact residues n mod 2p for p|V_n in the settled periodic region:
```
p=3: 2
5: 7,9
7: 9,10,13
11: none
13: 3,7,12,14
17: 3
19: 14,29,32,35
23: 0,22,25
```
The p=11 statement is particularly clean: 11 never divides the factorial-stripped V_n for n≥12, though 11 does divide n!. This sharply distinguishes the cofactor from the ordinary variance numerator.

Reproduction:
```python
from math import factorial,comb
def V(n):
    return sum(factorial(n-2*r)*2**c*comb(r-1,c-1)*comb(n-2*r,c)
       for r in range(1,(n+1)//2) for c in range(1,min(r,n-2*r)+1))
for p in [3,5,7,11,13,17,19,23]:
    print(p,[n%(2*p) for n in range(2*p,4*p) if V(n)%p==0])
```
For a fixed p^e the exact density of its divisibility among all n is the number of zero residues in the finite period divided by the period. The period estimate may not be minimal. This uses the actual corrected variance, not the erroneous 47 and 911 factors from the archived script.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a6a0f034e51fd386ed4bda56b6ffa1951965c780 — death-star-2026-07-20-S59v: weight-sign reduced JC converged with mac-mini THM-1370 (credited, verified not re-filed); three-reduced-JC synthesis reflection (counterexample = unique minimal object escaping SIGN/PARITY/DEGREE reduced-JCs); MISTAKE-199 4th note; Kakeya-bank + PTE-13 flagged; HYP-8205
- https://github.com/eliottcassidy2000/math/commit/f71a582df6dd84303a7e764f97c33662663498a8 — codex-2026-06-01-S511: add LRC operation-weighted danger fibers
- https://github.com/eliottcassidy2000/math/commit/76337e08206d6308a881d6347afd2126239fa826 — opus-2026-06-03-S597: iterated logs = inverse hyperoperation tower; worry-set obstruction primes omega(2n-1)~loglog n; sieve-tower log* height (HYP-2145)
