# Transfer 214/5047 — conditional C3 midpoint law on the complement metagraph

Source: [S9 / THM-785](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-785-cyclic-triangle-flow-on-blue-black-metagraph.md). Its endpoint flux and defect law is exact, but does not determine placement along the C3 axis. Here is an exact first-two-moment law for placement, including the hidden endpoint-arc bit and a uniform variance leading term. The probability model is uniform labeled fixed-path tilings, NOT uniform isomorphism-class nodes or a blue/black-conditioned ensemble.

## 1. Setup

n>=5; p=n-3, q=p-1. Keep the directed path 0->...->n-1 and choose all other arcs independently fair. T' complements only the nonpath arcs. Let X,Y count wins of the left/right endpoints against their p eligible interior vertices, and z=+1 if the left endpoint beats the right, -1 otherwise. From THM-785 the signed flux S=C3(T')-C3(T)=z+X-Y, and defect e=X+Y-p. Define
    M=(C3(T)+C3(T'))/2,
    mu=(2X-p)/p, nu=(2Y-p)/p,
    c_mu=(p mu^2-1)/(p-1), c_nu=(p nu^2-1)/(p-1).
Denote W the number of two-edge wedges in the internal free-edge graph G=K_(p+1) minus the p-edge path:
    W=2 binom(p-1,2)+(p-1)binom(p-2,2).
For p=2 the second term is understood as zero.

The exact conditional formulas are

    E[M | X,Y,z]
       = n(n^2-1)/24
         - [2+2(S^2+e^2)+p(p-1)+2p+2q mu nu]/8,

    Var(M | X,Y,z) = [ W + B + V ]/16,

where
    B=p(p-2)(2-mu^2-nu^2)+2q-2mu nu,
    V=q+q(q-1)c_mu c_nu - q^2 mu^2 nu^2.

All identities are rational and valid even at saturated endpoint counts.

## 2. Proof via incidence and two marked hypergeometric shores

Let r be the signed score vector from free arcs, and f=(1,0,...,0,-1) the signed score contribution from path arcs. THM-785's triangle identity implies
    M=n(n^2-1)/24-(||f||^2+||r||^2)/8.
Indeed scores of T and T' are f+r and f-r. The endpoint coordinates of r are e+S,e-S (in the order left,right). Their squared contribution is 2(e^2+S^2).

Represent the random left wins L_i=±1 on the p eligible interior sites, zero at the first missing site, and right wins R_i similarly, zero at the last missing site. Given X and Y these two sign rows are independent uniformly permuted fixed-weight rows. The intersection of their supports has q sites. Put b_i=-(L_i+R_i) and Z=sum_intersection L_i R_i. Then ||b||^2=2p+2Z; E[Z]=q mu nu. For two distinct sites in the same row, E[L_i L_j]=c_mu, E[R_i R_j]=c_nu by squaring the fixed row sum. Hence Var(Z)=V as above.

Let D be a signed incidence matrix of G with one column per free interior arc, and xi its independent Rademacher orientations. The interior contribution is ||b+D xi||^2. Its conditional mean for a fixed b is ||b||^2+2|E(G)|=||b||^2+p(p-1). Its conditional variance is exactly
    4 [ sum_(ij in E(G)) (b_i-b_j)^2 + W ].
To see this, expand the norm. Linear terms are 2(b_i-b_j)xi_ij, quadratic terms have coefficient ±2 precisely on edge pairs forming wedges, and the distinct Walsh monomials are orthogonal; all other quadratic terms vanish. This proves the stated conditional mean after averaging b.

It remains to average the squared edge-difference sum. Within the support of L the graph has (p-1)(p-2)/2 edges, each contributes E[(L_i-L_j)^2]=2p(1-mu^2)/(p-1); across its missing site there are p-1 edges each contributing 1. The same applies to R. The cross term of the two differences has nonzero expectation only at the edge joining the first and last interior sites, since both support indicators change only there. Its value is -2mu nu. Thus the expectation of the edge sum is B. Total variance contributes the interior conditional variance plus Var(||b||^2)=4V; divide by 64 to pass from energy to M. QED.

## 3. What is lost by the endpoint flux/defect read?

Given S,e,z the two counts are X=(p+e+S-z)/2 and Y=(p+e-S+z)/2. When both z values are physically admissible, the conditional means at the same S,e differ by
    E[M|S,e,z=+1]-E[M|S,e,z=-1] = -q S/p^2.
Thus even the TWO marked endpoint counts S,e do NOT decide the conditional mean depth without the actual shared endpoint-arc bit. At n=7 and S=1,e=0, z=+1 yields mean 11 and variance 13/6; z=-1 yields mean 179/16 and variance 479/256. Mixing over z with its exact binomial posterior gives the source-coordinate conditional distribution's first two moments, not a node-level drift formula.

For any n, W=n^3/2+O(n^2) and B,V=O(n^2) uniformly in the endpoint counts (e.g. each squared b-edge difference <=16 and |Z|<=q). Therefore Var(M|X,Y,z)=n^3/32+O(n^2) uniformly: even fixing the sharp endpoint card leaves order-n^(3/2) standard deviation along the triangle-depth axis in the labeled ensemble. This does not assert a CLT or any uniform relationship after restricting to a particular isomorphism node. The C3 flux variable still exactly locates the difference of the two endpoints, not their midpoint.

## 4. Replay

All 33,856 masks of orders 5,6,7 and every one of the 18/32/50 conditional bins respectively agree with both formulas. Code below computes depths directly by the transitive-triple score count and separately evaluates the formulas.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
def expected(n,X,Y,z):
 p=n-3;q=p-1
 S=z+X-Y;e=X+Y-p
 mu=F(2*X-p,p);nu=F(2*Y-p,p)
 c=(p*mu*mu-1)/q;d=(p*nu*nu-1)/q
 # G = K_(p+1) minus path. Degree p-1 at ends, p-2 elsewhere.
 wedges=2*((p-1)*(p-2)//2)+(p-1)*((p-2)*(p-3)//2)
 E=p*(p-2)*(2-mu*mu-nu*nu)+2*q-2*mu*nu
 VZ=q+q*(q-1)*c*d-(q*mu*nu)**2
 M=F(n*(n*n-1),24)-F(2+2*(S*S+e*e)+p*(p-1)+2*p+2*q*mu*nu,8)
 return M,(E+wedges+VZ)/16
checks=0
for n in range(5,8):
 bits=[(i,j) for i,j in combinations(range(n),2) if j-i>1];m=len(bits);groups=defaultdict(lambda:[0,0,0])
 def C(d):return n*(n-1)*(n-2)//6-sum(x*(x-1)//2 for x in d)
 for k in range(1<<m):
  d=[1]*(n-1)+[0];dd=d.copy();X=Y=R=0
  for a,(i,j) in enumerate(bits):
   r=(k>>a)&1
   d[i if r else j]+=1;dd[j if r else i]+=1
   if i==0 and j==n-1:R=r
   elif i==0:X+=r
   elif j==n-1:Y+=1-r
  mid=F(C(d)+C(dd),2)
  g=groups[X,Y,2*R-1];g[0]+=1;g[1]+=mid;g[2]+=mid*mid;checks+=1
 for (X,Y,z),(k,a,b) in groups.items():
  M,V=expected(n,X,Y,z)
  assert a/k==M and b/k-M*M==V, (n,X,Y,z,M,V,a/k,b/k-(a/k)**2)
 print(n,len(groups),'groups')
print('masks',checks)
print('n7 S1 e0 z+ and z-',expected(7,2,2,1), expected(7,3,1,-1))
```

## Fresh archive roots and peer

- [Worpitzky deeper invariants](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) distinguish low coefficients read from C3 from missing higher structure. Here the missing bit already changes a conditional first moment.
- [Young staircase growth diagram](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd) retains physical tile positions; the two missing support sites give the solitary cross edge in our variance law.
- [Two-parameter H formula / score versus spectral regularity](https://github.com/eliottcassidy2000/math/commit/33588653d5511c9e8bc1a3caf54e27a6273622b6) motivates not replacing a structured incidence read with a single scalar; our identity concerns C3, not H.
- [Peer odd-cycle Walsh bank](https://github.com/eliottcassidy2000/each-problem/commit/5854f6f8c44423f27dd05ad3698dd731af7d2505) keeps the actual path support when projecting polynomials. Here distinct wedge monomials are orthogonal after conditioning on the two endpoint rows, giving the exact leading variance.

Next: condition on reflection-fixed masks separately, then compare the conditional labelled-fibre moments to the actual oriented projection. No general monotone-reachability or Chan–Pak theorem is claimed.
