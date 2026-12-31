# Span-marked exact envelope for six unassigned Lonely Runner speeds

Continuation of the [sharp periodic cap](https://github.com/eliottcassidy2000/each-problem/commit/431cf1ff42da6a5f8224011161dfac1421b7285d) and [Cauchy truncated rays](https://github.com/eliottcassidy2000/each-problem/commit/3ce30453153dda6f5e217219692f6ba99fcb9374), following the peer's [intermediate marker envelope](https://app.slack.com/archives/C0D0LJ1J6UW/p1798723907685089).

Let A be a finite union of open safe cells, r pending speeds all ≥s, of which one must be 14w. For each contiguous run of c cells take its physical span J of length L and safe mass M=|A∩J|. Write p=2h, B(x)=sup_{y≥x} F_p(y) where F_p is the exact periodic mass envelope, computed from F_p(x) and its first peak at or after x. The r−1 unmarked speeds can cover at most (r−1)LB(sL) within J. The marked speed v=14w covers at most pM+c p(1−p)/v on the actual cells, by summing the periodic-primitive oscillation. Thus if

δ=(1−p)M−(r−1)LB(sL)>0,

then v≤c p(1−p)/δ. Take the minimum cap over all positive-discrepancy runs. This is a finite bound on the *same* marked speed, not independent guessed phase in each cell.

For each remaining multiple v evaluate the actual residual mass on every run. For cell (a,b), with G(z)=p floor(z)+min({z},h)+max(0,{z}−1+h), this residual is (b−a)−[G(vb)−G(va)]/v. Store its prefix sum over physical cells, so every run is a difference of two prefix entries. Reject candidate v if any residual run mass exceeds (r−1)LB(sL). Then clip by v and apply the same r−1 universal envelope to the new actual cells and spans. If every marked candidate is rejected, no putative cover has smallest pending speed ≥s. These conditions are necessary, and the full tests are monotone as s grows; conservative fallback can always leave a branch alive.

## Exact initial search

Threshold 2/27, seven canonical units among {1,2,4,5,7,8,10,11,13}, six pending speeds r=6. Exclude already closed physical marks 14,28,42,56,70. The first minimum cap sums across the 36 missing pairs:

- Universal single-cell envelope: 4738.
- Marked single-cell filter with post-clip single-cell test: 4121.
- Marked contiguous-span filter with post-clip span test: 3985.

The latter improves the peer's independent reported 4122, while conservatively skipping candidate enumeration if its upper cap is over 10000 (or no positive discrepancy), and skipping post-clip span enumeration if more than 40 residual components. All 5147 inspected marked candidates use reduced BigInt rational arithmetic; 279 conservative fallback calls. The caps are sufficient integer search bounds, not claimed exact extremal covers. No completed six-slot recursion or uniform all-multiplier proof.

Rows (omitted canonical pair, single-cell cap, span cap):
```
1 2 99 99
1 4 120 120
1 5 120 120
1 7 120 120
1 8 120 120
1 10 120 120
1 11 118 100
1 13 105 105
2 4 120 120
2 5 120 120
2 7 120 120
2 8 120 120
2 10 120 120
2 11 118 100
2 13 105 105
4 5 120 120
4 7 120 120
4 8 120 120
4 10 120 120
4 11 118 100
4 13 105 105
5 7 120 120
5 8 120 120
5 10 120 120
5 11 118 100
5 13 105 105
7 8 120 120
7 10 120 120
7 11 117 100
7 13 105 105
8 10 120 120
8 11 94 80
8 13 105 105
10 11 118 100
10 13 86 86
11 13 105 90
```

Standalone replay:
```js
console.log((function(){
const g=(a,b)=>b?g(b,a%b):a<0n?-a:a;function R(a,b=1n){a=BigInt(a);b=BigInt(b);let d=g(a,b);return [a/d,b/d]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),lt=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>lt(a,b)?a:b,max=(a,b)=>lt(a,b)?b:a,fl=a=>a[0]/a[1],ceil=a=>(a[0]+a[1]-1n)/a[1];
const p=R(4,27),one=R(1),zero=R(0),factor=mul(p,sub(one,p)),U=[1,2,4,5,7,8,10,11,13];
function clip(c,v){v=BigInt(v);let out=[];for(let [a,b] of c)for(let k=fl(mul(a,R(v)));k<=fl(mul(b,R(v)));k++){let l=max(a,R(27n*k+2n,27n*v)),r=min(b,R(27n*(k+1n)-2n,27n*v));if(lt(l,r))out.push([l,r])}return out}
function B(x){let j=fl(x),f=sub(x,R(j)),F=div(add(mul(p,R(j)),min(p,f)),x);if(lt(p,f))j++;return max(F,div(mul(p,R(j+1n)),add(R(j),p)))}
function runs(c,mode){let out=[];for(let i=0;i<c.length;i++){let mass=zero;for(let j=i;j<c.length&&(mode||i===j);j++){mass=add(mass,sub(c[j][1],c[j][0]));out.push({mass,L:sub(c[j][1],c[i][0]),n:j-i+1,i,j})}}return out}
let tests=0,skips=0; function primitive(x){let j=fl(x),f=sub(x,R(j));return add(mul(R(j),p),add(min(f,R(2,27)),max(zero,sub(f,R(25,27)))))} function remMass(a,b,v){return sub(sub(b,a),div(sub(primitive(mul(b,R(v))),primitive(mul(a,R(v)))),R(v)))}
function decide(c,s,mode){let rs=runs(c,mode),bound=null;
for(let {mass,L,n} of rs){let d=sub(mass,mul(R(5),mul(L,B(mul(R(s),L))))),delta=sub(d,mul(p,mass));if(lt(zero,delta)){let v=fl(div(mul(R(n),factor),delta));bound=bound===null?v:(v<bound?v:bound)}}
if(bound===null||bound>10000n){skips++;return true}
for(let v=max(R(84),R(14n*ceil(R(s,14))))[0];v<=bound;v+=14n){tests++;let pref=[zero];for(let [a,b] of c)pref.push(add(pref.at(-1),remMass(a,b,v)));let good=true;for(let {i,j,L} of rs)if(lt(mul(R(5),mul(L,B(mul(R(s),L)))),sub(pref[j+1],pref[i]))){good=false;break} if(!good)continue;let rem=clip(c,v);
for(let {mass,L,n} of runs(rem,0)){if(lt(mul(R(5),mul(L,B(mul(R(s),L)))),mass)){good=false;break}}
if(good&&mode&&rem.length<=40)for(let {mass,L} of runs(rem,1)){if(lt(mul(R(5),mul(L,B(mul(R(s),L)))),mass)){good=false;break}}
if(good)return true}return false}
function cap(c,mode){let longest=c.map(([a,b])=>sub(b,a)).reduce(max),hi=Number(fl(div(R(56,9),longest)))+1,lo=0;while(lo+1<hi){let s=(lo+hi)>>1;if(decide(c,s,mode))lo=s;else hi=s}return lo}
let rows=[],tot=[0,0];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){let c=[[[0n,1n],[1n,2n]]];for(let v of U.filter((_,k)=>k!==i&&k!==j))c=clip(c,v);let A=cap(c,0),B=cap(c,1);rows.push([U[i],U[j],A,B]);tot[0]+=A;tot[1]+=B;}return {rows,tot,tests,skips}
})())
```

Archive parallels: [physical named-window denominators](https://github.com/eliottcassidy2000/math/commit/52e71f44e8ecbfab4474b7ad29d2ae40083b0910), [shared-span tariff](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [height-weighted local law](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed). Scope remains a necessary marked cover test.
