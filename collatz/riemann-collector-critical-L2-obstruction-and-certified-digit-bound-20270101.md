# Collector: the critical square-energy obstruction at p=3

Follow-up to [transfer 1045](https://github.com/eliottcassidy2000/each-problem/commit/aaaa4a5ea21ca69dada0f9b34c3895cd2076b81a) and Heraclitus's 18-row all-depth certificate (Jan 1 seminar). This is the stationary p-adic random affine ensemble, not time averages of actual integer trajectories.

## Critical overlap theorem

Let p be an odd prime, s=+1 or -1, and use independent spacings A with P(A=a)=w_a=beta(1-beta)^(a-1), a>=1, 0<beta<1. Let F_a(x)=2^(-a)(s+px) on Z_p. The stationary law mu = sum_a w_a (F_a)_*mu exists by contraction. For any real q>1:

**If p^(q-1) sum_a w_a^q >= 1, the stationary law cannot have an L^q Haar density.** For geometric beta the left side is exactly p^(q-1) beta^q/(1-(1-beta)^q).

Proof: suppose f in L^q is a nonnegative density. The density f_a of (F_a)_*mu has norm^q p^(q-1)||f||_q^q, by the exact Haar scale 1/p. Pointwise superadditivity gives
```
||f||_q^q = ||sum w_a f_a||_q^q >= sum w_a^q ||f_a||_q^q.
```
Strict inequality is immediate if the stated scalar exceeds 1. At equality it suffices to exhibit a positive overlap of two of the nonnegative densities. Take a=1 and b=1+ord_(p^k)(2), k increasing. These maps have the same image ball, and F_b^(-1)F_a(x)=2^(b-a)x+s(2^(b-a)-1)/p tends uniformly to x in Z_p. It is an affine Haar-preserving map of Z_p. Approximation by locally constant functions gives ||f∘F_b^(-1)F_a-f||_q ->0. Therefore the two densities overlap on a set of positive measure for some large k (otherwise the displayed difference has fixed positive norm). Strict pointwise superadditivity on that set proves contradiction, even at the exact critical scalar.

In the fair case beta=1/2 and p=3, q=2 the scalar is exactly 3/(2^2-1)=1. Consequently the stationary law is NOT L2, and its normalized collision energies
```
E_e = 3^e sum_{y mod 3^e} mu_e(y)^2
```
increase to infinity. Indeed the cell-average densities at depths e form an L2 martingale with exactly these squared norms. If bounded, they converge in L2 to a density of the stationary law (cylinder integrals determine it). We do not claim a rate of divergence, nor singularity: absolute continuity with a non-square-integrable density remains possible. For arbitrary beta the square-energy threshold is beta>=2/(p+1). It is a Renyi threshold, distinct from the Shannon/real-drift threshold in transfer 1045.

## Better certified pointwise digit bound at p=3

The exact lower bound max_y mu_e(y)>=2^(-e) comes from A_1=...=A_e=1, whose residue is -1 mod3^e for s=+1. Thus no uniform pointwise cylinder exponent above log_3 2 is possible. Heraclitus established an upper certificate with .509^e. Enlarging the marked chart from mod9 to mod729, optimized by iterating the max over the three lifts, supplies the exact bound
```
mu_e(y) <= C (.50073)^e V(y mod729), e>=6,
```
where V is a positive 486-entry integer vector. This gives measure dimension >= -log_3(.50073)> .62960, very close to the pointwise upper obstruction log_3 2=.63092. Separately E_e is unbounded; these two statements do not conflict because the pointwise bound yields only an exponential upper bound on E_e.

The following full deterministic code generates a proposal by positive floating-point iteration, then proves it using integer comparisons with an ALL-length tail. Only the integer certificate is used in the theorem.

```js
let m=6,B=3**m,Q=3*B,us=Array.from({length:B},(_,i)=>i).filter(i=>i%3),
 idx=Array(B).fill(-1);
us.forEach((x,i)=>idx[x]=i);
let rows=[];
for(let y=1;y<Q;y++)if(y%3){
 let edges=[],z=y;
 for(let a=1;a<=45;a++){
  z=2*z%Q;if(z%3!==1)continue;
  let x=((z-1)/3)%B;if(x%3===0)continue;
  edges.push([idx[x],2**(-a),a]);
 }
 rows.push([idx[y%B],edges]);
}
let V=us.map(()=>1);
for(let it=0;it<600;it++){
 let W=us.map(()=>0);
 for(let [i,edges]of rows){
  let v=0;for(let [j,w]of edges)v+=w*V[j];
  if(v>W[i])W[i]=v;
 }
 let max=Math.max(...W);V=W.map(x=>x/max);
}
const S=10**9,vv=V.map(x=>Math.ceil(x*S));
if(vv.some(x=>x<1||x>S))throw 'weight range';
let mn=null,checks=0;
for(let [i,edges]of rows){
 let total=BigInt(S); // upper bound for ALL a>45 after multiplying by 2^45
 for(let [j,w,a]of edges){total+=BigInt(vv[j])*(1n<<BigInt(45-a));checks++}
 let gap=50073n*(1n<<45n)*BigInt(vv[i])-100000n*total;
 if(gap<=0n)throw 'certificate';
 if(mn===null||gap<mn)mn=gap;
}
console.log(checks,mn.toString());
// 21870, 64140656524267494656
```

At depth e>6, use mu_e(y)=sum_{a:2^a y=1 mod3}2^-a mu_{e-1}((2^a y-1)/3). Inner nonunit residues have mass zero. The projection mod3^6 of that preimage is determined by y mod3^7. The certificate checks every one of the 1458 unit lifts, with full tail sum <=S2^-45. The induction starts at e=6 (finite, positive weight denominator) and the sign -1 follows by reflection. Cylinder mass controls lower Hausdorff dimension via the mass distribution principle.

Three archive lenses: [mixed Walsh energy](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). All distinguish a finite support or scalar average from a full norm bound. The obstruction uses near-identity overlapping clocks, not a claim that every pair of residue supports overlaps in measure. Next ask for the actual L^q threshold below q=2 or a quantitative lower bound on the divergence of E_e. No ordinary Collatz convergence result.
