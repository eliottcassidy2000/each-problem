# Rank-one twisted Stein images need not be Mathieu, even with [1] nonzero
## Complete negative answer to the archived HYP-9668(E') for W=x+x²y, and all x+x^ky
Transfer 656, chronological index 5303, Kind-Pasteur Nov11 S24. Source: [S24](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s24_stein_modules_keller_20261111/README.md), section 8, [THM-5138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md). The question there was whether a rank-one potential with nonzero class of 1 can still fail the Mathieu property. This supplies an elementary explicit counterexample, not a claim of literature priority or a refutation of planar JC or GMC(2).

For any integer k>=2 let R=C[x,y], W=x+x^k y, T_x=partial_x-(1+k x^{k-1}y), T_y=partial_y-x^k and M=T_x R+T_y R. Then R/M has dimension one and [1] is nonzero. Nevertheless W^{k-1} belongs to the radical of M, and all its positive powers are in M, while x^{k-1}(W^{k-1})^m is outside M for every positive m. Thus M is not a Mathieu-Zhao subspace even under both extra hypotheses. At k=2 the witness is simply W itself and multiplying by x destroys all vanishing.

## 1. Dimension and explicit functional
For i,j>=0 define
```
L(x^i y^j) = j! * (-1)^q/q!   if q=k(j+1)-1-i>=0,
           = 0                otherwise.
```
Equivalently it is j! Res_{x=0} x^{i-k(j+1)} exp(-x) dx. Direct verification shows it kills T_x and T_y. For T_y the factorial shift gives j L(x^i y^{j-1})=L(x^{i+k} y^j), including j=0. For T_x the two terms from differentiating x^i and subtracting k x^{k-1}y combine to the residue of the derivative of x^{i-k(j+1)} exp(-x). Residues of Laurent-series derivatives are zero. This is formal algebra, not a choice of real contour. L(1)=(-1)^{k-1}/(k-1)! nonzero and L(x^{k-1})=1.

For an independent elementary upper bound on dimension, the T_y relation is [x^k p]=[partial_y p]. For i>=1, j>=0,
```
[x^i y^j]=(i-k(j+1))[x^{i-1}y^j].
```
Indeed T_x(x^i y^j) gives the difference of these after reducing x^{i+k-1}y^{j+1} by T_y. So all classes reduce to [y^j]. The relation T_x(y^j) gives [y^j]=-k[x^{k-1}y^{j+1}]. In the preceding x reduction at index j+1, the k−1 factors i-k(j+2), 1<=i<=k−1, are all nonzero. Thus [y^{j+1}] is a scalar multiple of [y^j]. All classes reduce to [1], which is nonzero by L. This proves codimension one and M=ker L without any comparison theorem.

## 2. Weighted Euler cancellation gives every moment
Let D=x partial_x+(1-k)y partial_y, so D(W)=W. Directly
```
T_x(x p)+T_y((1-k)y p) = (2-k)p+D(p)-Wp.
```
Taking classes first with p=W^m and then p=x^{k-1}W^m yields
```
[W^{m+1}] = (m+2-k)[W^m],
[x^{k-1}W^{m+1}] = (m+1)[x^{k-1}W^m].
```
The first recursion hits zero at m=k−2 and stays zero, so [W^r]=0 for every r>=k−1. The second is [x^{k-1}W^m]=m![x^{k-1}], always nonzero by L. For h=W^{k−1}, every h^m belongs to M and every x^{k-1}h^m lies outside M. This is precisely a counterexample to the Mathieu definition (even its all-positive-powers formulation).

The mechanism is a weighted Euler divergence 2−k; multiplying by exactly x^{k-1} shifts the rising factorial from a terminating negative/zero start to 1. A direct generating-function check:
```
L(exp(sW)) = (-1)^{k-1}(1-s)^{k-2}/(k-1)!,
L(x^{k-1} exp(sW)) = 1/(1-s).
```
The moment-generating functions are formal. At k=2, L(1)=-1, L(x)=1, L(W^m)=0 for m>=1, L(x W^m)=m!. This exactly resolves the repaired archive question for the designated potential, not merely the earlier unequal-power examples where [1]=0.

## 3. Exact finite controls
Using L scaled by (31k)!, checked 21,120 integer identities across k=2..12: annihilation of both operators on every monomial 0<=i<=30, 0<=j<=29 and the two displayed moment formulas for 1<=m<=30 (vanishing checked for m>=k−1). The all-order proof is above; the controls are not its basis.

## 4. Scope and connections
This is not a Keller product potential with a globally invertible differential map. W=x(1+x^{k-1}y) has the factors f=x, g=1+x^{k-1}y, whose Jacobian is x^{k-1}, not a nonzero constant. In target coordinates this is exactly a non-étale degeneration. The ordinary GMC(2) polynomial Gaussian kernel and actual Keller-pair Mathieu equivalence are unaffected. It rules out replacing the Keller-specific geometry by codimension one plus nonvanishing [1]. The archived [moving-centre Stein discussion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/jacobian/proof.md) retains actual gradient fields; the [peer all-degree Gaussian independence rigidity](https://github.com/eliottcassidy2000/each-problem/commit/26e74717176d14e1ab46bf46c51cee6170a62f06) rules out a different witness mechanism. Here the exact pole order is shifted by a named multiplier, rather than adding independent Gaussian directions. Further target: characterize which weighted Euler cancellations are possible with a constant Jacobian product, and the special-centre hyperbola localization remains open.


**Attribution correction (next chronological session S25, Dec30):** [THM-5147](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-5147-euler-fields-in-twisted-de-rham-classes-and-the-failure-of-the-mathieu-property-for-broughtons-polynomial.md) already settled HYP-9668(E') on November 11, for the more general single-root family. The proof above is an independent re-derivation and check, not a new resolution. The subsequent [multipuncture extension](https://github.com/eliottcassidy2000/each-problem/commit/7aa0791a53f2c806687a13a62ba54bf7d27aef14) proves codimension equal to the number of distinct roots of Q and non-Mathieu for every P+Qy with a repeated root of Q.