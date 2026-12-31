# S151 update: composite-level shifting beyond the July 2026 obstruction

Archive [Klein S151](https://github.com/eliottcassidy2000/math/commit/8aecf76330ced603d59efc8032d143c24b185276) correctly retires the accumulation/spectrum route as a proof of the whole conjecture and records the then-obstruction at total runner count 14. Current primary-source update: [Allikvere, Fourteen and fifteen lonely runners, arXiv:2609.02604v2](https://arxiv.org/html/2609.02604v2), Sep 24, claims computer-assisted proofs at both counts. Its flag-product reduction and finite certificates directly address the actual extremum. The source's Lemma 4.6 is the prime few-exception shift we can generalize with the earlier exact grid and valuation-age machinery. No independent rerun of the paper's full certificates is claimed here.

## General composite level

Given k positive speeds and target h=1/(k+1), a selected divisor d common to all but e of them, with 1<=e<k, gives a rigorous whole-class certificate if the smaller-runner premise LRC(k-e) is available. The core has strict margin >=1/(k-e+1)>h at some t0. All d translates t0+j/d retain it. For outsider i, reduced shift period q_i=d/gcd(d,v_i)>1, and at most ceil(2h q_i)/q_i of shifts are bad (strict distance<h). Hence the tuple has a witness if

   sum_{i outside core} ceil(2 q_i/(k+1))/q_i < 1.

This holds for composite d, dependent outsider prime valuations, repeated q_i, and all heights. The cited prime shift is the special case q_i=d. Equality is not enough for this method. The same invariant works for every divisor of d, not just d at the final lifting level.

## Sixteen-total-runner (15 moving) illustration: finite absolute gcd ceiling

Assume the lower-case margin for <=14 moving speeds. Suppose a primitive 15-speed tuple has M<1/16 and p^a divides at least eight speeds. At every 1<=j<=a, at most seven outsiders have positive ages e=j-v_p(v_i), and the covering count requires
   sum ceil(p^e/8)/p^e >= 1.
At j=1 there is at least one outsider by primitivity. Since 7(1/8+1/p)<=1 for p>=56 and the ceiling surplus is strict, p<56. Each step increments existing ages, inserts any number of age-one entrants subject to total <=7, and discards states failing the rational inequality. This is a finite tree: if a level is empty all subsequent levels are empty. Exhaustive exact integer recursion returns maximal depth
   p=2:7, 3:6, 5:3, 7:2;
   p=11,13,17,19,41:1;
   all other primes:0.
Therefore the gcd of ANY eight or more speeds of such a hypothetical primitive counterexample divides
   2^7 3^6 5^3 7^2 *11*13*17*19*41.
This is an independent arithmetical pruning rule under the lower-case premise, not a claim that the full case is open or newly proved.

At p=2 in particular, ceil(2^e/8)/2^e=2^-min(e,3). Thus for n1,n2,n3+ age counts, the exact capacity is the simple inequality 4 n1+2 n2+n3+>=8. If e<=7 at least one outsider must have age 1 or2 at every level, otherwise the left side is e<8. Exact maximal depth for allowed outsider count 1,2,3,4,5,6,7 is respectively 0,1,2,3,4,5,7. For e=7 the count model depth seven survives with valuations (0,0,1,2,3,4,5). This does not assert physical realizability of that obstruction.

Reproducible integer replay:
```python
def maxdepth(p, cap=7):
    states={()}; depth=0
    while states:
        new=set()
        for old in states:
            for k in range(1 if depth==0 else 0,cap-len(old)+1):
                ages=tuple(e+1 for e in old)+(1,)*k
                if not ages: continue
                D=p**max(ages)
                if sum(((p**e+7)//8)*(D//p**e) for e in ages)>=D:
                    new.add(ages)
        if not new: return depth
        depth+=1; states=new
```
Prime bound p<56 and first empty levels certify complete enumeration. Exact BigInt recursion reproduced all displayed bounds.

## General power-of-two level

At total runner count k+1=2^r, the capacity of age a at p=2 is 2^-min(a,r-1). With E<2^(r-1) outsiders, every surviving level must have at least one entrant within the previous r-2 stages. Initially at least two entrants are required (one age-one capacity is 1/2). There are thus at most E-1 entrant stages; successive entrant stages must differ by <=r-2, and the final surviving level is <=r-3 stages after the last entrant. For r>=3 this gives the general uniform ceiling a<=(E-1)(r-2), sharpened by the exact recurrence. This bound follows from the age process, not from the magnitudes of the speeds.

Archive lenses: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [physical seven-power tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The dyadic age tree is a finite terminating resource constraint of the same kind as the marked valuation tree in the 78557 bank. It is a real arithmetic consequence of the composite-level shift, rather than relying on the old prime-level polynomial hypothesis.
