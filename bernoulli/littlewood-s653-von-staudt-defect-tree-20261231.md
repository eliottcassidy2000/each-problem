# Von Staudt denominator dynamics: exact first-defect depth (S653 transfer)

Source: [S653 Basel carrier and actual denominator code](https://github.com/eliottcassidy2000/math/blob/f93477091486c02ba244ce88eb2148f7fa92d459/04-computation/basel_pi_family_carrier_s653.py). Its example is 6 -> 42 -> 1806 -> 1806. The following all-seed result distinguishes primewise convergence from a still separate global termination question.

For positive even m set D(m)=product of all primes p with p-1 dividing m. By von Staudt–Clausen this is precisely the denominator of the Bernoulli number B_m. The map is even, squarefree-valued, and monotone for divisibility. If m=1 then D(1)=2, and any odd seed reaches an even number on the first step; below we take even initial seed.

## Defect tree

The prime-factor tree rooted at p has children all distinct primes q dividing p-1, iterated recursively. It terminates because q<p. Call a node bad when p-1 is not squarefree. Define d(p) as the least depth of a bad node (root depth zero), or infinity if no node is bad. Thus
d(p)=0 if p-1 has a square factor;
otherwise d(p)=1+min_{q|(p-1), q prime} d(q),
where min(empty)=infinity.

For every t>=1 and every positive even initial seed m, p|D^t(m) iff:

1. all nodes at depths 0 through t-2 have squarefree node-minus-one; and
2. m is divisible by the LCM of node-minus-one at depth t-1 (empty LCM=1).

Proof by induction: at t=1 condition 1 is vacuous and condition 2 is p-1|m. For t>=2 the intermediate D^{t-1}(m) is squarefree, so p-1 must be squarefree, and membership requires each prime child to divide D^{t-1}(m). Apply the previous step to each child. This gives precisely the two conditions above. A branch ending at 2 imposes no downstream conditions because 2 is always in D.

Consequently for finite d(p), the prime is universally absent at t>=d(p)+2, over all even seeds. This is sharp: for t=d(p)+1 the required finite LCM in condition 2 (doubled if odd) supplies a seed. For squarefree even seeds, p is universally absent at t>=d(p)+1; sharp at t=d(p), by taking the product of all terminal primes at depth d(p) and 2. This includes d=0 and t=0: choose p itself in the seed. Thus the initial nonsquarefree layer buys exactly one extra possible time step for that particular prime.

## The only defect-free prime bank

The set of defect-free primes is exactly K={2,3,7,43}. They are good by direct factorization (1,2,6,42). To exclude others, use induction over increasing primes: every prime divisor of p-1 for a defect-free p must be smaller and defect-free, hence in K. Squarefreeness gives p-1|1806. The sixteen divisor-plus-one candidates are 2,3,4,7,8,15,22,43,44,87,130,259,302,603,904,1807. Exactly 2,3,7,43 are prime; 259=7*37 and 1807=13*139, the remaining composites are immediate. Therefore D(1806)=1806 and there are no other defect-free primes.

For every even m, monotonicity from the chain D(2)=6, D(6)=42, D(42)=1806 implies 1806 divides D^t(m) for all t>=3. Every fixed outside prime disappears by its finite sharp depth deadline. In particular all even seeds converge to 1806 in the **primewise support topology** (for each finite set of primes membership eventually agrees), and no other fixed point or nontrivial finite periodic orbit exists. If an orbit never reaches 1806, it must tend to infinity as an ordinary integer: after t>=3 it has an outside prime, and for any fixed bound B all primes <=B eventually have the limiting membership. More quantitative: the shortest chain of length d(p) from p to a bad node ends at a prime >=5; each reverse link r above q satisfies r>=2q+1. Hence p>=6*2^d(p)-1, and any outside survivor at t>=1 has p>=6*2^(t-1)-1. A nonterminating even-seed orbit therefore satisfies D^t(m)>=1806[6*2^(t-1)-1] for t>=3.

This does NOT prove every orbit hits 1806. In fact a finite-window stabilization theorem cannot presently rule out ever-larger outside primes. The global problem is exactly to exclude sustained escape of the first bad descendant to infinity.

## Exact finite depth census through 2,000,000

|least bad depth d|first prime|count|
|--:|--:|--:|
|0|5|93155|
|1|11|45226|
|2|23|8937|
|3|47|1385|
|4|283|191|
|5|1319|27|
|6|55399|8|

The four infinite-depth primes above are the only excluded entries. All primes <=2,000,000 therefore have stable membership after 8 iterations of ANY even seed (7 for a squarefree even seed). Both bounds are sharp in that window: p=55,399 has d=6. At depth six its descendant bank is {2,5}, so the initial seed 4 still has p at t=7 and 10 has p at t=6. No high-degree Bernoulli-number computation or giant intermediate product is needed to test a fixed prime.

Exact replay via smallest prime factor table:
```python
from math import isqrt
from collections import Counter
N=2_000_000
spf=list(range(N+1))
for i in range(2,isqrt(N)+1):
    if spf[i]==i:
        for j in range(i*i,N+1,i):
            if spf[j]==j: spf[j]=i
depth={2:float('inf')}
first={}
hist=Counter()
for p in range(3,N+1,2):
    if spf[p]!=p: continue
    m=p-1; kids=[]; bad=False
    while m>1:
        q=spf[m]; e=0
        while m%q==0: m//=q; e+=1
        kids.append(q)
        bad |= e>1
    d=0 if bad else 1+min(depth[q] for q in kids)
    depth[p]=d
    if d!=float('inf'):
        hist[d]+=1; first.setdefault(d,p)
print(hist,first)
```

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). This is an exact finite-tree obstruction and denominator support result, not a new irrationality or Bernoulli numerator result. The distinction between finite observation and actual global termination is analogous to the [finite Collatz boundary-word banks](https://github.com/eliottcassidy2000/each-problem/commit/1559735ede05c6204a119671ed4c573d3e0637ff).