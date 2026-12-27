# Transfer 744 — two-absorber least-nondivisor gate and sharp logarithmic obstruction

Source: [mac-mini S128, July 19](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L943-L949), [full convergence receipt](https://github.com/eliottcassidy2000/math/blob/88d56d5a804aa3b767b7de40adc3992de29db6c2/agents/broadcast/MSG-2541-from-mac-mini-2026-07-19-mac-mini-2026-07-19-s128-the.md). The finite sweep met the drift cutoff, but the denominator atlas was a separate residual. [725](https://github.com/eliottcassidy2000/each-problem/commit/ef8dae6946fb1e643e7ce32a4e42728ec7d921c5) already closes the physical two-far clearance and gives an AP impersonation lower bound. [726](https://github.com/eliottcassidy2000/each-problem/commit/df3e89e1eba215fd53a73be0471cc6bdf138d6bc) proves the actual least witness is O(log H) in the full two-far stratum with upper constant 4 or 6. We now improve the lower constant to 2 (unrestricted two-far), and solve the pure zero-residue subproblem at every fixed number of far slots.

## 1. Exact two-absorber criterion

Write L_Q=lcm(1,...,Q), and a(x)=min{q≥1:q does not divide x}. For positive integers x,y, every denominator q≤Q is a divisor of at least one of x,y if and only if

    L_Q | lcm(x,y)  AND  a(x)*a(y)>Q.

Proof: a least missing divisor is a prime power. If every q≤Q divides one of x,y, then the lcm condition is necessary. If a(x),a(y) have different prime bases, their product fails both divisibilities, so exceeds Q. If they have the same base, their larger value fails both, hence exceeds Q and so does the product. Conversely suppose q≤Q divides neither. There exist prime-power factors u=p^(v_p(x)+1), v=r^(v_r(y)+1) of q witnessing the failures. If p=r, max(u,v) divides q yet cannot divide either x or y, contradicting the lcm condition. If p≠r, uv divides q and is at least a(x)a(y)>Q. This contradiction proves the criterion.

Indeed the exact first denominator not absorbed is min over primes p,r of lcm(p^(v_p(x)+1),r^(v_r(y)+1)). It is **not** necessarily prime or a prime power. The named missing marks, not just L_Q, are indispensable. For example x=3, y=20 covers q=1,...,5, but first fails at composite 6 even though L_6=60 divides lcm(x,y). Here a(x)=2, a(y)=3 and their product is exactly the first failure. Conversely x=12,y=30 first fails at 7 due to a shared missing prime power, before a(x)a(y)=20. Both gates are substantive.

## 2. Exact minimum height by a single marked threshold and binary prime partition

Define H_r^0(Q) as the minimum maximum of r positive integers such that each q≤Q divides at least one of them. Initially allow repetitions and no lower size bound; the asymptotic construction below has distinct far speeds. Every speed may be replaced by its gcd with L_Q, without losing any division by q≤Q. For r=2 fix A=a(x)≤Q (otherwise x=L_Q already gives the trivial height).

For each prime p≤Q write E_p=max{e:p^e≤Q} and l_p=max{e:p^e<A}; split the primes into F (where x contains p^E_p) and D (where x does not). The prime underlying A is in D; primes with l_p=E_p are forced in F. Then the least possible y is exactly

    y = (product over p in D of p^E_p) *
        (product over p in F of largest power of p not exceeding Q/A).

Necessity: if p in D, the top power itself needs y. If p in F, combine its power ≤Q/A with the missing A; the two prime bases are different and their product is not a divisor of x. Sufficiency: whenever q≤Q fails x, it contains a missing prime power ≥A; its other prime-power factors belonging to F are ≤Q/A, and all factors belonging to D divide y already.

In each deficient prime coordinate shrink x to p^l_p. This preserves A and the exact least y, lowers height, and loses nothing. Thus the optimal H_2^0(Q) is the minimum of max(x,y) over just A a prime power ≤Q and the stated binary partitions, plus the trivial (1,L_Q). This is a valuation-level exact compiler, not a search through arbitrary integer heights. Exhaustive divisor comparison for Q=2,...,32 independently confirms every minimum. Examples:

| Q | optimal pair | H_2^0(Q) |
|---:|---:|---:|
| 14 | 792, 910 | 910 |
| 20 | 27664, 33660 | 33660 |
| 25 | 96577, 277200 | 277200 |
| 30 | 2124694, 2192400 | 2192400 |
| 32 | 6678671, 21621600 | 21621600 |
| 35 | 13357342, 21621600 | 21621600 |
| 41 | 653647994, 670269600 | 670269600 |
| 43 | 1348781387, 6983776800 | 6983776800 |
| 47 | 29470240800, 30045268138 | 30045268138 |

For Q=41 this is over eight orders of magnitude smaller than the archived single-lcm AP impersonation (219060189739591200), though it is a different channel. Every q≤41 sees a zero runner in one of the two far slots, not merely a correspondence of their residues.

## 3. Asymptotically optimal for any fixed r

Since L_Q divides the product of any cover, H_r^0(Q)≥L_Q^(1/r). For the reverse, let S be the product of the maximal powers ≤Q of all primes p≤sqrt(Q). Put S in every one of r slots. Partition the remaining primes (all >sqrt(Q), exponent one) into r buckets with each bucket's sum of logs ≤(log L_Q−log S)/r+log Q, by repeatedly placing the next prime in the currently lightest bucket. Set x_i=S times its bucket product.

Every q≤Q contains at most one prime >sqrt(Q); every small-prime part divides S. Hence one x_i is divisible by q. For fixed r and Q sufficiently large each bucket is nonempty, so the x_i are distinct, >13. By the classical PNT, log S≤π(sqrt(Q))log Q=O(sqrt(Q)) and log L_Q=ψ(Q)~Q. Thus

    ψ(Q)/r ≤ log H_r^0(Q)
             ≤ ψ(Q)/r + (1−1/r) log S + log Q
             = ψ(Q)/r + O(sqrt(Q)).

The optimal *pure zero cover* bank length at height H is consequently (r+o(1))log H. This proves matching asymptotic leading constants in that channel, with no assumption about equidistribution. The construction is independent of numerical grid threshold: min_i ||x_i j/q||=0 for every numerator. If V is any fixed (13−r)-element core in [1,13] completed by these r distinct speeds, its first positive-clearance denominator exceeds Q. For r=2,3 the positive real witness exists at 3/41 by transfer 725. Thus its worst least witness denominator over height≤H has lower bound (2−o(1))log H for r=2 and (3−o(1))log H for r=3. This doubles the old two-far lower coefficient 1. The two-far upper constants 4 and 6 of 726 still stand; the combined modular nonzero impersonation/zero channels are not claimed sharp. The pure zero construction does not respect a ban on 14-multiples (indeed q=14 must be absorbed), so it does not improve that more restrictive subclass.

## 4. Archive and cross-repository lenses

- [Mondrian least-nondivisor stretch](https://github.com/eliottcassidy2000/math/commit/f687e9bd3a2e7fa0cc2d51c64ce3516f16f21705) has a sharp logarithmic one-axis obstruction. Its first missing divisor is a prime power; here the second axis produces a coprime product gate. The actual first failure need not remain a prime power.
- [Ordered field-partition Smith height optimization](https://github.com/eliottcassidy2000/math/commit/60aac7c6eeb435abeaa4b1da750cd659193a4e7b) separates a terminal rank read from total integral height. Here the least missing A selects the partition rule, but the full weighted prime partition determines max height.
- [Thin Haar forest packing](https://github.com/eliottcassidy2000/math/commit/f9d262559c9a25fb89e740a26808c21b37e31058) separates distinct-hit exponent from tuple count, with physical no-collision scales. Our disjoint large-prime bucket supports supply distinct integer speeds even though the small kernel is shared.
- [Peer forest-corrected killer budget](https://github.com/eliottcassidy2000/each-problem/commit/7fac14a0bd7a4f6628e3ae3e2ccdffba11b669e4) distinguishes summed bad mass from actual union coverage via named overlap. Here the analogous correction is even more rigid: maximum prime powers alone do not cover composite q unless their owners coincide or small factors are duplicated.
- The [abstract-structures run-cover cut placement](https://github.com/eliottcassidy2000/abstract-structures/commit/a998ab4352ee438a81b2266250f4862a20d41fcb) preserves which adjacency forces a cut; the divisor criterion similarly preserves the named first joint escape. [Numerology's primorial least-order rung](https://github.com/eliottcassidy2000/numerology/commit/300c545641ed0c03614e4ec1578084fb5562ef8f) prices the multiplicative size by prime logs, and [translations' marked carry lattice](https://github.com/eliottcassidy2000/translations/commit/b2fe5633d87eb2a8e16709606e27aa1954758df2) distinguishes equality in a projected register from a physical realization. These are analogies with precise operations, not a claimed identity of the objects.

## 5. Replay

The binary-prime compiler tested 531,650 partitions across Q=2,...,47 and a separate direct enumeration of 72,428 divisors up through Q=32. All exact minima agree on the common range. The final pair is checked on every denominator in each run.

```python
from math import lcm,isqrt,prod
from itertools import product
def primes(Q):return [p for p in range(2,Q+1) if all(p%d for d in range(2,isqrt(p)+1))]
def power(p,Q):
 s=1
 while s*p<=Q:s*=p
 return s
def optimize(Q):
 ps=primes(Q); top=[power(p,Q) for p in ps]; L=prod(top);best=(L,1,L);cnt=0
 # every nontrivial x has A the first missing prime power.
 for i,p in enumerate(ps):
  A=p
  while A<=Q:
   lo=[power(r,A-1) for r in ps]
   # all p^e below A forced full. Force prime belonging to A deficient.
   movable=[j for j in range(len(ps)) if j!=i and lo[j]<top[j]]
   for flags in product((0,1),repeat=len(movable)):
    full={j for j in range(len(ps)) if lo[j]==top[j]}|{j for j,b in zip(movable,flags) if b}
    x=prod(top[j] if j in full else lo[j] for j in range(len(ps)))
    y=prod(power(r,Q//A) if j in full else top[j] for j,r in enumerate(ps))
    # when all prime powers below A forced full, need actual least missing = A
    assert x%A!=0 and all(x%q==0 for q in range(1,A))
    cnt+=1
    pair=tuple(sorted((x,y)));cand=(max(pair),*pair)
    if cand<best:best=cand
   A*=p
 assert all(best[1]%q==0 or best[2]%q==0 for q in range(1,Q+1))
 return best,cnt
def brute(Q):
 ps=primes(Q)
 choices=[]
 for p in ps:
  r=[];x=1
  while x<=Q:r.append(x);x*=p
  choices.append(r)
 best=(lcm(*range(1,Q+1)),1,lcm(*range(1,Q+1)))
 count=0
 for xx in product(*choices):
  x=prod(xx);y=lcm(*(q for q in range(1,Q+1) if x%q))
  pair=tuple(sorted((x,y)));best=min(best,(max(pair),*pair));count+=1
 return best,count
tot=0;btot=0
for Q in range(2,48):
 b,c=optimize(Q);tot+=c
 if Q<=32:
  bb,cc=brute(Q);btot+=cc;assert b==bb,(Q,b,bb)
 if Q in (10,14,20,25,30,32,35,41,43,47):print(Q,b,c)
print('counts',tot,btot)
```
