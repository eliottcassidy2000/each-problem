# S146 transfer: exact radial degree ceiling and eventual periodic deficit

Actual archive [mac-mini July20 S146 / THM1675](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728) frames the two-dimensional Gaussian cross-shell problem. The parity observation is valid, but the highest absolute angular charge is not generally the highest radial degree, and different shells can cancel after factorial integration. For real P its second moment is positive unless P=0, directly; previous S145 already supplied an explicit complex scalar Gamma cutoff. [Wilson's face-isolation extension](https://github.com/eliottcassidy2000/each-problem/commit/e810a3fef9e940658a7517e2436865a6ff86f82b) provides the separate arithmetic GMC2 mechanism. Here is a literal support calculation, not a substitute for it.

Write P(Z,W)=Σ_i c_i Z^(a_i) W^(b_i), a_i,b_i≥0. Mark each term by angular charge k_i=a_i−b_i and total degree d_i=a_i+b_i. Let A(m) be the maximum sum of d_i over length-m words with sum k_i=0, or −∞ if no such word exists. Then A(m)/2 is the top possible radial exponent in CT_w(P(rw,r/w)^m). It is the exact exponent over independent indeterminate coefficients (multinomial contributions have positive integer coefficients), or for strictly positive coefficients, and an upper bound after arbitrary specialization. The parity lemma ensures A(m) even when finite.

Let P0=max(0,k_i), Q0=max(0,−k_i), L=max(1,P0+Q0). Compute the finite list (l,A(l)) for 1≤l≤L when finite. If this list is empty, no positive-length balanced word exists. Otherwise choose (ell,W) among the list maximizing W/ell (take smallest ell on ties).

**Theorem.** Let δ_r be the least total cost of a walk from 0 to r in the residue graph Z/ellZ with steps l and nonnegative costs W·l−ell·A(l). Let h_r be the shortest physical word length among cost-minimizing walks, or +∞ when unreachable. Then h_r≤(ell−1)L when reachable, and for every m≥h_(m mod ell),
 A(m)=(Wm−δ_(m mod ell))/ell.
Unreachable residue classes have A(m)=−∞. Therefore the highest possible radial exponent has an exact eventual periodic deficit, with onset ≤L(L−1), and slope W/(2ell). The finite initial values and the least cost witnesses are computed without any Laurent-power expansion beyond the marked finite bank.

Proof of bounded decomposition: a minimal nonempty balanced multiset that contains a charge-zero term is a singleton. Otherwise reorder its charges, starting positive, choosing a negative whenever the partial sum is positive and a positive whenever it is negative. Such choices always exist until completion, since remaining charges sum to the negative partial sum. Each proper nonzero partial sum is between 1−Q0 and P0, and all are distinct: an equal pair cuts a proper balanced submultiset. Together with the starting zero, there are at most P0+Q0 possible values, so the atom length is ≤L. Repeatedly peel atoms. Consequently A(m) equals the unbounded knapsack maximum of total degree Σ A(l) over lengths from the finite list summing to m (concatenation realizes the reverse inequality). In the residue graph, costs nonnegative and physical lengths positive. A minimum-cost shortest-length path is simple, because removing a cycle either lowers cost or preserves cost and shortens length. It uses ≤ell−1 edges. This proves the bound for h_r. Every feasible word's decomposition produces a residue walk, so its deficit Wm−ell A(m) is at least δ_r. Once m≥h_r one can pad the optimal walk with the chosen length-ell, weight-W word; it has zero extra deficit. This proves the theorem.

The slope can alternatively be read from the upper convex envelope of (k_i,d_i) at charge zero: every one-dimensional constrained distribution is a convex combination of zero-charge singleton and oppositely charged pair distributions. Each pair's primitive integer realization has length ≤P0+Q0. Thus the maximum density is already attained by a zero-charge singleton or a pair; the residue corrections, unlike the slope, can require multi-charge atoms. The top angular charges alone do not determine the slope when the radial factors vary.

Example: pairs (k,d)=(2,8),(-5,13),(3,13),(3,7),(-4,10). Here L=ell=8,W=104. The eight deficits δ=[0,120,48,40,96,24,80,72] and shortest lengths h=[0,9,10,3,12,5,6,7] are exact. All m≥12 follow the formula, even though the generic universal onset is56. Radial degrees corresponding to total degree A(8)=104 and A(9)=102 show that the highest available shell can drop from one power to the next despite the eventual linear periodic law. These are not moment values; specializing coefficients may cancel every term on a shell.

## Replay
12,766 exact integer comparisons vs literal charge DP, through m=150, 120 reproducibly generated small term banks. Independent term-coefficient signs were not sampled. Example replay:
```python
from math import inf
from fractions import Fraction
def compute(terms,n):
    dp={0:0}; A=[0]
    for m in range(1,n+1):
        D={}
        for k,v in dp.items():
            for c,d in terms:
                D[k+c]=max(D.get(k+c,-inf),v+d)
        dp=D; A.append(dp.get(0,-inf))
    return A
def check(terms,n=150):
    L=max(1,max(0,*(c for c,d in terms))+max(0,*(-c for c,d in terms)))
    A=compute(terms,n)
    bank=[(l,A[l]) for l in range(1,L+1) if A[l]>-inf]
    if not bank: return 0
    e,W=max(bank,key=lambda t:(Fraction(t[1],t[0]),-t[0]))
    C=[(inf,inf)]*e; C[0]=(0,0)
    for _ in range(e-1):
        D=C.copy()
        for r,(v,h) in enumerate(C):
            if v==inf: continue
            for l,w in bank:
                s=(r+l)%e; D[s]=min(D[s],(v+W*l-e*w,h+l))
        C=D
    for m in range((e-1)*L,n+1):
        v,h=C[m%e]
        assert A[m]==(-inf if v==inf else Fraction(W*m-v,e))
    return max(0,n-(e-1)*L+1),e,W,C
assert check([(2,8),(-5,13),(3,13),(3,7),(-4,10)])[1:]==(
    8,104,list(zip([0,120,48,40,96,24,80,72],[0,9,10,3,12,5,6,7])))
```
The combinatorial proof establishes all term banks. It does not claim the dominant available radial shell dominates the complex sum, nor a resolution of the generic multivariable Gaussian moments or Jacobian conjectures.

Archive bridges: [stopped residue carriers](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [balanced vineyard atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/cd48118a4ebde1f67498683243f68f7fc4ba7de4) keeps a literal carrier instead of inferring the top degree from one charge count.