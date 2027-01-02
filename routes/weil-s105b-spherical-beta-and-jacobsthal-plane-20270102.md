# S105b: the literal spherical relaxation of the tournament quadratic, and the Jacobsthal plane intersection

AI-assisted math. Read [S105b's entire 605-line script](https://github.com/eliottcassidy2000/math/blob/a1093ed532c82b97de8a9d315c1d549dd9fd58af/04-computation/cone_deep_dive.py) and [actual 465-line output](https://github.com/eliottcassidy2000/math/blob/a1093ed532c82b97de8a9d315c1d549dd9fd58af/05-knowledge/results/cone_deep_dive.out). The finite H histograms are valid, but the proposed cone/isotropic/triangular law is not. A symmetric triangular distribution on [0,2 mu] has variance mu²/6, not mu²/3; the archived n4 histogram is 24,16,24, not a triangular peak. Earlier uniform variance-tail theorem already rules out a 1/3 asymptotic limit.

## 1. Actual conic body and beta law

Let n>=3, m=binom(n,2), B be the oriented vertex-edge incidence matrix of K_n with a fixed reference orientation, and x its m independent Rademacher arc signs. The exact normalized degree-two Hamilton projection is
h_2(x)=1+x^T A x/(2m),   A=2I−B^T B.
Indeed the diagonal of A is zero, and the coefficient of a wedge is −2 times the incidence-product sign divided by n(n−1). This is the previously proved Walsh wedge formula expressed in a Euclidean chart. The normalized full count equals this quadratic on the hypercube at n=3,4; at larger n it is just the constant-plus-degree-two projection. The term −B^TB contains actual signs, not just coefficient magnitudes.

Since BB^T=nI−J, the edge space splits orthogonally as cut and cycle spaces of dimensions r=n−1 and s=m−n+1. A has eigenvalues 2−n on the cut space and 2 on the cycle space. Thus the actual form is indefinite, with both positive and negative directions. The source's assertion of spheres from uniform magnitudes is false.

Now make an explicitly stated different experiment: x is uniform on the Euclidean sphere of radius sqrt(m), NOT on the orientation cube. The squared projection fraction onto the cut space, U=||Proj_cut x||²/m, has exact law Beta(r/2,s/2), by taking normalized iid Gaussian coordinates. The interpolating observable is
h_2(x)=2−(n/2)U.
This is the literal beta law the cone analogy was missing. Its support is [2−n/2,2], mean1. At n=3 U~Beta(1,1/2), at n=4 U~Beta(3/2,3/2), not Uniform[0,1]. For n>=5 the support even includes negative values: this is not a Hamilton count, which is positive on every actual tournament.

## 2. Exact moment comparison through degree four

Let Z=x^T A x and T_l=tr(A^l)=r(2−n)^l+s·2^l. Set d=2(n−2) and w=md/2, the number of edges of the (unsigned) line graph of K_n.
For cube x, the centered moments are
E Z²=2T₂;
E Z³=8T₃=−8n(n−1)(n−2)(n−4);
E Z⁴=12T₂²+48T₄−128w−192m binom(d,2).
Proof: with iid standard Gaussian signs replaced by Gaussian coordinates, the quadratic form's moments are respectively 2T₂,8T₃,12T₂²+48T₄ by diagonalization and differentiation of its moment generating function (trace zero). For cube and Gaussian variables, the nonzero degree-two and degree-three terms have identical even incidence multiplicities at each variable, at most two. In the fourth moment, a quadrupled edge occurs with Gaussian moment 9 instead of 1, and a pair of doubled edges sharing one vertex has moment 3 instead of 1. In Z=2 sum_{i<j}A_ij x_i x_j these contribute 16·8 per edge, and 16·6·2 per adjacent edge-pair. Every other surviving pattern has degrees two at its incident variables, hence identical Gaussian and cube moments. A's nonzero entries all have modulus1, and the line graph has degree d and w edges, yielding the difference above.

For the continuous sphere, all k-th moments of Z are exactly the corresponding Gaussian moment multiplied by
m^k/[m(m+2)···(m+2k−2)],
by radial independence. Hence the spherical variance is cube variance times m/(m+2), and the third centered moment scales by m²/[(m+2)(m+4)]. The fourth moment first requires the explicit extra incidence correction. After division by (2m)^k these are normalized Hamilton-projection moments; in particular at n3/4 the *cube* variance is the famous 1/3, but spherical variances are respectively 1/5 and 1/4. So neither a literal cone nor a beta approximation can preserve the 1/3 moment at these smallest orders. As n increases the radial variance discrepancy shrinks, consistent with the corrected order 1/n fluctuation rather than a nonzero constant.

## 3. A genuine all-height arithmetic intersection

For standard Jacobsthal J_0=0,J_1=1,J_n=(2^n−(−1)^n)/3 and the path independence value I(P_l,2)=J_(l+2), the only equalities J_n=Phi_3(2^k) for n>=1,k>=0 are (n,k)=(3,0),(6,2).
Proof: the equation is 2^n=3·2^k(2^k+1)+3+(−1)^n. For k>=3 its 2-valuation is 2 when n even and 1 when n odd, forcing n=2 or1, respectively, impossible by size. For k=0,1,2 the two parities give respectively (10,8),(22,20),(64,62), with just 8 and64 powers of two of the stated parity. Thus the Fano value 7 never appears on this Jacobsthal path rail; the PG(2,4) value 21 appears at P4 as asserted. The x=1 case is an integer polynomial evaluation, not a finite field of order1. This does not solve the intersection with arbitrary integer x, where the archive also finds x=6,J7=43, and does not prove a forbidden-H classification.

## Exact replay
```js
function calc(n){let m=n*(n-1)/2,r=n-1,s=m-r,d=2*(n-2),w=m*d/2,t2=4*s+(n-2)**2*r,t3=8*s-(n-2)**3*r,t4=16*s+(n-2)**4*r;return {m,t2,t3,t4,cube:[2*t2,8*t3,12*t2*t2+48*t4-128*w-192*m*d*(d-1)/2]}}
let checks=0;for(let n=3;n<=6;n++){let {m,cube}=calc(n),S=[0,0,0],T=2**m;for(let mask=0;mask<T;mask++){let score=Array(n).fill(0),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=mask>>z++&1?1:-1;score[i]+=x;score[j]-=x;}let Q=2*m-score.reduce((a,b)=>a+b*b,0);for(let h=2;h<=4;h++)S[h-2]+=Q**h;}for(let i=0;i<3;i++)if(S[i]!==cube[i]*T)throw Error("moment");checks+=T;text({n,cube});}
let hit=[];for(let n=1;n<=250;n++)for(let k=0;k<=125;k++){let J=((1n<<BigInt(n))-(n%2?-1n:1n))/3n,x=1n<<BigInt(k);if(J===x*x+x+1n)hit.push([n,k]);}text({checks,hit});
```
All 33,864 labeled cubes n3..6 match the three exact degree-two centered moments; additional integer search agrees with the complete elementary dyadic Jacobsthal proof. This is a geometric relaxation with clearly retained signs and an independent arithmetic identity, not the source's universal 1/3 claim.