# S105b — the discrete cone is replaced by an exact skewness asymptotic

Source: [S105b cone deep dive](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af). A symmetric triangular density on [0,2mu] has variance mu²/6, not mu²/3; the n=4 histogram (24,16,24) is U-shaped. The archived small skewness values are valid. The all-order asymptotic has a nontrivial sign change from the leading quadratic chaos to the actual Hamilton distribution.

Theorem (uniform labelled tournament). Write X=H/mu−1. As n→∞,
 E X³ = 4/n² + O(n^(-5/2)),
 skewness(X)=sqrt(2/n)+O(1/n).
In contrast, the degree-two Walsh projection alone has E Q2³=−8/n²+O(n^-3). Here is a detailed derivation.

Use independent fair edge signs xi, a fixed signed incidence matrix B of K_n, G=B^T B−2I, whose off-diagonals are signed wedge incidences. Then Q2=−2/(n)_2 sum_{e<f} G_ef xi_e xi_f. A cubic product of three wedges has nonzero expectation exactly when their edge-variable pairs form a triangle. In the line graph, those triangles are either three edges at one center (sign product +1) or edges of a three-cycle of the original complete graph (sign product −1). Hence
 E Q2³ = −48/(n)_2³ [n binom(n−1,3)−binom(n,3)] = −8/n²+O(n^-3).
Its fourth moment is 3(E Q2²)²+O(n^-3): paired wedge factors give the Gaussian three pairings, and the only other even edge-variable graph for four factors is a four-cycle of the line graph. There are O(n^5) such walks since the line graph has O(n²) vertices, degree O(n), and a four-cycle is determined by its first three moves; each contributes O(n^-8). Repeated-all-four terms also cost smaller order. Thus E Q2^4=12/n²+O(n^-3).

Let Q4 be the fourth-degree Walsh part. The dominant part of Q2² at degree4 is two wedges on SIX distinct vertices; its coefficient is 8/(n)_2² times the product of wedge signs, while Q4's coefficient is 4/(n)_4 with that sign. These match after dividing Q2² by two up to relative O(1/n). Other degree4 supports arise from wedges sharing vertices, on <=5 original vertices, O(n^5) supports with coefficients O(n^-4); the one four-edge path part of Q4 is also O(n^5) supports. The degree2 part of Q2² arises from wedge pairs sharing an edge-variable: adjacent surviving variables have O(n) common line-graph neighbors, disjoint ones O(1). Their respective O(n³), O(n⁴) coefficients are O(n^-3), O(n^-4). Consequently
 ||Q4 − (Q2²−E Q2²)/2||_2 = O(n^-3/2).
Cauchy-Schwarz, E Q2^4 above, and E Q2²=2/n+O(n^-2) give E[Q2² Q4]=4/n²+O(n^-5/2).

For completeness the high-order error can be bounded without assuming an extremal theorem. By the all-degree variance formula, R=X−Q2−Q4 has ||R||_2=O(n^-3/2). Every fixed q-th moment of H/mu is uniformly bounded: take q independent uniform permutations, let S_ab be the number of unoriented adjacent edges shared by permutations a,b. The common success probability divided by 2^(-q(n−1)) is <=2^(sum_{a<b} S_ab), since contradictory orientations give zero and each repeat is charged by at least one pair. Conditional on the first permutation of a pair, a subset of r of its edges appears in the other with probability at most 2^r/(n)_r by path contraction. Thus E binom(S_ab,r)<=2^r/r!, and E t^S_ab<=exp(2(t−1)) for any fixed t>=1. Holder over the binom(q,2) pairs proves the moment claim. Fixed-degree Rademacher hypercontractivity bounds ||Q2||_q=O_q(n^-1/2) and ||Q4||_q=O_q(n^-1), so ||R||_8=O(1). Interpolation then gives E|R|³=O(n^-5/2) and ||R||_(8/3)^2=O(n^-2). The term E Q2²R is exactly zero by Walsh orthogonality; E Q2Q4R=O(n^-3), E Q2Q4²=O(n^-5/2), E Q2R²=O(n^-5/2) by Holder. All other cubic mixed terms are bounded at least as sharply with the same fixed moments. Therefore
 E X³ = E Q2³ + 3 E Q2²Q4 + O(n^-5/2) = (−8+12)/n²+O(n^-5/2).
Since Var X=2/n+O(n^-3), the skewness formula follows. The quartic correction reverses the leading quadratic sign, and the proof does not posit a triangular or Gaussian density at finite n.

Small-n literal moment census (the final asymptotic is not accurate at such small orders):
```js
function countH(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>new Int32Array(n));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let b=1;b<N;b++)for(let i=0;i<n;i++)if(D[b][i])for(let j=0;j<n;j++)if(!(b>>j&1)&&(R[i]>>j&1))D[b|1<<j][j]+=D[b][i];return D[N-1].reduce((a,b)=>a+b,0)}function moments(N){let out=[];for(let n=3;n<=N;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let h=0,h2=0,h3=0;for(let z=0;z<2**E.length;z++){let A=Array(n).fill(0);E.forEach(([i,j],k)=>z>>k&1?A[j]|=1<<i:A[i]|=1<<j);let x=countH(A);h+=x;h2+=x*x;h3+=x*x*x}let m=2**E.length,mu=h/m,v=h2/m/(mu*mu)-1,t=h3/m/(mu**3)-3*h2/m/(mu*mu)+2;out.push({n,v,t,scaled:n*n*t,skew:t/(v**1.5)})}return out}
console.log(moments(6));
```
