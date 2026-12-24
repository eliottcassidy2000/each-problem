# Gaussian winding leg swap: genus rigidity and canonical positivity

Source [marked torus winding inverse for square-sum blocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torus_winding_positive_blocks_20261209/README.md). Other roots: [signed interval norm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_interval_norm_palette_20261209/README.md), [consecutive powers polygonal parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/consecutive_powers_polygonal_parity_20261209/README.md), [torus memory distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/knots/NOTE.md). The source gives a complete inverse at fixed imbalance and non-effective finiteness for fixed winding. Here the Gaussian leg ambiguity has a canonical arithmetic resolution for *positive* adjacent blocks.

## 1. Leg swap and genus

Let u>v>=1 be coprime opposite-parity positive Euclid parameters. The primitive triangle has P0=u²+v², odd leg A=u²-v² and even leg B=2uv. Under the transformed primitive winding (u+v,u-v) (both odd, gcd one), the normalized triangle divides the three quadratic forms by two and swaps its two legs. There is no coincidence of the two winding pairs as ordered primitive slopes.

Their torus-knot genera are G=(u-1)(v-1)/2 and G'=((u+v)-1)((u-v)-1)/2, so
```
2(G'-G)=u²-uv-v²-u+v.
```
Let t=u-v. Reducing modulo t shows 2(G'-G) ≡ -v² mod t; because gcd(t,v)=1, gcd(2(G'-G),t)=1. In particular equality of genera would force t=1, and the equation then becomes v-v²=0, so v=1 and u=2. Both are unknots in that degenerate case. Therefore **every nontrivial primitive Gaussian leg swap is distinguished by genus alone** (given the candidate triangle, not by genus across arbitrary knot families). In terms of the marked triangle, 2(G'-G)=A-B/2-sqrt(P0-B).

The sign fence is a literal irrational-slope line with curvature correction: at fixed v, the upper root of the zero-gap polynomial is
```
u_*=(v+1+sqrt(5v²-2v+1))/2
   = φ v+(1-1/sqrt(5))/2+O(1/v).
```
Thus the change of topological genus under an arithmetic leg swap really has a golden-ratio threshold, but the primitive gcd condition excludes its nontrivial equality.

For completeness all positive **nonprimitive integer pairs** satisfying the algebraic genus-equality expression are explicit (do not interpret G as knot genus for noncoprime slopes). Write u=gU,v=gV with gcd(U,V)=1. Equation g(U²-UV-V²)=U-V and gcd(U²-UV-V²,U-V)=1 force U²-UV-V²=1 and g=U-V. The successive positive norm-one pairs are (F_(2j+3),F_(2j+2)), j>=0: applying (U,V)->(V,U-V) decreases positive heights and flips the norm sign; a pair with U>=2V can have norm ±1 only at (2,1), and the inverse step generates all. Hence
```
(u,v)=(F_(2j+1)F_(2j+3), F_(2j+1)F_(2j+2)).
```
The first pairs are (2,1),(10,6),(65,40),(442,273),(3026,1870). Their gcd grows as F_(2j+1), so primitive equality is confined to the first. This is an exact Fibonacci explanation for the otherwise tempting genus ties.

## 2. Positivity chooses the shorter leg, independently of r

For every admissible Gaussian imbalance r, write D=r²(r²-1)/12=W². Fix a primitive triangle with W0 the proposed marked leg, V0 the other leg, and P0 its hypotenuse. Put T=(P0+V0)/W0>=1. Scaling by W/W0 gives P=(T+1/T)W/2 and V=(T-1/T)W/2. The inherited width test is L²=r²+4P, and the sole positive progression root has first base (P+V)/r-(L-1)/2. Writing z=sqrt(r²-1) this is positive exactly when
```
1+(T/sqrt(3)) z > sqrt(r²+((T+1/T)/sqrt(3)) r z).
```
At fixed r the difference of the left and right sides strictly increases in T>=1: the derivative of the right side is at most (z/(2sqrt(3)))(1-1/T²), since its denominator is >=r. So setting T=T0=1+sqrt2 checks every T<=T0. Squaring at T0 gives a difference equal to
```
z [ 2a + (a²-1) z - b r ],
a=(1+sqrt2)/sqrt3, b=2sqrt(2/3).
```
Since z<r, 2a<3, a²-1<1 and b>8/5, this bracket is <3-(3/5)r, hence negative for every r>=5. For Gaussian D being an integer square and r>1, r=3,4 give D=6,20, so are impossible. At r=2, W=1, and neither leg of a nondegenerate primitive integer right triangle divides 1. Thus every actual candidate has r>=5.

If the marked leg W0 is at least as long as V0, then T=(P0+V0)/W0<=sqrt2+1. Positivity is therefore impossible. **Only the shorter leg can ever select a positive Gaussian square-sum split, no matter how the Pell imbalance is chosen.** This removes one entire leg of the source's fixed-winding/congruent-number enumeration without a search or a height assumption. The shorter leg is necessary, not sufficient: the width-square and integral-stride tests remain. At r26 the displayed (3,2) and (7,6) windings indeed mark their shorter odd legs 5 and 13, respectively. Their swapped leg charts can be discarded before solving for L.

These two exact tests connect the genus and golden Fibonacci structure to the arithmetic placement, but they do not identify a discrete graph path with an embedded torus knot or prove general adjacent-power coverage.
