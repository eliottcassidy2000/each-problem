# Physical residual compatibility and lattice thresholds give 245/177

This improves the [32/23 weighted repair bound](https://github.com/eliottcassidy2000/each-problem/commit/06f4916c8d33dfaf8c71a602f62039c8dfe71238) for three prescribed literal midpoint centers on AP-free shores. It does not assert sharpness or availability of cheap covers on actual extremizers.

## Both residual equations must be possible at the same physical center ratio

Start from the [44-pair lattice replay](https://github.com/eliottcassidy2000/each-problem/commit/681ccd82454f4e30e4d1d7f504646a2e40465a9f). The equality path/cycle words yield two linearly independent equations at a vertex with two fractional residuals a,b. A path between zero-valued shore sites is possible only if starting at zero and alternating x→r−x stays in [0,1] and ends at zero; a cycle needs an allowed starting interval and zero net residual. These are exact rational feasibility tests.

For the geometry, subtract the fixed center, scale the first fractional center difference to one and write the other as slope r. The three physical step labels are 0,1,r; swapping shores negates the alternating sum, which does not affect three-term progressions. An extra closing edge requires alternating physical displacement zero. Nonidentically zero cycle equations give the 15 allowed exceptional slopes in the replay; all remaining slopes have only identically closing symbolic cycles. In that generic case checking slope 100 is sufficient as an *outer test*: every path has length <=7 and each AP or coincidence relation has integer coefficients of magnitude <=32. Thus no nonidentical relation is zero at 100; genuine generic slopes may introduce more APs, not fewer. At each exceptional physical slope explicitly reject coincidences and three-term progressions in each shore, checking the required simple cycles. A residual pair survives only when two independent equations are available at one and the same slope. This reduces the bank from 44 to 22; it need not prove actual vertex realizability of all 22.

## Another threshold law from the endpoint lattice

Normalize shore cost to one and retain the fixed-color matching charge s and C_t=sum w_v(x_v−t)_+ as before. Tight propagation from a zero in every component makes every shore coordinate a multiple of 1/D, with D=lcm(den(a),den(b)); one can assume coordinates in [0,1]. Indeed each propagation step is x→r−x for r in {a,b,1}. A tight component without a zero admits alternating perturbation, and strictly positive weights may be assumed by a limit so x>1 cannot be optimal.

For b>1/2 use left and right thresholds b−1/2−epsilon,1/2+epsilon in random order, with epsilon small enough not to cross another lattice point. This covers every residual-at-least-b edge. The single-site selection probability f(x) is 0 below the lower threshold, 1/2 between the thresholds, and 1 above the upper threshold. In particular f(x)<=L x, L=max(2,D/[2 ceil(D(b−1/2))]). Let g=(floor(D/2)+1)/D−1/2 and K=1/(2g). For an edge of the fixed matching, x+y>=1 gives
```
f(x)+f(y)<=x+y+K((x-1/2)_+ + (y-1/2)_+).
```
If both endpoints are at most 1/2 this is immediate; if exactly one exceeds 1/2 the left side is at most 3/2 and the excess is at least g; if both exceed 1/2 the two excesses total at least 2g. Charge the matching edges at the smaller of the two endpoint weights. These paired portions carry fractional weight at least s; the remaining fractional weight costs at most L per unit. The b-round shore cost is therefore at most L−(L−1)s+K C_(1/2).

If M is the minimum of all repair upper bounds, the a-round still gives C_a<=1−aM. Also C_(1/2)<=C_a+2(a−1/2)_+, by normalization. Thus the a-center deletion cost must be at least the positive part of
```
(1+Ka) M + (L−1)s − L − K(1+2(a−1/2)_+).
```
Take the maximum of this with the previous two b-round lower bounds and zero. The normalized denominator is at least 1+(b−a) times this maximum +(1−b)(M−s). The lines comparing these affine terms subdivide the old (s,M) polygon; linear-fractional maximization at its vertices over the 22 residual pairs gives 245/177. For b<=1/2 the new threshold is omitted. The previous one-fractional-center bound 4/3 is smaller.

Exact replay: run the 44-pair script cited above through construction of pairs and replace its last optimizer by:
```js

const cycles=new Set;
for(let p of paths)if(p.length>=3&&p.length%2)for(let d of "012")if(d!==p[0]&&d!==p.at(-1))cycles.add(p+d);
function eqv(p){let v=[0n,0n,0n];[...p].forEach((x,i)=>v[x]+=i%2?-1n:1n);return v;}
const slopes=new Map([["100/1",Q(100n)]]);
for(const p of cycles){const [q,u,v]=eqv(p);if(v!==0n){const r=Q(-u,v);if(cmp(r,z)!==0n&&cmp(r,one)!==0n)slopes.set(r.join("/"),r);}}
function physical(p,c,closed){
 let x=0n, j=0;const P=[[0n],[]];
 for(const k of p){x+=j%2?-c[k]:c[k];j++;
  if(closed&&j===p.length)return x===0n;
  const s=P[j%2];if(s.includes(x))return false;
  for(const a of s)if(s.includes(2n*x-a)||s.includes(2n*a-x))return false;
  s.push(x);
 }
 return !closed;
}
const masks=[...slopes.values()].map(r=>{const c=[0n,r[1],r[0]];return {p:paths.filter(p=>p&&physical(p,c,false)),c:[...cycles].filter(p=>physical(p,c,true))};});
let kept=new Map;
for(const [key,[a,b]] of pairs){
 const V=[one,a,b];
 for(const B of masks){const ok=[];
 for(const p of B.p){let t=z, good=true;for(const x of p){t=D(V[x],t);if(cmp(t,z)<0n||cmp(t,one)>0n){good=false;break}}if(good&&cmp(t,z)===0n)ok.push(eqv(p));}
 for(const p of B.c){let t=z, lo=z,hi=one,sign=1;for(const x of p){t=D(V[x],t);sign=-sign;let L=sign>0?N(t):D(t,one),H=sign>0?D(one,t):t;if(cmp(L,lo)>0n)lo=L;if(cmp(H,hi)<0n)hi=H;}if(cmp(t,z)===0n&&cmp(lo,hi)<=0n)ok.push(eqv(p));}
 if(ok.some(([q,u,v])=>ok.some(([r,s,t])=>u*t-v*s!==0n))){kept.set(key,[a,b]);break;}
 }
}
pairs.clear();for(const [k,v] of kept)pairs.set(k,v);

const half=Q(1n,2n),four=Q(4n),bound=Q(3n,4n);
let best=one,out=[];
for(const [a,b] of pairs.values()){
 const h=pos(D(one,T(two,a))),inv=I(one,b);
 const L=[[one,z,z],[one,z,one],[z,one,one],[h,a,one]];
 const F=[[z,z,z],[z,one,inv]]; // value alpha*s+beta*M-gamma
 const delta=pos(D(a,half));
 if(cmp(b,half)>=0n)F.push([D(one,T(four,pos(D(bound,b)))),A(one,T(two,a)),A(four,T(four,delta))]);
 if(cmp(b,half)>0n){
  const den=a[1]*b[1]/gcd(a[1],b[1]), T0=(2n*den*b[0]/b[1]-den); // equals 2*den*(b-1/2)
  const V=Q(den,2n*((T0+1n)/2n)),L0=cmp(V,two)>0n?V:two;
  const K=Q(den,2n*(den/2n+1n)-den);
  F.push([D(L0,one),A(one,T(K,a)),A(L0,T(K,A(one,T(two,delta))))]);
 }
 for(const [u,v,w] of F)for(const [U,V,W] of F)L.push([D(u,U),D(v,V),D(w,W)]);
 let top=one;
 for(const [u,v,w] of L)for(const [U,V,W] of L){
  const det=D(T(u,V),T(U,v));if(cmp(det,z)===0n)continue;
  const s=I(D(T(w,V),T(W,v)),det),M=I(D(T(u,W),T(U,w)),det);
  if(cmp(s,z)<0n||cmp(s,one)>0n||cmp(M,one)<0n||cmp(A(T(h,s),T(a,M)),one)>0n)continue;
  let f=z;for(const [u,v,w] of F){let g=D(A(T(u,s),T(v,M)),w);if(cmp(g,f)>0n)f=g;}
  const cost=A(one,A(T(D(b,a),f),T(D(one,b),D(M,s))));
  let ratio=I(M,cost);if(cmp(ratio,top)>0n)top=ratio;
 }
 if(cmp(top,best)>0n)best=top;
 out.push([a.join("/"),b.join("/"),top.join("/"),Number(top[0])/Number(top[1])]);
}
if(pairs.size!==22||best.join("/")!=="245/177")throw Error("replay");
console.log({pairs:pairs.size,slopes:[...slopes.keys()],bound:best.join("/")});
```

The [two-scale omission rails](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0) are a related physical-compatibility test: modular labels alone cannot charge a literal path. Archive comparisons: [binary-form sign](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) keeps orientation through an algebraic collapse; [band-law exceptions](https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221) isolates exceptional ratios explicitly; [torus symbolic census](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f) uses exact pieces instead of averaging different boundary constraints. Neither signed mean nor the fixed-length asymptotic follows.
