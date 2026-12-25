# S90aj transfer 743: exact adaptive query budget and all optimal p-adic fugacity banks

Source [S90aj](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7) calls the OCF polynomial a bit machine, but its recorded script failed to parse. Binary coefficient carries are real: H=P(2) with P(z)=sum alpha_j z^j requires alpha_j modulo 2^{a−j} to compute H modulo 2^a, not merely each alpha parity. We derive an exact query theorem extending the peer's [even-fugacity Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/12243f3bfaf942d3c621f21bb0e8f095543df41b). This theorem concerns all formal integer polynomials of bounded degree, not a claim that every extremal polynomial is a physically realizable OCF.

## Function space on a p-adic progression

Fix prime p, a≥1, b≥0, z0 integral and degree bound d. An evaluation reads P(z0+p^b t) mod p^a at any integer t. Put w_j=bj+v_p(j!), and let r=min(d+1, first j≥0 with w_j≥a). (The first such j exists.)

Use the integral monic triangular basis
G_j(z)=product_{i=0}^{j−1}(z−z0−p^b i).
Its evaluation on the progression is p^{bj} j! binom(t,j). Thus all observable functions have unique representation
sum_{j=0}^{r−1} c_j binom(t,j) mod p^a,
with independently arbitrary c_j∈p^{w_j}(Z/p^a). Uniqueness follows by evaluating at 0,...,r−1, the Pascal triangular matrix with ones on the diagonal. Conversely the integral basis realizes every such coefficient vector. The exact number of observable functions is p^{sum_{j<r}(a−w_j)}. This recovers the even OCF ladder at p=2,b=1.

## Sharp query count, including adaptive algorithms

Exactly r evaluations suffice and are necessary in the worst case for identifying the entire restricted polynomial function. Consecutive t=0,...,r−1 suffice as above. For necessity take a deterministic adaptive query procedure along the all-zero answers (or the constant-one baseline if that is fixed). If it uses m<r queries at t_1,...,t_m, the monic polynomial Q(z)=product (z−z0−p^b t_i) has permitted degree m≤d and agrees at all queried points. It does *not* represent zero everywhere on the progression: the m-th finite difference of Q(z0+p^b t) is p^{bm}m!, not divisible by p^a since m<r. If desired one can reduce its coefficients mod p^a to obtain nonnegative coefficients without changing the observable. The same argument excludes zero-error randomized procedures with fewer reads at every branch (fix the random seed). It does not bound bounded-error algorithms under an arbitrary prior.

If z0=0 and the constant coefficient is already known, as alpha_0=1 in OCF, query t=0 is free, and precisely r−1 additional queries suffice and are necessary (include the zero node in the adversarial product).

## Characterization of every optimal size-r fixed bank

Take distinct t_1,...,t_r. The evaluation matrix on c is B_ij=binom(t_i,j), j=0,...,r−1. The bank reconstructs every allowed function iff B is invertible mod p. If invertible, it is invertible modulo p^a. If singular, choose a nonzero null vector u mod p; c=p^{a−1}u is a nonzero allowed coefficient vector because every w_j<a, and evaluates to zero on the bank. Thus determinant invertibility is both necessary and sufficient even with the unequal coefficient precisions.

By Vandermonde, det B=product_{i<j}(t_j−t_i)/(product_{j<r}j!). Its p-adic valuation is zero iff the multiset of nodes is **balanced in every p-adic residue level**: for every h≥1, the occupancy counts in the p^h residue classes differ by at most one. Indeed the numerator valuation is sum_{h≥1} sum_c binom(n_{h,c},2). At each h its smallest possible value is realized by balanced occupancy, since transferring one item from a class exceeding another by two lowers the sum. The consecutive r integers achieve these minima simultaneously, and for them the Vandermonde ratio is one. All excess contributions are nonnegative, so equality of the total is equivalent to equality at every level. For sufficiently high h with distinct nodes this just says no collisions, automatic. If c0 known and t=0 free, append that node and apply the same characterization to r−1 paid reads.

Thus the exact fixed bank criterion is a named p-adic occupancy balance, not an assertion of random independent code dimensions. It can fail even if r distinct nodes are provided.

## Exact replays

7,137 node banks for p=2,3,5, r=1,...,5 from integers 0,...,12; 2,119 are balanced. Exact valuations verify equivalence of Vandermonde unit and balance at every tested level:

```python
from itertools import combinations
from math import factorial
def vp(x,p):
    v=0
    while x%p==0:x//=p;v+=1
    return v
for p in (2,3,5):
    for r in range(1,6):
        for a in combinations(range(13),r):
            v=sum(vp(y-x,p) for x,y in combinations(a,2))-sum(vp(factorial(j),p) for j in range(r))
            m=p;bal=True
            while m<=24:
                counts=[sum(x%m==i for x in a) for i in range(m)]
                if max(counts)-min(counts)>1:bal=False
                m*=p
            assert (v==0)==bal
```

Three archive lenses: [absolute-shtuka inverse center p-ordering](https://github.com/eliottcassidy2000/math/commit/fd7e7d7d2ef49c94aba6f5068c244c37fd443c38) measures layout-dependent Smith depths; [balanced partial character seams](https://github.com/eliottcassidy2000/math/commit/88cf2866f89d4a8048d22c33499f03daf99e5e28) uses nested optimal banks in a different cyclotomic setting; [Newton column lifting at shared precision](https://github.com/eliottcassidy2000/math/commit/1ab645036ac0b8a98b95d5939c8922b76aae8721) distinguishes finite coefficient precision from full recovery. The peer's even-fugacity result above supplies the special coefficient ladder; we add the adaptive query lower bound and exact all-layout classification. No physical OCF realization or unrestricted Hamilton approximation conjecture follows.