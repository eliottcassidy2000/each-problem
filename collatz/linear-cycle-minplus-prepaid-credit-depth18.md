# A one-sweep exact min-plus inverse-policy compiler

**Result.** The fixed Haar inverse block policy at depth 18 has adjusted cost sum 12,857,874,300 over 387,420,489 ternary cylinders of either unit class, mean 1.8438011676764985 per odd inverse edge. Its prepaid credit per binary log of root height is κ=(2−mean)/log₂3=0.0985504907860162. Consequently the positive shortcut forward-horizon statement from [prepaid inverse credit](https://github.com/eliottcassidy2000/each-problem/commit/28b650a3e314ef474069fd8ffa7f44cf1498a6a7) holds for every fixed c<1.0985504907860162, with power-saving exceptions. This does not assert forward descent or convergence.

## Compiler

Use the [one-bit potential](https://github.com/eliottcassidy2000/each-problem/commit/60fe97471ed06a2c921387a57f2c37ec8f0dcd78) h=1 on the mod-3 class 1 and h=0 on class 2. The min-plus cost F_r is the minimum total positive halving exponent of r legal odd-unit inverses plus h of the terminal. On the unit orbit modulo Q=3^(r+1), define C(z)=F_(r−1)((z−1)/3) if z≡1 mod3 and the child is a unit, infinity otherwise. Define H(z)=min_{d≥0}(d+C(2^d z)); then H(z)=min(C(z),1+H(2z)) and the desired F_r(z)=1+H(2z). Since 2 generates the entire unit group, select z where C is minimal: H(z)=C(z). Proceed around the unique cycle by z↦z/2, propagating the recurrence once. All values are exact. Also F_r(z)=1+F_r(2z) when z≡1 mod3, since its first legal exponent must be even, and multiplying by 2 reduces this exponent by one without changing the child. Thus the class-2 array determines the entire earlier array. This needs O(3^r) steps and bytes, saving a factor linear in r compared with scanning exponent budgets.

## Exact replay

```javascript
let a=new Uint8Array([0]), M=3, mi=0, mv=0;
for(let r=1;r<=18;r++){
  const Q=3*M;
  let b=r===18?null:new Uint8Array(M), y=9*mi+7,H=mv,nmi=0,nmv=255,sum=0,hist=Array(100).fill(0);
  for(let j=0;j<M;j++){
    y=(y+(y&1)*Q)/2;
    let v=H+1;
    if(b)b[(y-2)/3]=v;
    sum+=v; hist[v]++;
    if(v<nmv){nmv=v;nmi=(y-2)/3}
    y=(y+(y&1)*Q)/2;
    H=v+1;
    const x=(y-1)/3,c=x%3;
    if(c===2){const z=a[(x-2)/3];if(z<H)H=z}
    else if(c===1){let q=2*x;if(q>=M)q-=M;const z=1+a[(q-2)/3];if(z<H)H=z}
  }
  if(y!==9*mi+7||H!==mv||hist.reduce((s,v)=>s+v,0)!==M)throw Error("cycle");
  console.log(r,M,sum,hist);
  a=b; M=Q; mi=nmi; mv=nmv;
}
```

Reproduces the full depth-13 and depth-15 histograms in the cited source and extension. The adjusted cost sums at 15,16,17,18 are 401690195,1279822309,4063027066,12857874300. The depth-18 histogram for costs 18 through 40 is:

```
1,18,153,987,4981,21102,77501,252943,743692,1986890,4838036,
10715268,21394103,37823741,57544372,72499620,72618954,56207349,
33440932,14192315,2919598,137503,430
```

## Fixed and moving horizon

For b=ceil(log₃(2X)/18), the independent bounded block costs use only low 18b+1 trits. The exact affine unseen-tail bijection in the one-bit policy yields independent adjusted increments; their physical cost differs by at most one. Hoeffding gives a strong credit of κ log₂X minus any diverging multiple of sqrt(log₂X), with a sub-Gaussian exceptional fraction on roots ≤2X. The first odd unit of a positive starting integer is at most 2X, since only at most one nonunit odd step may precede it. Its preimages under initial stripping are described by two halving depths; for fixed-c power saving one may instead discard starts with fewer than two odd steps in the first ε log₂X bits, then pay the crude O(2^(ε log₂X)) inverse multiplicity for earlier entrance. For the moving boundary use T=floor(ε g²) first bits and g→∞, g=o(sqrt(log₂X)); the bad entrance fraction is O((T+1)2^(−T)), and the multiplicity factor is absorbed by the Hoeffding exponent. The first L=floor(log₂X) shortcut bits have a uniformly bounded rounding density on starts ≤X. Their centered maximal parity debt is O(g sqrt(L)) with a sub-Gaussian tail. No independence between this event and the initial credit event is needed. All subsequent actual steps can spend at most one unit of credit each. Hence for every g→∞, g=o(sqrt(L)), all but O(X exp(−c₀g²)) starts have positive profitable odd-unit inverse prefixes of O(log X) length at every odd-unit landing through floor((1+κ)L−g sqrt(L)); adjust constants in the two Hoeffding bounds to split slack. This does not resample forward bits after L.
