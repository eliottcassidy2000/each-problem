# mac-mini S2 transfer 2347: exact dilation-breaking sector law and sharp scaled-core maxima

Sources read: [mac-mini June20 S2](https://github.com/eliottcassidy2000/math/commit/6526c4a1d00cb9ba012e23bfd4960194ffd220b0), [THM-547](https://github.com/eliottcassidy2000/math/blob/6526c4a1d00cb9ba012e23bfd4960194ffd220b0/01-canon/theorems/THM-547-lrc-boundary-collar-closure.md), and the preceding [S1 transfer](https://github.com/eliottcassidy2000/each-problem/commit/86fcde9c31209e4686e93c752309e3ad0b01f42e). The archive proposes a Ruzsa/dilated-core reduction, but does not supply a uniform bound over both scale and dilation-breaking exception. We prove the actual modular grid identity and exact global maxima on the one-exception scaled bounded-core branch. The result does not assume that arbitrary true-wide sets have such a representation.

## Exact grid law

Let B contain 0 and be a finite set of integer offsets, d,u positive integers with u∉dB. Set E=dB∪{u}, g=gcd(d,u), h=d/g, a=u/g, r=h mod7. Write B_s for the set of t∈[0,1) where B misses exactly inner label s∈{1,...,6}, p_i(B) the mass missing i labels, and Φ(B)=p0(B)+p1(B)/7.

**Theorem.**
[
p_0(dB\cup\{u\})=\Phi(B)+\frac1h\sum_{s=1}^6\int_{B_s}\left(1\left[\{a t-rs/7\}<r/7\right]-r/7\right)dt .
]
In particular, if 7 divides h then p0 exactly equals the plateau at every u; for any h,a,
[
|p_0(E)-\Phi(B)|\le \frac{r(7-r)V(B)}{49ha},
]
where V(B) counts the arcs of the individual singleton label sets. Both identities generalize to any integer sector modulus p≥2 by replacing 7 by p, inner labels 1,...,p−1, and r=h mod p. They do not require quadratic-residue symmetries or Fourier phases.

Proof. Write x=(j+t)/d, j=0,...,d−1, t∈[0,1). The core labels become floor(7bt) mod7, independent of j. The exceptional label has phase (u/d)t+u j/d; as j varies uniformly, u j/d modulo 1 is a uniform grid of h positions. For a singleton missed label s count the grid hits in [s/7,(s+1)/7). Multiplying by h turns this into the count of integer translates in an interval of length h/7, whose initial phase is h(u/d)t−hs/7=a t−rs/7 modulo1. The count a.e. is floor(h/7)+1[{a t−rs/7}<r/7]. Divide by h and subtract 1/7 to get the formula. The centered interval indicator of width r/7 has a periodic primitive of oscillation r(7−r)/49. Integrate separately over each singleton-labeled arc, with frequency a, and sum absolute deviations to obtain the bound. This is a 1/(ha) tariff, a factor h² better than using the unscaled core arc count dV(B) in the original V/u estimate.

When B is primitive and E is primitive, g=1, so h=d, a=u. The cutoff is on the PRODUCT d u, not on the maximum height of dB alone. The exceptional speed can be smaller than the largest dilated core speed, or larger; no relative-order premise is needed.

## Sharp global maximum on the scaled bounded core plus one exception

Assume k=|E|∈{8,...,12}, B⊆{0,...,14}, |B|=k−1, 0∈B, gcd(B)=1, d≥2, u≥1, gcd(d,u)=1. Then the unique maximizing marked configuration (B,d,u) for each k is:

|k|maximum p0|B|d|u|
|---|---|---|---:|---:|
|8|188/735|0,1,2,3,4,5,6|2|7|
|9|99/245|0,1,2,3,4,5,6,7|2|7|
|10|233/490|0,1,2,3,4,5,6,7,9|2|7|
|11|1943/3528|0,1,2,3,4,5,6,7,8,9|2|9|
|12|4973/7920|0,1,2,3,4,5,6,7,8,9,10|2|11|

These are all strictly below the corresponding bounded-core maxima (S19). The k=11 and k=12 witnesses match the two-far overshoot and three-far overshoot already isolated by direct recursive certificates. Here they are proved globally sharp on a separate, unbounded parametric scaled-core class. At k=8,9 the class maximum happens to occur with overall maximum ≤14; we do not assert a sharp maximum conditional on the set being wide.

### Finite product certificate

Take D=7 lcm(1,...,14)=2522520, 448 atoms on common core wall grid. Let P=7n_0+n_1 with n_t the integer depth lengths. For target N/Q above, define G=7DN−QP. All core gaps G are positive. The exact tariff proves p0(E)<N/Q whenever 7|d or d u > V(B) r(7−r) D Q/(7G), r=d mod7. For a finite common product cutoff one may use r(7−r)≤12. Equality at the cutoff is retained. Enumerate d≥2, u≥1, gcd(d,u)=1, d u no greater than the actual r-specific bound; no other row can attain or exceed target.

The old core singleton labels determine a signed seam. For a core endpoint x/D, let z=(u x−(r s mod7)D/7) mod D. The centered primitive scaled by 7D equals (7−r)z if z≤rD/7, else r(D−z). The integer seam sum F from previous singleton state minus next singleton state gives
p0(E)=(P d u+F)/(7D d u).
This formula uses the reduced B mesh, independent of the full dilated mesh size. State 0 (inactive) gives zero. All arithmetic is exact on the integer wall grid; the target comparison uses BigInt.

| k | primitive cores | min G | maximum product cutoff | tested pairs | target ties | exceedances |
|---:|---:|---:|---:|---:|---:|---:|
|8|2996|768107340|122|174150|1|0|
|9|3431|181621440|163|228716|1|0|
|10|3003|239008770|349|284222|1|0|
|11|2002|1213836624|364|241048|1|0|
|12|1001|3588619320|281|140871|1|0|

12,433 primitive cores, 1,069,007 coprime parameter tests. First pass using the bounded maxima as targets found precisely the same residual maximizers and no ties or exceedances in 905,993 tests; the second pass tightened the target to the attained values, proving sharpness. The maximum row per k is the indicated single marked configuration. Independent analytical review checked the grid identity and exact neutral case; all five physical witnesses were independently integrated on the full wall grid (5 exact rational matches). Full finite census primary, not independently rerun.

### Exact replay (second, sharp pass)
```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[188,735],[99,245],[233,490],[1943,3528],[4973,7920]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));



const states=Array.from({length:128},(_,z)=>pc(z)===1?Math.log2(z):0),H=Array.from({length:7},(_,r)=>r===0?null:Array.from({length:183},(_,u)=>{
 if(!u)return null;const h=new Int32Array(xx.length*7);
 for(let i=0;i<xx.length;i++)for(let s=1;s<=6;s++){let z=(u*xx[i]-((r*s)%7)*(D/7))%D;if(z<0)z+=D;h[7*i+s]=z<=r*(D/7)?(7-r)*z:r*(D-z)}
 return h
}));
const rows={};
for(let mask=0;mask<1<<14;mask++){
 const k=pc(mask)+2;if(k<8||k>12)continue;const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);if(B.reduce(gcd)>1)continue;
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z}),P=dot(K,hist(R,xx)),[N,Q]=targets[k-8],G=7*D*N-Q*P;assert(G>0);
 const steps=[];let V=0;for(let i=1;i<R.length;i++){let a=states[R[i-1]],b=states[R[i]];if(a===b)continue;steps.push([7*i+a,7*i+b]);if(b)V++}
 assert(states[R[0]]===0&&states[R[R.length-1]]===0);
 const cut=Number(BigInt(V*12*D)*BigInt(Q)/(7n*BigInt(G)));assert(cut<=364);
 const a=rows[k]??={cores:0,minG:Infinity,maxCut:0,tests:0,failures:[],ties:0,max:null,plateauMax:0,witnesses:[]};a.cores++;a.minG=Math.min(a.minG,G);a.maxCut=Math.max(a.maxCut,cut);a.plateauMax=Math.max(a.plateauMax,P);
 let es=Array.from({length:7},()=>Array(183));
 for(let d=2;d<=cut;d++){
  const r=d%7;if(!r)continue;
  const C=Number(BigInt(V*r*(7-r)*D)*BigInt(Q)/(7n*BigInt(G)));
  for(let u=1;u*d<=C;u++){
   if(gcd(d,u)!==1)continue;
   let e=es[r][u];if(e===undefined){e=0;const h=H[r][u];for(const [i,j] of steps)e+=h[i]-h[j];es[r][u]=e;}
   a.tests++;const num=P*d*u+e,den=7*D*d*u,cmp=BigInt(num)*BigInt(Q)-BigInt(den)*BigInt(N);
   if(cmp>=0n){if(cmp>0n)a.failures.push({B,d,u,num,den});else a.ties++}
   const diff=a.max?BigInt(num)*BigInt(a.max.den)-BigInt(den)*BigInt(a.max.num):1n;
   if(diff>0n){a.max={num,den,B,d,u};a.witnesses=[{B,d,u}]}else if(diff===0n)a.witnesses.push({B,d,u});
  }
 }
}
return rows;
})());
```

This handles every scaled bounded core plus one primitive dilation-breaking exception and actual grid aliasing. A two-exception scaled core has a joint grid orbit with shared residue phases; individual h_i-grid marginals do not suffice to count all joint coverage events. No unrestricted lonely runner proof or all-wide structural classification follows.
