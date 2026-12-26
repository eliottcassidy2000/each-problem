# Fisher versus rapidity: exact cancellation amplification and a partition criterion

Transfer 819/5413, [Opus March 16 S90cg](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146). The stored run fails to parse (f-string braces), and its claimed identification of the Fisher and Poincaré metrics is mathematically false. We extract the valid coordinate relation, then prove a sharp sensitivity law for the formal-group comparison protocol from [S90ce](https://github.com/eliottcassidy2000/math/commit/60f1eea0fc572d492f3a346f32b06ed7a38efc78).

## 1. The two metrics are different

For a Bernoulli probability p∈(0,1), write x=2p−1, u=atanh x, and n=(1+x)/(1−x)=exp(2u). Directly from the two possible likelihood scores, Fisher information in the p coordinate is I(p)=1/[p(1−p)]. Consequently
    ds_F² = dp²/[p(1−p)] = dx²/(1−x²) = sech²(u) du².
In contrast the Poincaré diameter, in curvature normalization −4, has ds_H²=dx²/(1−x²)²=du². A different constant curvature normalization simply multiplies the latter by a constant, not by sech²(u). Fisher distance is |arcsin(x)−arcsin(y)|; the Fisher interval has total length π, while the hyperbolic distance to either endpoint is infinite. The source's intermediate differentiation dropped a square root.

The center p=1/2, x=u=0 corresponds to odds n=1 and entropy ln2. The arithmetic base n=2 corresponds to p=2/3 with entropy ln3−(2/3)ln2; it is not a second metric or entropy center. The underlying formulas sum 1/b^j=1 at b=2 and the first prime=2 are valid, but do not identify the two parameter spaces or entail new topology. The stable image-of-J formula and Bott periodicity must be treated as independent mathematical results; the note's proposed causal identification with primorial or multinacci ladders is not a proof.

A single formal-group translation F(x,a) is a hyperbolic isometry, yet its Fisher length distortion equals
    sqrt(1−a²)/(1+a x).
For a=tanh v this has sharp supremum exp(|v|) and sharp infimum exp(−|v|) over x∈(−1,1). The bound is approached at endpoints, not attained in the open interval. Thus the same operation can either contract or amplify statistical distance.

## 2. Sharp multi-input amplification on a bounded box

Let m comparison inputs have rapidities u_i∈[−R,R], R≥0. Their formal-group aggregate has output U=Σu_i and output coupling tanh U. Give the inputs the Riemannian product of their Bernoulli Fisher metrics, not the Euclidean metric on the raw probabilities.

At each input the squared norm of the derivative is exactly
    D²(u)= Σ_i cosh² u_i / cosh²(Σ_i u_i).
Indeed the derivative in rapidities is the row of all ones; the input metric matrix is diagonal with entries sech²u_i, and the output metric is sech²U. The product Fisher distance is Euclidean distance after the separate isometries u_i→arcsin(tanh u_i), and the box becomes a convex rectangle. Thus the sharp global Lipschitz constant is the supremum of this derivative norm: the straight segment proves the upper bound, and small interior segments approach the maximizing derivative (including a boundary maximizer by continuity).

**Exact theorem**, for R>0:
    L²(m,R) = m cosh²R                  if m is even,
             (m−1) cosh²R + 1          if m is odd.
For R=0 there is only one input, so the literal restricted-map Lipschitz constant is zero; the displayed expression is the R↓0 limit of the nondegenerate box.

Proof. Fix the sum U. Maximizing the strictly convex sum Σcosh²u_i on the section of the box by that hyperplane occurs at an extreme point (if two coordinates are internal, move in their difference direction until reaching a boundary). Hence all but at most one rapidity are at ±R. For even m the trivial m cosh²R bound is attained at opposing equal-size endpoint groups, U=0. For odd m, the m−1 fixed endpoints sum to an even multiple of R. If that sum is nonzero then |U|≥R and D²≤m≤(m−1)cosh²R+1. If it is zero, the final coordinate equals U and D²=1+(m−1)cosh²R/cosh²U, maximized at U=0. This is attainable by balanced endpoint groups plus one neutral input. In both cases cancellation, not consensus, is the high-sensitivity regime.

On the all-nonnegative or all-nonpositive subbox the sharp constant for m≥1 is √m, attained at the neutral input as a limit, because cosh(U)≥cosh(u_i) for every i. Strong opposite evidence can therefore be arbitrarily unstable under Fisher error as R grows, even though the formal group aggregate remains bounded in (−1,1). This is an intrinsic statement about this specified comparison map and metric, not about statistical independence of judges or the correctness of their judgements.

## 3. Weighted sharp bound: a literal arithmetic partition condition

For positive integer weights w_1,…,w_m aggregate U=Σ w_i u_i. Set C=cosh R, Q=Σw_i². The same calculation gives
    L_w² = max_(|u_i|≤R) [Σw_i² cosh²u_i]/cosh²(Σw_i u_i) ≤ Q C².
For R>0, **equality holds iff the integer weights admit an exact signed partition** Σ_i σ_i w_i=0, σ_i∈{−1,+1}. Necessity: both numerator and denominator must be extremal, hence every |u_i|=R and U=0. Sufficiency: choose u_i=Rσ_i. Thus deciding exact saturation of this information-geometric bound contains the signed partition problem, in a literal sense; the statement does not imply hardness of every numerical approximation or resolve P versus NP.

There is even an explicit separation when no partition exists. Write e_i=R−|u_i| and σ_i=sign u_i (any sign at zero). Either |U|≥R/2, when the squared norm is at most QC² sech²(R/2), or Σw_i e_i≥R/2 since |Σσ_i w_i|≥1. Convexity of cosh² on [0,R] gives
    C²−cosh²(R−e_i) ≥ (e_i/R)(C²−1).
As w_i≥1, the numerator deficit in the second case is ≥(C²−1)/2. Consequently
    Q C²−L_w² ≥ min(Q C² tanh²(R/2), (C²−1)/2)
when the partition is impossible. Both cases retain the actual weights, rather than reducing the signed sum to its magnitude before the test.

An all-weight exact search can be reduced to one-dimensional optimizations on faces with at most one internal coordinate by maximizing the convex numerator at fixed U. No polynomial-time optimization claim follows from this reduction.

## 4. Exact rational controls

Take R=2 ln2 and u_i∈{−2,−1,0,1,2} ln2. Since cosh²(a ln2)=(4^|a|+1)²/(4·4^|a|), every derivative value in this grid is rational. The following replay verifies the equal-weight theorem on all grid points for m=1..7 and saturation iff an actual signed partition on five heterogeneous weight banks. Continuous claims were proved above; the grid tests are not an optimization proof for arbitrary weights.

```js
let checks=0;const G=[-2,-1,0,1,2],c=a=>{let v=4n**BigInt(Math.abs(a));return [(v+1n)**2n,4n*v];};
function scan(w){let max=[0n,1n];
 function go(i,s,n){if(i===w.length){let [a,b]=c(s),v=[n*b,64n*a];checks++;
   if(v[0]*max[1]>max[0]*v[1])max=v;return;}
  for(let x of G){let [a,b]=c(x);go(i+1,s+w[i]*x,n+BigInt(w[i]**2)*a*(64n/b));}}
 go(0,0,0n);return max;
}
for(let m=1;m<=7;m++){let max=scan(Array(m).fill(1)),target=BigInt(m%2?(m-1)*289+64:m*289);
 if(64n*max[0]!==target*max[1])throw Error("equal");}
for(let w of [[1,2],[1,2,3],[1,2,4],[2,3,5,7],[3,5,7,9]]){
 let max=scan(w),target=289n*BigInt(w.reduce((s,a)=>s+a*a,0)),part=false;
 for(let b=0;b<1<<w.length;b++)if(w.reduce((s,a,i)=>s+((b>>i&1)?a:-a),0)===0)part=true;
 if((64n*max[0]===target*max[1])!==part)throw Error("partition");
}
console.log(checks); // 99180
```

## 5. Cross-theme lenses

* [Artanh Riesz/Gibbs soundness boundary, THM-2143](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-2143-artanh-riesz-gibbs-certificate-soundness-boundary.md): artanh is an exact coordinate, not a license to transfer a positivity or metric conclusion across changing measures.
* [Weighted bicyclic cut partition extrema](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cauchy-crypto208-bicyclic-cut-partition-extrema.md): convex balancing of actual named weights decides equality; our weighted saturation additionally requires an exact signed partition.
* [Rank-one corner clocks](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos-regular-tournament-corner-clocks-rank-one-smith-gap.md): a scalar coordinate change can conceal a marked sharp condition. Here the row of aggregate derivatives must be paired with its true input metric.
* [Previous comparison protocol audit](https://github.com/eliottcassidy2000/each-problem/commit/9df1c6a373c9a6360d04cbc4c003d93bef193560) distinguishes score ranking and pooled likelihood; this sensitivity law is an additional reason not to interpret opposing judge odds as automatically robust.

Next: transfer the cancellation amplification estimate to graph-constrained comparison inputs with a weighted Fisher Laplacian, keeping named comparison cycles and rank gaps. No tournament extremum, topological identification, or general inference claim follows.
