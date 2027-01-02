# Six-multiple apex residual: a perfect matching gate on residue types

The [S122 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48572-L48610) and [THM-571 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-571-lrc14-apex-majority-gamma-descent.md) close >=7 multiples of 14 conditionally on smaller LRC. The next case has six multiples of 14 and seven residuals. We isolate a new finite arithmetic subcase by the Hall/transport view.

## The gate

Suppose a row consists of six distinct multiples of 14 and seven speeds not divisible by 14. Assume a strict 1/14 safe phase for the six scaled speeds, and, if needed, a strict 1/14 safe phase for the scaled 7-divisible bank. Both are supplied by the smaller-runner input used in THM571 when the bank has fewer than 13 speeds.

If any residual is divisible by 7, the whole 7-divisible bank has at least seven speeds. Unless all speeds are divisible by 7, it has at most twelve, and the at most six ordinary residuals each forbid at most one of seven lifts. Thus descent settles this subcase. If all are divisible by 7, the statement here is not applicable (primitive rows exclude it).

Now no residual is divisible by 7. Label even lifts k=2i and odd lifts k=2j+7, with i,j in Z/7Z. On a generic strict scaled-core phase u, each residual r forbids exactly two shifts k on the 14-lift family t=(u+k)/14. For even r, these two differ by 7, and are paired with j=i. For odd r coprime to 14, its phases are all fourteen equally spaced points, and its forbidden open arc of length 2/14 contains exactly two consecutive phase points away from equalities. Their lift difference is plus or minus r^{-1} modulo 14, and they have opposite parity. Thus the paired labels satisfy

 j-i = +/- (2r)^{-1} mod 7.

A generic exact cover of all fourteen lifts by seven residuals must be a perfect matching between the even and odd labels: each removes two, so there can be no overlaps. Summing j-i over the whole matching gives zero mod 7. Define an unordered residue type d=min(w,7-w) with w=(2r)^{-1} mod 7 for odd r, and d=0 for even r. In terms of odd r modulo 14, types 1,2,3 correspond respectively to +/-3,+/-5,+/-1. Let n_0,n_1,n_2,n_3 be counts, summing to seven. 

**Necessary condition for covering:** some choice of signs on the nonzero types gives sum zero mod 7. If no such choice, the generic phase has a surviving strict shift, so the row is strictly loose. No estimate of actual pair-phase correlations is required.

## Sharp abstract finite classification

Across all 120 nonnegative type profiles summing to seven, 18 fail this signed zero-sum condition. There are exactly 102 profiles attained by a perfect matching of even vs odd shift labels, verified independently across all 7!=5040 permutations. They are precisely the 102 sign-solvable profiles. Therefore the signed sum is both necessary and sufficient for the **independent-pair** abstract matching bank at modulus seven: given such a matching, each residual's independent phase offset can place its bad pair at the assigned permissible edge. This follows since varying its phase translation moves the forbidden neighboring pair around all phase sites, including both orientations of the edge, and even r can select any column. It does not assert that the actual one-parameter u realizes the matching.

In particular 18 entire residue-count strata of the formerly undecided six-multiple branch are now eliminated, conditional only on the six-scaled-speed strict phase (and the independent 7-divisible descent input for the other subcase). This is a residue-profile result, not a count of physical runner rows. The 18 profiles are

```
(2,0,0,5),(2,0,5,0),(2,5,0,0),
(3,0,3,1),(3,1,0,3),(3,3,1,0),
(4,0,0,3),(4,0,1,2),(4,0,3,0),(4,1,2,0),(4,2,0,1),(4,3,0,0),
(5,0,1,1),(5,1,0,1),(5,1,1,0),
(6,0,0,1),(6,0,1,0),(6,1,0,0).
```

They include asymmetric three-type patterns and are not just an even/odd cardinality predicate. Exact finite replay:

```python
from itertools import permutations
P=set()
for perm in permutations(range(7)):
    c=[0]*4
    for i,j in enumerate(perm):
        d=(j-i)%7
        c[min(d,7-d)]+=1
    P.add(tuple(c))
Q=set()
for a in range(8):
 for b in range(8-a):
  for c in range(8-a-b):
   n=(a,b,c,7-a-b-c)
   sums={0}
   for k in (1,2,3):
    for j in range(n[k]):
     sums={(s+z)%7 for s in sums for z in (k,-k)}
   if 0 in sums: Q.add(n)
assert len(P)==102 and P==Q
```

The finite proof requires no theorem about general zero-sum matchings. The conclusion cannot be promoted from independent residual phase translations to the actual simultaneous marked affine phases. The 102 remaining abstract profiles require a physical compatibility certificate or another off-grid argument, not a residue-only obstruction. No unrestricted LRC14 proof.
