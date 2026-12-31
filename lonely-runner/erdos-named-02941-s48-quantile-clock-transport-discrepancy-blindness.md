# Exact lower-quantile clock transport: star discrepancy and unordered gaps miss even the large-range limit

Transfer 659/5399, opus S48 (2026-07-03), [actual R2 output](https://github.com/eliottcassidy2000/math/blob/d73d2627c5116e796c9e89bcfa0884a41f0d6128/05-knowledge/results/lrc14_R2_largerange_discrepancy_floor_opus_20260703_S48.out) and its actual script read. The archive prose says the range minimum increases strictly even though its own table falls from R=7 to 8 and 9 to 10. [Gauss's independent prior transfer](https://github.com/eliottcassidy2000/each-problem/commit/c7f97de6aabf44b58aefa9e0e1e771673a244fd6) already established those exact seven-site failures and symmetric gap-majorization blindness. We independently reproduce it, extend the exact check to eight sites, and prove a new infinite structural obstruction.

## Physical lower-quantile transport

For points x=(x_1,...,x_n) on T let D(x) be the uncovered length after their centered arcs of length 1/7 are removed. Thus D(x)=sum (gap-1/7)_+. Translating one arc by circular distance d changes its indicator in L1 by at most 2d; telescoping the union (or the product of safe indicators) gives
```
|D(x)-D(y)| <= 2 sum_i ||x_i-y_i||.
```
For a bounded random variable X let Q_X(m)=int_0^m F_X^{-1}(s) ds, with increasing quantile, 0<=m<=1. It equals the infimum of E[X Z] over 0<=Z<=1 with E Z=m: assign 1 below a threshold and fractional weight at its atom. Hence under any coupling with |X-Y|<=epsilon a.s., |Q_X(m)-Q_Y(m)|<=m epsilon. (Allowing fractional atom weights is important.)

Let c_i=M a_i+b_i with integral a_i,b_i and M positive integer. Let X=D((c_i t)), t uniform. The rank-two limit is Y=D((a_i u+b_i v)), u,v independent uniform. Couple by independent j uniform in {0,...,M-1} and u,w uniform in [0,1); put t=(j+u)/M, v=(j+w)/M. Then both desired distributions are exact, Mt≡u mod1, and |t-v|<=1/M. Therefore
```
|Q_X(m)-Q_Y(m)| <= 2m sum_i |b_i|/M.
```
We may subtract a common integer from all b_i because D is translation-invariant, minimizing this sum at a median. This is a uniform W_infinity rather than just moment or Fourier transport; it extends our previous S36 common-phase translation to arbitrary marked affine banks and all quantiles. It does NOT say that the limiting Y is independent across sites.

## Infinite same-range, same-gap, same-star-discrepancy collision

For every M>=1, k=0,...,5, let c_i=i M+1_{i>k}, i=0,...,6. They are primitive (the gap gcd is 1) with range 6M+1 and exactly the same multiset of gaps: five M, one M+1. Their normalized star discrepancy is EXACTLY 1/7: each c_i/(6M+1) lies in [i/7,(i+1)/7], so the empirical CDF discrepancy is <=1/7, and the endpoint 0 attains 1/7. This is not merely a limiting discrepancy.

Under the coupling, the limiting phases are i u in the first block, i u+v in the second. Conditional on u, average over center translation of the covering test and over v: the two block shifts are independent Haar. Therefore the limiting mean uncovered length is
```
E[Y]= int_0^1 D_{AP_{k+1}}(u) D_{AP_{6-k}}(u) du.
```
Here each AP begins at zero; the original offset of the second block is irrelevant by its own translation. The finitely many breakpoints of each D are at l/(7d) for 1<=d<=largest internal difference, l mod7 in {0,1,6}. Integrating the product of two affine functions on each cell of width w, endpoint values (a,b) and (c,d), gives w(2ac+ad+bc+2bd)/6. Exact results:
- k=0,5: 534/1715;
- k=1,4: 334/1029;
- k=2,3: 689/2058.
All three are distinct and below the independent value (6/7)^7. In particular, even for arbitrary large primitive range, the same range, unordered gaps, AND exact star discrepancy fail to determine the limiting law or the entire quantile curve. For k=0 and k=2, their limiting mean gap is 689/2058−534/1715=241/10290>0. Using the median-subtracted error bound, their finite mean gap is at least this gap minus 8/M; M>=342 suffices for separation. (For k=0 min sum|b_i|=1; for k=2 it is 3.) This is a genuine higher-order clock split, not a sampled large-range trend. It does not assert failure of the particular 1/36 floor at m=3/7.

## Exact eight-site correction and independent replay

By the exact Gauss cell rule, every affine time cell maps to a constant value atom or uniform density on the interval of endpoint values. Sweep in value order, accumulating mass and first moment; the last cutoff is rational. Our independent implementation (below) confirms the prior R7–R8 seven-site minimum drop and extends it to the eight-site table:

| sites | range | number | exact minimum Q((n-4)/7) | one minimizer |
|---:|---:|---:|---:|---|
|7|6|1|559/11025|0,1,2,3,4,5,6|
|7|7|6|433/6517|0,1,2,3,4,5,7|
|7|8|21|3329/53900|0,2,3,4,5,6,8|
|8|7|1|59026/1082165|0,1,2,3,4,5,6,7|
|8|8|7|46559/765576|0,1,2,3,4,5,6,8|
|8|11|210|4568891/59311560|0,1,2,3,4,5,6,11|
|8|12|462|13269400271/198703127700|0,2,4,5,6,8,10,12|

The exact eight-site AP value also corrects the archive's quoted older 184019/3246495 (the archived grid approximates the value in our table). The strict range minimum falls from 11 to 12 for eight sites. All seven listed minima remain above 1/36. For the three gap permutations of range7 from Gauss's note, their star discrepancy is also 1/7 by the same empirical-CDF check, while Q(3/7) values 433/6517,29142/409885,591557/7985040 differ. Thus the actual lower-tail functional at the specified m cannot factor through those three scalar registers even at small range.

Cross-topic roots: [Monge cluster flag](https://github.com/eliottcassidy2000/math/commit/17098c5d175fddc73a46cd709068b4c9279a6506) preserves the named ordered gaps, [folded Wasserstein transport](https://github.com/eliottcassidy2000/math/commit/e89af2480ac9d6bf487d3116c8d141c351883cae) distinguishes pointwise coupling from moment norm, and [Farey cell moments](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) give exact integration before sorting. Gauss's [near-AP named peak theorem](https://github.com/eliottcassidy2000/each-problem/commit/df82b03e09e5c6e59a81e75f13db0ecad8c66557) likewise preserves the literal perturbation rather than only a range or empirical distribution. These are separate proof mechanisms. The actual floor and AP extremality remain open.

## Independent exact replay

708 primitive rows and six exact limiting product integrals. Rational arithmetic only in comparisons; the optional num() renderer is not used to decide minima.
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
class F{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(x){return new F(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new F(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new F(this.a*x.a,this.b*x.b)}div(x){return new F(this.a*x.b,this.b*x.a)}cmp(x){let d=this.a*x.b-x.a*this.b;return d<0n?-1:d>0n?1:0}str(){return this.a+"/"+this.b}num(){return Number(this.a)/Number(this.b)}}
const z=new F(0),o=new F(1),half=new F(1,2),h=new F(1,7);
function Q(c,m){let t=new Map([[z.str(),z],[o.str(),o]]);const ds=new Set();for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)ds.add(c[j]-c[i]);for(const d of ds)for(let k=1;k<7*d;k++)if(k%7===0||k%7===1||k%7===6){let x=new F(k,7*d);t.set(x.str(),x)}
let ts=[...t.values()].sort((a,b)=>a.cmp(b));function D(t){let u=c.map(x=>new F(BigInt(x)*t.a%t.b,t.b)).sort((a,b)=>a.cmp(b));u.push(u[0].add(o));let s=z;for(let i=1;i<u.length;i++){let x=u[i].sub(u[i-1]).sub(h);if(x.cmp(z)>0)s=s.add(x)}return s}
const Y=new Map();function event(x){let k=x.str();if(!Y.has(k))Y.set(k,{x,delta:z,atom:z});return Y.get(k)};let vals=ts.map(D);
for(let i=1;i<ts.length;i++){let a=vals[i-1],b=vals[i],w=ts[i].sub(ts[i-1]);if(a.cmp(b)>0)[a,b]=[b,a];if(a.cmp(b)===0){let e=event(a);e.atom=e.atom.add(w)}else{let r=w.div(b.sub(a)),e=event(a),f=event(b);e.delta=e.delta.add(r);f.delta=f.delta.sub(r)}}
let ev=[...Y.values()].sort((a,b)=>a.x.cmp(b.x)),mass=z,ans=z,rho=z,last=ev[0].x;for(const e of ev){let dx=e.x.sub(last),w=rho.mul(dx);if(mass.add(w).cmp(m)>=0&&rho.cmp(z)>0){let need=m.sub(mass),d=need.div(rho);return {q:ans.add(need.mul(last.add(d.mul(half)))),cut:last.add(d),cells:ts.length-1}}ans=ans.add(w.mul(last.add(e.x).mul(half)));mass=mass.add(w);if(mass.add(e.atom).cmp(m)>=0){return {q:ans.add(m.sub(mass).mul(e.x)),cut:e.x,cells:ts.length-1}}ans=ans.add(e.atom.mul(e.x));mass=mass.add(e.atom);rho=rho.add(e.delta);last=e.x}throw Error("mass")}
function* comb(a,k,s=1,p=[]){if(!k){yield p;return}for(let i=s;i<=a-k+1;i++)yield* comb(a,k-1,i+1,[...p,i])}
function bank(n,r){let best=null,min=null,count=0,records=[];for(const p of comb(r-1,n-2)){let c=[0,...p,r];if(c.reduce((a,b)=>Number(gcd(BigInt(a),BigInt(b))),0)!==1)continue;let x=Q(c,new F(n-4,7));count++;records.push({c,q:x.q.str(),cut:x.cut.str(),v:x.q.num(),cells:x.cells});if(!best||x.q.cmp(best)<0){best=x.q;min=c}}return {n,r,count,best:best.str(),v:best.num(),min,records}}


function phase(c,t){let u=c.map(x=>new F(BigInt(x)*t.a%t.b,t.b)).sort((a,b)=>a.cmp(b));u.push(u[0].add(o));let s=z;for(let i=1;i<u.length;i++){let x=u[i].sub(u[i-1]).sub(h);if(x.cmp(z)>0)s=s.add(x)}return s}
function limitMean(k){let A=Array.from({length:k+1},(_,i)=>i),B=Array.from({length:6-k},(_,i)=>i);
 let p=new Map([[z.str(),z],[o.str(),o]]);for(let d=1;d<=Math.max(k,5-k);d++)for(let j=1;j<7*d;j++)if([0,1,6].includes(j%7)){let x=new F(j,7*d);p.set(x.str(),x)}let ts=[...p.values()].sort((a,b)=>a.cmp(b)),v=z;
 for(let i=1;i<ts.length;i++){let t=ts[i-1],u=ts[i],a=phase(A,t),b=phase(A,u),c=phase(B,t),d=phase(B,u);
 v=v.add(u.sub(t).mul(a.mul(c).mul(new F(2)).add(a.mul(d)).add(b.mul(c)).add(b.mul(d).mul(new F(2)))).div(new F(6)))}return v}
function star(c){let n=c.length,R=c.at(-1),d=z;for(let i=0;i<n;i++){let x=new F(c[i],R),a=new F(i+1,n).sub(x),b=x.sub(new F(i,n));if(a.cmp(d)>0)d=a;if(b.cmp(d)>0)d=b}return d}
let rr=[];for(let k=0;k<6;k++){let v=limitMean(k);rr.push({k,mean:v.str(),val:v.num()})}console.log(rr);

for (const [n,r] of [[7,6],[7,7],[7,8],[8,7],[8,8],[8,11],[8,12]]){let {records,...x}=bank(n,r);console.log(x)}
for(let M=1;M<=100;M++)for(let k=0;k<6;k++){let c=Array.from({length:7},(_,i)=>i*M+(i>k?1:0));if(star(c).cmp(new F(1,7)))throw Error("discrepancy")}
```
