# Direct gK8 cap for a bounded larger core and an arbitrary rotated added block

Actual [S21c log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51092-L51097) proposes direct wide gK8 rather than the false intermediate slack floor. Extend [S21b's five-core rotation-invariant result](https://github.com/eliottcassidy2000/each-problem/commit/5edcb217938d6c59ee4e19975b149e5edb35bd69) to cores that can already cover.

Let b be the number of nonzero core clocks, m the total (7<=m<=11), 6<=b<m, and r=m-b. Let the core be anchored at zero, with all b speeds positive and its primitive normalized span <=20. The added block has conditional rotation-invariant seven-sector mask given the full core (e.g. arbitrary common-anchor offsets with Haar uniform independent anchor). It need not have independent contacts within the block. For the remaining count C after addition, g=gK8/10. If the core misses no sector, g(C)=1. Otherwise the literal seven-bit rotation inequality from S21b gives conditional E g<=r/7 for r<=6. Thus with P0=core's full-cover probability,
```
E g(C) <= P0+(1-P0) r/7.
```
This explicitly retains the surviving all-covered core event: it does not import a generic wide slack floor. It also requires no marginal pair collision estimate.

The exact core p0 maxima for b=6..10 are 31/210,481/1470,2447/5880,8899/17640,3419/5880. For b>=7 these are already available from our S20b span-20 scan. Independently replayed the missing b=6 row: 38,549 primitive banks, 896 exact time atoms, maximum 31/210 attained at {0,...,6}. Dilation preserves the time measure, so the result includes arbitrary common integer scaling of the core (not translation).

Combining all possible b in each m row:
| m | maximizing b of bound | max majorant bound | archived cap | sufficient Jackson height |
|---|---:|---:|---:|---:|
|7|6|396/1470|2243/5880|368|
|8|7|4356/10290|1979/4004|664|
|9|7|5345/10290|55/91|624|
|10|6|933/1470|66/91|650|
|11|6|1112/1470|6/7|644|

All comparisons strictly pass. As in S20c, conditional on matching the scalar and lifted constant terms in the stated 7-unit height box, the full-word Jackson bound transfers the result to actual clocks. The correlation of the added mask with the slow core does not matter as long as conditional uniform rotation is retained. This covers a family with arbitrary core size up to m−1 and primitive span<=20, which was not covered by the five-clock theorem. It does not control arbitrary wide cores or prove the unrestricted cap.

Exact replay of the missing b=6 row:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function frac(a,b){let g=gcd(a,b);return (a/g)+"/"+(b/g)}function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function scan(k,span){let L=14;for(let i=1;i<=span;i++)L=L*7*i/gcd(L,7*i);let bps=new Set([0,L,L/14,13*L/14]);for(let e=1;e<=span;e++){let d=L/(7*e);for(let i=0;i<=7*e;i++)bps.add(i*d)}let v=[...bps].sort((a,b)=>a-b),len=v.slice(1).map((b,i)=>b-v[i]),N=len.length,s=Array.from({length:span+1},(_,e)=>Uint8Array.from(len,(_,i)=>1<<(Math.floor(7*e*(v[i]+v[i+1])/(2*L))%7)));
let cnt=0,best=-1,arg=null;function check(E,mask,g){if(g!==1)return;cnt++;let n=0;for(let i=0;i<N;i++){let z=mask[i],w=len[i];if(z===127)n+=10*w}if(n>best){best=n;arg=E}}function go(E,lo,g,mask){if(E.length===k){check(E,mask,g);return}for(let e=lo;e<=span-k+E.length+1;e++){let z=new Uint8Array(N);for(let i=0;i<N;i++)z[i]=mask[i]|s[e][i];go([...E,e],e+1,gcd(g,e),z)}}go([0],1,0,new Uint8Array(N).fill(1));return {k,span,L,N,cnt,best:frac(best,10*L),arg}}
text(scan(7,20));
```
Integer checks of all bounds and Jackson heights:
```js
const mass=[[31n,210n],[481n,1470n],[2447n,5880n],[8899n,17640n],[3419n,5880n]],caps=[[2243n,5880n],[1979n,4004n],[55n,91n],[66n,91n],[6n,7n]],P=1000000n;
function eta(N){N=BigInt(N);const C0=N*(2n*N*N+1n)/3n;let s=0n;for(let k=1n;k<=2n*N-3n;k+=2n){let C=k<=N?(4n*N**3n-6n*N*k*k+2n*N+3n*k**3n-3n*k)/6n:((2n*N-k)**3n-(2n*N-k))/6n;s+=C*P/(k*k)}let d=2n*355n**2n*C0*P,n=d/2n-8n*113n**2n*s;return [n,d]}
for(let m=7;m<=11;m++){let worst=[0n,1n,0];for(let b=6;b<m;b++){let [a,d]=mass[b-6],r=BigInt(m-b),p=7n*a+r*(d-a),q=7n*d;if(p*worst[1]>q*worst[0])worst=[p,q,b]}let [p,q,b]=worst,[a,d]=caps[m-7],G=a*q-p*d,GD=q*d;if(G<=0n)throw Error("cap");let N=2;for(;;N++){let [n,D]=eta(N);if(BigInt(7*m)*n*GD<G*D)break}text([m,String(p),String(q),b,N,2*N-2])}
```

Three archive connections:
- [Tent integral criterion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2677-L2686) is a sufficient average, not a proof of a tight family. Here the exact conditional worst bound plus measured P0 gives the requisite gap.
- [Multi-outlier density floor with missing uniform constant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22749-L22758) illustrates why an explicit height has to be carried, not inferred from numerical margin.
- [Fixed round boundary scaffold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57293-L57302) keeps actual tight support; the rotation bound does not identify tournament classes.
- Nemenyi's all-order Burnside correction groups 5-cycles and two 3-cycles at the same exponential scale but counts them separately. Here every possible core size is a separate term in the envelope, and the maximizer can change with m (6,7,7,6,6); one cannot simply select the longest core. Atlas height-volume-envelope, fixed-fiber-ledger, coherence-vs-cost consulted.

No Sierpinski minimality or Gilbreath proof.
