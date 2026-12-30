# First exact-debt return endpoint aliases begin at duration 12

2026-12-30. A boundary-capped counterpart to the [killed positive-debt rank ladder](https://github.com/eliottcassidy2000/each-problem/commit/06d279f2eeed7b7260d900003204f2b8a871b99d). The latter selects an extremal all-one word and a variable output debt; fixed first-return overshoot cannot use that witness. Here the question is injectivity of the word mark (not the matrix rank).

On a positive first-return word w of length m, require 7j-4K_j>0 at every 0<j<m and choose K=ceil(7m/4), i.e. the smallest nonpositive terminal debt at that length. Its affine map is v=(3^m u+C_w)/2^K, with C_0=0, C_(j+1)=3 C_j+2^K_j. The unique ternary endpoint residue is v=2^-K C_w mod 3^m. Fixing m and K fixes the debt and sevenfold phase as well. For m<=11 the endpoint residue separates all such first-return words. At m=12 it fails, in exactly two double classes (all remaining classes singleton).

Explicit pair:
  a=(1,1,1,1,1,1,1,1,3,1,5,4)
  b=(1,2,1,2,1,3,2,1,2,2,2,2).
Both have K=21, C_a=679409, C_b=2805173. C_b-C_a=4*3^12. They share endpoint residue 259363 mod 531441. This is a literal physical collision: u_a=1023487, u_b=1023483 both first return at v=259363. Both have strictly positive prefix debt (minimal 3 and 1 respectively) and terminal debt zero. More generally every positive odd v=259363+2*3^12*j with j>=0 produces both positive odd starting seeds, by solving each affine formula. The divisibility at each intermediate step follows from integrality of the inverse recurrence (or induction on the numerator congruence mod 3^m); final oddness makes the exponents exact.

The endpoints do not merely collide on a small quotient: they literally agree while the two seeds differ by 4. Appending or prepending arbitrary paths is not claimed to preserve first return. The collision shows a named endpoint observer plus total clock and phase is insufficient to reconstruct the first-return word, not that the corresponding rank is low.

Exact finite census (no floating point):
```python
from collections import Counter
for m in range(1,13):
    K=(7*m+3)//4
    N=3**m
    counts=Counter()
    def rec(j,k,c):
        if j==m-1:
            if K-k>=1: counts[(3*c+2**k)%N]+=1
            return
        for t in range(1,(7*(j+1)-1)//4-k+1):
            rec(j+1,k+t,3*c+2**k)
    rec(0,0,0)
    print(m,K,sum(counts.values()),len(counts),Counter(counts.values()))
    if m<12: assert max(counts.values())==1
    else: assert Counter(counts.values())=={1:12941,2:2}
a=[1,1,1,1,1,1,1,1,3,1,5,4]
b=[1,2,1,2,1,3,2,1,2,2,2,2]
for seed,w in [(1023487,a),(1023483,b)]:
    x=seed; D=0
    for i,k in enumerate(w):
        z=3*x+1; assert z%(2**k)==0
        x=z//2**k; assert x%2
        D+=7-4*k
        assert D>0 if i<len(w)-1 else D==0
    assert x==259363
```
Word counts by duration: 1,1,2,5,9,23,66,202,443,1276,3978,12945.

Connections: [first-hit five-slot law](https://github.com/eliottcassidy2000/each-problem/commit/eadb10af080e504df1caa45ad383bd473db837d0) restricts an upper first-hit, unlike this lower return. [Native run-credit receipts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md) keep source data; [mod-nine seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-collatz-mod-nine-seam-first-hit-affine-martingale-descent-density.md) tests a lower precision; [two-table joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) tracks different path joins. The next test is whether a bounded extra prefix register separates these aliases for all m; without a mark, both branches must carry their own price. No claim about global Collatz.
