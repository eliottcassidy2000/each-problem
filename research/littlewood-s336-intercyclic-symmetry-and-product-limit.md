# S336: exact intercyclic symmetry census and the product-of-uniforms Hamilton law

Source [INTERCYCLIC_CLASSIFICATION](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md). Pass 245, actual index 5394, Dec 24, 2026.

The classification gives 2^(n−3)+n−3 strong tournaments without disjoint triangles at n≥6. It hides a precise symmetry spectrum and an elementary limiting distribution of the Hamilton count. These results concern this exact subclass, not arbitrary random tournaments.

## Exact symmetry refinement

For n≥6 all but two classes are rigid. The two exceptional converse B classes have automorphism group C3. Number of self-converse classes is
`s_n=1+[n odd](2^((n−3)/2)+1).`
Thus the converse-merged class count is (2^(n−3)+n−3+s_n)/2, and the labeled count is n!(2^(n−3)+n−3−4/3). Every self-converse class is rigid and has exactly one anti-involution.

Proof: the one-hub class with a unique hub is rigid (fix the hub, then the transitive remainder pointwise). The only duplicate marked cut words describe the single extreme-back-arc graph, with two hubs; an automorphism of this two-set cannot swap their directed edge, and thus fixes the whole graph. Its global reversal along the original order is an anti-involution. For a unique-hub class converse reverses and complements the binary cut word. At even n the odd spine length has an impossible fixed middle bit; at odd n there are (n−3)/2 independent complementary bit pairs besides the forced ends, yielding 2^((n−3)/2) fixed words. The duplicate words exchange with each other and are not in that count; add the single two-hub self-converse graph.

For the hub-free A_(a,b)=1^a21^b, source triangle counts identify the three special vertices, distinguishing z from x,y, and the arc x→y fixes the latter order. Early and late leaves are distinguished by incidence to this core, and each is transitive, so all vertices are fixed. Converse sends (a,b) to (b,a) because reversing the spine and exchanging hubs transforms digits1,2 into themselves. The source proves these are distinct unless a=b, giving one self-converse class just when n−3 is even.

For the B word 1^(n−4)20, the hubs x,y, last zero z0, and digit2 vertex z2 show an intrinsic three-vertex module: x,z2,z0 form a directed triangle, all early ones dominate it and it dominates y. The quotient is C3[TT_(n−4),C3,1]. In a cyclic triangle substitution the three blocks are the maximal proper modules: any module meeting two blocks must meet third to avoid being distinguished, and then must contain every block. The three block sizes n−4,3,1 are distinct except at n7; even there TT3 and directed C3 are nonisomorphic, so no nontrivial quotient rotation is possible. Hence Aut=C3 from the internal triangle, and the B graph and its converse are distinct by the source's degree invariant. This proves all claims.

## A product limit explicitly independent of the hidden isomorphism collapses

Choose uniformly an isomorphism class from the strong intercyclic subclass at order n≥6. Write its Hamilton count H_n. Then
`H_n/2^(n−3) ⇒ U V,`
where U,V are independent Uniform[1,2]. The convergence in distribution functions is uniform with error O(2^(-n/2)) (an equivalent constant factor in spine length). The same limit holds if choose a uniformly random labelled graph in the subclass. Density of the limit is log t on 1≤t≤2, log(4/t) on 2≤t≤4, zero otherwise. In particular normalized mean tends to 9/4 and variance to 55/144. This is a concrete new occurrence of the old golden integer 55, earned by a product-law moment rather than numerical analogy.

Proof: all but O(n) of the 2^(n−3)+n−3 ordinary classes come injectively from cut words of length l=n−1 with x_1=1,x_l=0. Duplicate one word only. The difference in sampling total variation between these uniform words and uniform actual classes is O(n·2^(-n)), by the classification, and labeling weights differ only at the two B classes. The normalized word value is bounded independently of n, as are the normalized hub-free counts (≤9/2). It therefore suffices to use independent fair interior bits.

The exact one-apex inversion formula is
`H=1+sum_(i<j) x_i(1−x_j)[2^(j−i−1)+[j=i+1]].`
Put A_l=sum_i x_i 2^(−(i−1)), B_l=sum_j(1−x_j)2^(−(l−j)).
The exponential weight term divided by 2^(l−2) is exactly the part of A_l B_l with i<j. The omitted terms i≥j have sum O(l 2^(−l)), by grouping i−j and summing a geometric series, and the constant/adjacent correction has the same bound. Thus H/2^(l−2)=A_l B_l+O(l 2^(−l)).

Keep only the first floor(l/2) bits for A and last floor(l/2) bits for B. These disjoint blocks are independent, each beginning in a forced 1 after applying the complement on the B side. Extend them by independent fair infinite binary tails to independent Uniform[1,2] variables; their discrepancy from A_l,B_l is at most O(2^(−l/2)). Products remain bounded, hence the normalized H differs from UV by a uniform O(2^(−l/2)) under this coupling. The product density by conditioning on U is integral 1/u over max(1,t/2)≤u≤min(2,t); its boundedness proves the stated uniform distribution-function error. Finally E(U)=3/2, E(U²)=7/3, so E(UV)=9/4 and Var(UV)=49/9−81/16=55/144.

There is also an exact marked-word mean: E H=(9/4)2^(l−2)+1/2. For distance d<l−1 two pairs touch the forced ends (probability 1/2) and l−d−2 pairs have probability 1/4; the extreme pair is certain. Sum these weights plus the adjacent correction. This exact mean differs slightly from the uniform unmarked-class mean because of the one duplicate and the hub-free branch.

## Finite controls and replay

Direct summation over every binary word through n16 gives normalized means at n6,10,16 respectively 2.3125,2.25390625,2.25006103515625; normalized variances .13671875,.3483428955078125,.38100606575608253, approaching 55/144=.38194444... . This confirms the asymptotic is nontrivial despite deterministic strongness; it is not evidence in place of the coupling proof.

```python
from itertools import product
from fractions import Fraction as F
for n in range(6,17):
 l=n-1; z=2**(l-2); hs=[]
 for w in product((0,1),repeat=l-2):
  x=(1,)+w+(0,)
  h=1+sum((2**(j-i-1)+(j==i+1))*x[i]*(1-x[j])
          for i in range(l) for j in range(i+1,l))
  hs.append(h)
 a=F(sum(hs),len(hs)*z)
 q=F(sum(h*h for h in hs),len(hs)*z*z)-a*a
 assert a==F(9,4)+F(1,2*z)
 print(n,a,q)
```

Three archive bridges: S336 intrinsic hub/triangle transversals, S317 binary marked bit reversal, S315 ordinary class vs site sampling tilt, and S330 golden norm 55. Germain's feedback-two spine maximum is a separate exact extremal object; here the large-order law follows from two independent endpoint addresses and an exponentially small bias, not uniform independent arcs. The 55 variance numerator is a proven identity, not an explanation of the Fermat prime cutoff or Chan–Pak.
