# S398: gap-debt product is mass plus marked irregularity, not a universal conserved constant

Source: [S398 actual reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-gap-debt-product-s398.md). The archived ladders suggested a conserved Archimedean gap times endpoint-debt product. We give an exact decomposition for every actual finite cover, and the full residue-dependent product law for fast-gate dilation. The product can approach its limit from either side; there is no generally exact conservation without the relevant marks.

## 1. Gap-debt identity

At fixed threshold δ=1/N, N>=3, let a nonempty finite speed bank have closed good set G, consisting of C positive-length components of widths ell_i and I isolated points. Let μ=|G|, M=max_i ell_i (0 if none), and D be the number of distinct unprotected forbidden endpoints. Since 0 is strictly forbidden, there is no ambiguity from a circular seam at 0. Any unprotected endpoint of a forbidden arc has a forbidden side, so cannot be interior to a positive good component; conversely every component boundary or isolated good point is an endpoint of some such arc. Hence D=2C+I, and identically
[
 MD = 2\mu + 2\sum_i(M-\ell_i)+IM.
]
This holds even for boundary-only sets. Thus for positive measure the product is at least 2μ, with equality iff no isolated sites and every interval has the common width M. It measures mass together with a named irregularity penalty, not a bare 2-adic absolute value. Multiplying by N gives the normalized gap/th convention of S398.

## 2. Exact fast-gate debt on every residue

Fix any base bank at the same threshold, good intervals [a_i,b_i] of positive lengths, isolated sites z_j, base mass μ0=sum(b_i-a_i). Let L be a new speed. Its good windows are [(k+δ)/L,(k+1-δ)/L], k integer. A positive old interval intersects a new window with positive width iff
[
 La_i-1+\delta<k<Lb_i-\delta.
]
Therefore the positive component count contributed by this interval is
[
 C_i(L)=\lceil Lb_i-\delta\rceil-\lfloor La_i+\delta\rfloor.
]
In addition it contributes precisely the isolated marks 1[La_i+δ is an integer]+1[Lb_i-δ is an integer], from a window touching one of its endpoints. Old isolated z_j survives iff ||Lz_j||>=δ. Consequently, writing H(x)=ceil(x)-x and {x}=x-floor(x), the exact number of exposed endpoints is
[
 D(L)=2L\mu_0+\kappa(L),
]
[
 \kappa(L)=\sum_i\left[-4\delta+2\{La_i+\delta\}+2H(Lb_i-\delta)
 +\mathbf1_{La_i+\delta\in\mathbb Z}+\mathbf1_{Lb_i-\delta\in\mathbb Z}\right]
 +\sum_j\mathbf1_{\|Lz_j\|\ge\delta}.
]
All terms are literal, including touching cases. This formula holds for every positive new speed, not only far-out asymptotics. Since the old endpoints are rational, choose Q clearing all their denominators. Then κ is periodic mod Q and D(L+Q)-D(L)=2Qμ0. This gives the exact signed correction to the affine component law, retaining boundary-only sites as well.

If μ0>0, for sufficiently large L at least one old interval contains a complete good window, so M(L)=(1-2δ)/L. Hence the normalized product law is exactly
[
 N M(L) D(L)=N(1-2\delta)\left(2\mu_0+\frac{\kappa(L)}{L}\right).
]
It converges to 2N(1-2δ)μ0 on every residue. When L clears all old denominators, κ(L)=0 and the earlier [divisible fragmentation law](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023) applies with exact constant product.

The correction is signed, not always positive. For N=4, base {1,4} has good intervals [5/16,7/16] and [9/16,11/16], mass 1/4. On residue L=25 mod16, κ=-1/2. At L=25 the largest gap is 1/50, exposed debt is 12, so product MD=6/25 (below its limiting 1/4). For L=24, κ=4 and product MD=1/3 (above the limit). Thus nesting more fast-gate repairs without tracking their actual phase loses the sign of the correction.

## Direct exact replay

11,040 distinct fixed-threshold boards: N=3..10, base pairs a<b with 1<=a<=5,b<=9, and added L<=48 distinct from the base speeds. Old good intervals and isolated points were extracted by exact grid endpoint and midpoint inequalities, then the closed formula was checked against all literal forbidden endpoints, reducing fractions and testing each against all speeds. The sign of κ was negative in 145 boards and positive in 10669. This is not a census of arbitrary N-1 speed sets or an estimate of their good mass.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function base(N,V){
 let Q=N*V.reduce(lcm,1),safe=k=>V.every(v=>{let x=v*k%Q;return N*Math.min(x,Q-x)>=Q});
 let good=Array.from({length:Q+1},(_,i)=>safe(i)),G=[],I=[];
 for(let i=0;i<=Q;){if(!good[i]){i++;continue}let j=i;
  while(j<Q&&good[j+1]&&V.every(v=>{let x=v*(2*j+1)%(2*Q);return N*Math.min(x,2*Q-x)>=2*Q}))j++;
  if(i===j)I.push(i);else G.push([i,j]);i=j+1;
 }
 return {Q,G,I,mu:G.reduce((s,[a,b])=>s+b-a,0)}
}
for(let N=3;N<=10;N++)for(let a=1;a<=5;a++)for(let b=a+1;b<=9;b++){
 let{Q,G,I}=base(N,[a,b]);
 for(let L=1;L<=48;L++){if(L===a||L===b)continue;let C=0,J=0;
  for(let[x,y]of G){C+=Math.ceil((N*L*y-Q)/(N*Q))-Math.floor((N*L*x+Q)/(N*Q));
   J+=+((N*L*x+Q)%(N*Q)===0)+ +((N*L*y-Q)%(N*Q)===0)}
  for(let t of I){let z=L*t%Q;if(N*Math.min(z,Q-z)>=Q)J++}
  let W=[a,b,L],marks=new Set;
  for(let v of W){let D=N*v;for(let i=1;i<D;i+=N)for(let z of[i,D-i]){
   let g=gcd(z,D),p=z/g,q=D/g;
   if(W.every(w=>{let r=w*p%q;return N*Math.min(r,q-r)>=q}))marks.add(p+"/"+q)
  }}if(marks.size!==2*C+J)throw Error("debt");
 }
}
```

Related: [Littlewood's reviewed residue histogram result](https://github.com/eliottcassidy2000/proven-conjectures/commit/d42e3d3797dd907683efde3e164eb57bebaea0d9) controls full length distributions; [S389 the exact dyadic ledger](https://github.com/eliottcassidy2000/each-problem/commit/542742884d815bbcce46983b1c6eb3b5e20b6e1c) exhibits a discrete transition tax; [S396 signed flux](https://github.com/eliottcassidy2000/each-problem/commit/1e0f7a5c470c47259106bcd510ad52b46da5da84) motivates the exact correction. The universal LRC proof would still have to bound the actual base good measure or otherwise exclude the jointly zero state. The identity does not provide that bound.
