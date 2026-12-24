# Transfer 217/5047 — arbitrary-tail cusp docking and non-near-AP low-margin escapes

Source: [klein S303 assembly](https://github.com/eliottcassidy2000/math/commit/2ece662635450820e3134476f3e55c51b72ed2e4) and its [THM-748 shadow-gap tile](https://github.com/eliottcassidy2000/math/blob/2ece662635450820e3134476f3e55c51b72ed2e4/01-canon/theorems/THM-748-shadow-gap-middle-witness-tight-covering-clusters.md). That source acknowledges first-shadow escapees but conjecturally separates low-M versus loose (>0.22). The subsequent S99b suggests excluding near-AP cores leaves only M>=0.12 escapees. The previous transfer 216 proved a two-tail near-AP family with no first shadow, leaving this stricter empirical assertion untested. Here is a counterfamily with only EIGHT small speeds and exact M<1/9. All examples satisfy the runner bound, not counterexamples to LRC itself.

## 1. Cusp cap and exact docking (all tail counts)

Let q>=3, L>q a multiple of q, and let R be any finite set of distinct positive integers including 1. Consider
    V={1,...,q-1} union {h L:h in R}.
Put C=L/[q(L+1)]. Then M(V)<=C, with equality IF AND ONLY IF
    for every h in R, L <= (hL mod q(L+1)) <= q(L+1)-L.        (1)

Proof. The AP core envelope f is <=1/q by pigeonhole on q circle points. On any positive component it is concave and all its affine pieces have nonzero integral slopes. Every local maximum is a rational with reduced denominator <=2(q-1), found by equating opposite tent slopes or at a single tent peak. The only possible height in (1/(q+1),1/q] at such rational points is 1/q with reduced denominator q: a numerator >=2 requires a denominator >=2q. Consequently every t with core clearance exceeding 1/(q+1) has unique cusp a/q in its positive component and
    f(t)<=1/q-|t-a/q|.
Because q|L, with z=L|t-a/q| the L runner is at distance ||z||<=z. If M(V)>C>1/(q+1), the two bounds on core and L runner imply C<m<=min(1/q-z/L,z), impossible. Thus M<=C. Equality requires z=C by the same opposing lines. All other tails then have distance ||h C||, which is >=C exactly under (1). This proves necessity.

For sufficiency take t=(q-1)/q+C/L. The displacement is delta=1/[q(L+1)]<1/(q(q+1)). At that time speed 1 falls by delta from 1/q, speed q-1 rises initially from 1/q and remains at phase <=1/2 (for q=3, L>3; for q>=4 immediate). Other core speeds begin at >=2/q, and the distance can drop by at most their speed times delta, leaving at least 1/q-delta. Thus the small core has clearance precisely C. All tail marks are safe by (1), so the witnessed value is C. QED.

This is an exact upper-cap equality classifier, not an assertion that every finite set R docks at C. In particular for a fixed finite R with each h other than 1 satisfying h mod q in 2,...,q-1, docking holds once L is sufficiently large. The residue h=1 mod q usually fails near the limit unless h=1 itself; (1) settles every finite height without a limiting inference.

## 2. Fully covering, non-near-AP counterfamilies

For q=8,9,10,11,12 and any L multiple of 360360 (also multiple of every such q) choose
    R_q={1} union {q+2,q+3,...,14}.
There are exactly 13 speeds in V_q. Every candidate tail h=q+j has 2<=j<=14-q<=q-2. Its residue in (1) is
    jL-q
because hL-q(L+1)=jL-q. At L>q, jL-q>=L and jL-q<=q(L+1)-L, proving docking. Hence **M(V_q)=L/[q(L+1)]** at every such L.

The owners L and 14L are divisible by every k=2,...,14. At every reduced a/k with 2<=k<=13, their first safe-tooth displacements would require simultaneously delta>=1/(14L) and delta<=13/(196L), contradiction. Both departure signs obey this same condition. Every first shadow in the source's exact certificate is empty, still with a strictly valid witness at the actual later tooth. The set is primitive because it contains speed 1; number of speeds in [1,14] is exactly q-1.

At q=9 there are just EIGHT speeds in [1,14], violating even the stricter observed residual floor 0.12 for non-near-AP/no-first-shadow boards. The family is
    {1,...,8,L,11L,12L,13L,14L}, M=L/[9(L+1)]<1/9.
For L=360360, M=40040/360361 and t=320321/360361. At q=10 there are nine small speeds and M<1/10. At q=8 there are seven small speeds and M<1/8. These configurations have highly structured common-factor tails, so this does not refute a narrower dichotomy excluding that stratum or any other valid far-peel theorem. It does refute the stated universal margin inferred from those two census filters.

## 3. Exact tooth feasibility beyond cap equality

At any proposed height m>1/(q+1), let z=L|t-a/q|. Core and first tail require m<=z<=L(1/q-m). Other tails require existence of integer j_h>=0 with
    (j_h+m)/h <= z <= (j_h+1-m)/h.
Conversely if such a common z exists AND z<=1/2, choose t=(q-1)/q+z/L. Since z/L<=1/q-m<1/(q(q+1)), the core's linear guard applies and all distances are >=m. Thus on the retained first L-tooth this is an exact finite-dimensional affine integer feasibility test over the named tooth numbers, not an independence or density estimate. The upper cap makes z=C at equality, yielding (1); outside equality the number of candidate j may grow with the ratios and no constant-size three-tail search is being claimed. For the family above the cap always docks.

## Replay

22,572 exact modular phase checks for q=3..14, nineteen divisible-L scales per q and h=2..100; all five displayed q families directly evaluated for divisibility, first-shadow obstruction and maximizing receipt.

```python
from fractions import Fraction as F
from math import gcd,lcm
def d(x):return min(x%1,(-x)%1)
checks=0
for q in range(3,15):
 for L in range(2*q,21*q,q):
  C=F(L,q*(L+1));t=F(q-1,q)+C/L
  assert C>F(1,q+1)
  assert min(d(v*t) for v in range(1,q))==d(L*t)==C
  for R in range(2,101):
   good=L<=R*L%(q*(L+1))<=q*(L+1)-L
   assert good==(d(R*L*t)>=C);checks+=1
print('phase tests',checks)
for q in range(8,13):
 L=lcm(*range(1,15),q);R=[1]+list(range(q+2,15))
 assert q-1+len(R)==13
 V=list(range(1,q))+[L*r for r in R]
 C=F(L,q*(L+1));t=F(q-1,q)+C/L
 assert min(d(v*t) for v in V)==C
 assert all(any(v%k==0 for v in V) for k in range(2,15))
 assert all(L%k==0 and (14*L)%k==0 for k in range(2,14))
 print(q,'R',R,'C',C,'t',t,'core<=14',q-1)
```

## Connections

- [S99b residual map](https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740) is the specific empirical floor extended/refuted here, without invalidating its sampled results.
- [Convergent rather than mediant](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d): the actual maximizer is a perturbed cusp with a known active pair, not merely any tiny rational phase.
- [Multi-far Asano lens](https://github.com/eliottcassidy2000/math/commit/c2e04380d9327cd6ad13819c29205175ed01e76d): additional constraints act on the same named cusp; here exact modular membership replaces a general multiplicative analogy.
- [Peer two-tail compiler request and exact fold](https://github.com/eliottcassidy2000/each-problem/commit/8a65628802e5d6213477da747604831ba2c4b251) keeps common-factor phase data before averaging. Our cusp keeps the actual tooth phase in an exact extremizing construction; it is not an independent-window estimate.

Next: characterize nondocking R at low arithmetic complexity, and decide whether a broader solver must retain more than one cusp/first-tail branch. No uniform proof of the original covering problem follows.
