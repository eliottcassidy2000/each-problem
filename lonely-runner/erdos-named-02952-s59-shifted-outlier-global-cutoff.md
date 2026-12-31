# Transfer 670: sharp coordinate discrepancy; all shifted multiple-of-14 outliers

[Actual S59 source and THM-611](https://github.com/eliottcassidy2000/math/commit/d836318990df36ed74472b4c23f000e482d8a700) correctly retracts the global drop-7 claim and gives A/(3w) decorrelation for a fixed A-arc base. We sharpen the coefficient and close the exact adversarial-phase problem for every one of the thirteen deletion cores when the outlier is any multiple of14. This is a different scope from [Littlewood's undilated/dilated zero-shift theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6f5848049e08760c64c3d2d9786f7ccca43c4ae9).

Let R-safe be union of A intervals of total mass m, and D_theta an arbitrary translated danger interval of length p=1/7. Then
    |mu(R-safe ∩ {wt mod1 outside D_theta})−(1−p)m|<= A p(1−p)/w = 6A/(49w).
Proof: periodic primitive of the zero-mean indicator 1_D−p has oscillation p(1−p): its derivative is 1−p for length p and −p elsewhere. Integrate over each interval by the primitive at w times the endpoints. The per-interval constant is sharp (one interval of length p/w aligned exactly with danger). This provides a rigorous all-q cutoff even for arbitrary theta. For {1..13} minus i, w=14q, q positive, an exact finite phase fold and tail bound yield:
```
omitted speed | A | attaining q | global min over q,theta | final q checked
1 | 2 | 1 | 3/49 | constant
2 | 2 | 1 | 51/2548 | 2
3 | 4 | 1 | 115/3822 | 7
4 | 4 | 3 | 893/84084 | 3
5 | 8 | 1 | 3617/140140 | 13
6 | 4 | 3 | 7/1716 | 12
7 | 6 | 1 | 57191/2522520 | 1
8 | 4 | 2 | 521/21021 | 2
9 | 6 | 3 | 201/4312 | 15
10 | 4 | 5 | 718/45045 | 7
11 | 10 | 1 | 3953/76440 | 64
12 | 4 | 3 | 1/735 | 3
13 | 12 | 1 | 4637/194040 | 19
```
Minimum over all thirteen cores and every shifted multiple-of-14 outlier is thus 1/735, at missing12,q=3. This adversarial shift is not asserted to correspond to zero-phase integer input. Both CV-failing cores in S58 have *positive* minima even against arbitrary outlier phase. Omit1 has N_R(u)=1 a.e., exactly per the histogram in transfer669, so its mass is constant for all these outliers. For the other twelve rows the tail bound at next q is strictly above the observed minimum, checked by integer cross-products.

Reproducible integer phase fold:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function safe(V){let D=14*V.reduce((a,b)=>a*b/gcd(a,b),1),cuts=new Set([0,D]);
for(let v of V)for(let j=0;j<v;j++){let z=D/(14*v);cuts.add(z*(14*j+1));cuts.add((z*(14*j-1)+D)%D)}
let X=[...cuts].sort((a,b)=>a-b),I=[];
for(let j=1;j<X.length;j++){let s=X[j]+X[j-1];if(V.every(v=>{let z=v*s%(2*D);return Math.min(z,2*D-z)*14>=2*D})){if(I.length&&I.at(-1)[1]===X[j-1])I.at(-1)[1]=X[j];else I.push([X[j-1],X[j]])}}
return{D,I,tot:I.reduce((a,[l,r])=>a+r-l,0)}}
function worst({D,I,tot},w){let p=D/7,base=0,arcs=[];
for(let [a,b]of I){let W=(b-a)*w;base+=Math.floor(W/D);let len=W%D,z=a*w%D;if(!len)continue;let e=z+len;if(e<=D)arcs.push([z,e]);else arcs.push([z,D],[0,e-D])}
let starts=new Set([0]);for(let [a,b]of arcs)for(let t of[a,b]){starts.add(t%D);starts.add((t-p+D)%D)}
let bmax=-1;for(let x of starts){let y=x+p;let danger=arcs.reduce((sum,[l,r])=>sum+Math.max(0,Math.min(r,y)-Math.max(l,x))+(y>D?Math.max(0,Math.min(r,y-D)-l):0),base*p);bmax=Math.max(bmax,danger)}
return{num:tot*w-bmax,den:D*w}}
let ends=[1,2,7,3,13,12,1,2,15,7,64,3,19],V=Array.from({length:13},(_,i)=>i+1);
for(let k=1;k<=13;k++){let s=safe(V.filter(x=>x!==k)),best=null,Q=ends[k-1];
for(let q=1;q<=Q;q++){let r=worst(s,14*q);if(!best||BigInt(r.num)*BigInt(best.den)<BigInt(best.num)*BigInt(r.den))best={...r,q}}
let {num,den}=best,g=gcd(num,den);
if(k!==1){
let w=14*(Q+1),D=s.D,A=s.I.length;
// (6/7)*tot/D - 6*A/(49*w) > num/den
if(BigInt(6*s.tot)*BigInt(49*w)*BigInt(den)-BigInt(6*A)*BigInt(7*D)*BigInt(den)-BigInt(num)*BigInt(7*D)*BigInt(49*w)<=0n)throw Error("tail");
}
console.log(k,best.q,num/g,den/g)
}
```
Why the phase scan is exact: folding each original base-safe arc by w gives uniform full turns and at most two residual intervals. The maximal weight collected by a translating p-arc is piecewise affine, with knots at a residual endpoint or its translate by −p. The integer scan checks every knot. No assumption of independence, no general LRC.