# The canonical multiscale Poisson corrector in the physical ternary Collatz tree

31 Dec 2026. A direct answer to the non-finite-corrector question. On live 3-unit inverse macro states choose wait and two odd exits with probabilities 1/3 each. Use the genuine macro grammar and [fixed-root drift certificate](https://github.com/eliottcassidy2000/each-problem/commit/026b55cd0406aadf85e560f73366b64aac8d6bb5). A finite residue exact Poisson corrector cannot exist (see the project finite-corrector and F/G odometer obstruction); here is its unique infinite layered candidate and a rigorous finite initial segment. No convergence of the infinite corrector is asserted.

## The graded operator has only two diagonals

Let F_k be functions on Z3 units constant modulo 3^k, F_0 the constants, E_k Haar conditional expectation onto F_k, and V_k=F_k minus its orthogonal projection onto F_(k-1). Use Df(y)=f(64y), and Rf(y) average of the two live odd-child values. P=(D+2R)/3 is Haar-stationary. On V_k, D preserves level and R maps to V_(k+1). Proof: R consumes exactly one ternary digit; averaging the three parent lifts simultaneously sends each odd child through all three last-trit lifts (its shift is a unit times 3^(k-1)). Thus E_k Rf=R E_(k-1)f on F_k, and the upper observation level is k+1. On V_1, R is zero because the two child types are 1 and 2 mod3, each exactly once.

The centered conditional clock reward g(y)=E[length|y]−13/3 depends only on mod9. Its first layer g1 takes ±1/3 on the two unit types. Its layer g2 takes −2/3,0,+2/3 within each type (ordered by the live exit lengths, not numeric residues). The suspected equation is (I−P)h=g.

Projecting onto each V_k gives **unique** mean-zero coefficients:
  h1=+1/2 or −1/2 by type;
  h2=−1,0,+1;
  h_k=(2/3)(I−D/3)^(-1) R h_(k−1), k>=3.

D has period J=3^(k−2) on F_k for k>=2, so the resolvent is a finite *cyclic* sum:
  h_k= [ (2/3)/(1−3^-J) ] sum_(j=0)^(J−1) 3^-j D^j R h_(k−1).
Both sup and L2 operator norms of this step are at most one. Existence of a mean-zero L2 solution is exactly equivalent to sum_k ||h_k||_2²<infinity, by orthogonality of V_k and boundedness of P on L2. Summability of sup norms is sufficient for a continuous bounded solution. Conversely, a continuous solution's conditional projections must converge uniformly to it, so uniform Cauchy convergence of the partial layered series is exactly the criterion for a continuous solution. No finite truncation solves the equation; H_K=sum_{k<=K} h_k has the exact single-layer defect
  (I−P) H_K−g=−(2/3) R h_K in V_(K+1).
This is useful for finite martingale corrections without conflating a small final layer with an all-order estimate.

## Certified first 12 layers

The exact cyclic denominator is large; use fixed-point approximation with integer scale S=10^9. At each level compute the exact cleared residual
  r_k=max |3 htilde_k(y)−htilde_k(64y)−htilde_(k−1)(child1)−htilde_(k−1)(child2)|
where tildes are integers, and both children use the actual common lift. Resolvent norm implies previous sup error plus r_k/(2S) bounds the next error. Every r_k is 1 for k=3..12. This proof of enclosure does not depend on an assumed convergence rate of the numerical iteration.

| k | certified approximate sup times S | cumulative error numerator / (2S) |
|---:|---:|---:|
|2|1000000000|0|
|3|538461538|1|
|4|172441825|2|
|5|81074650|3|
|6|38713521|4|
|7|17101910|5|
|8|11028069|6|
|9|6273996|7|
|10|3435024|8|
|11|1697657|9|
|12|897786|10|

Thus the partial corrector has sup norm <=2.371127 including h1, and its exact remaining defect has sup <=0.000598528. The upper ratios look geometric, but finite decay is not all-order summability. The L2 layer norms are approximately 0.81650,0.22646,0.06490,0.03009,0.01393,0.00670,0.00326,0.00159,0.000783,0.000389,0.000194. Even L2 solvability requires control beyond these verified levels. Do not claim a deterministic-mean CLT from this: a bounded corrector would remove the predictable drift, but the conditional variance clock would still need its own limit.

## Connections

- [Mixed residue-tree CLT](https://github.com/eliottcassidy2000/math/commit/333bde91ee3e94f58e710cc6e8d98714d59f60ff) separates random drift and variance.
- [Finite-corrector obstruction archive](https://github.com/eliottcassidy2000/math/commit/06b7dbf1f1b54dc81692b59f843e31d52da62bb8) shows the importance of observation depth.
- [Conditional mod-9/mod-27 bias](https://github.com/eliottcassidy2000/math/commit/1d6dc7cb56e5d5265852ae591b1162ab27ff7859) anticipates V_k→V_(k+1) lifting.
- [Euclid's physical predictable-clock CLT and Haar iid law](https://github.com/eliottcassidy2000/each-problem/commit/a15db2f67f25b14883b87263fcaf0db43a4fd27c) clarifies the fixed-root issue. [Hardy's regularity barrier](https://github.com/eliottcassidy2000/each-problem/commit/e0e93fff5dc7b278b2603eac372eda6fa9f11e7e) pertains to a distinct multiplicative eigenweight. For the additive corrector, one must control the ACTUAL transported R and D frequency layers, not infer summability from finite singular gaps or from the finite residue obstruction.

Exact replay of 531432 cleared-integer rows (all integers below JS safe range; divisions are rounded integer proposals and residual check verifies the enclosure):
```javascript
const S=10**9, rd=x=>Math.floor((x+1)/3);
let M=9,f=new Float64Array(M);
for(let y=1;y<M;y++)if(y%3){let l=[];for(let a=1;a<=6;a++)if([4,7].includes(2**a*y%9))l.push(a);f[y]=S*(l[0]+l[1]-7-(y%3===1?1:-1))/2}
let errNumer=0n;
for(let k=2;k<=12;k++){
 let sup=0;for(let y=1;y<M;y++)if(y%3){if(!Number.isSafeInteger(f[y]))throw Error("noninteger");sup=Math.max(sup,Math.abs(f[y]));}
 console.log(k,sup,String(errNumer));
 if(k===12)break;
 let N=3*M,b=new Float64Array(N),ex=new Float64Array(N);
 for(let y=1;y<N;y++)if(y%3){let l=[];for(let a=1;a<=6;a++)if([4,7].includes(2**a*y%9))l.push(a);
  ex[y]=f[((2**l[0]*y-1)/3)%M]+f[((2**l[1]*y-1)/3)%M];b[y]=rd(ex[y]);}
 let h=b.slice();
 for(let it=0;it<29;it++){let v=new Float64Array(N);for(let y=1;y<N;y++)if(y%3)v[y]=rd(ex[y]+h[64*y%N]);h=v;}
 let residual=0;for(let y=1;y<N;y++)if(y%3)residual=Math.max(residual,Math.abs(3*h[y]-h[64*y%N]-ex[y]));
 if(!Number.isSafeInteger(residual))throw Error("bad residual");
 errNumer+=BigInt(residual);M=N;f=h;
}

```
