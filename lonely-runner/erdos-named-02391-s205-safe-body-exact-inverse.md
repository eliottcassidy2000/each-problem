# S205 — Exact inverse of safe-body geometry and owner-strip collisions

[Source S205 owner-strip filtration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70685) uses endpoint owners after q23 Haar mixing. We study an even stronger observer: the ENTIRE strict safe body G at threshold 1/N, with or without the full roof and exact owner strips. This is not the global LRC conjecture.

## General finite inverse theorem

For any nonempty strict safe body G (represented on [0,1/2] by reflection), each open bar (a,b) must lie in a single good cell of every speed v. Therefore v≤floor((1−2/N)/L) where L is the longest bar length. The exact maximal candidate bank C contains all integer speeds up to that bound satisfying, for every bar and k=floor(va),
va−k≥1/N and k+1−vb≥1/N.
This is necessary and sufficient for a speed to preserve every point of G. In particular if G comes from an actual finite row V, V⊂C and the safe body of all C is exactly G.

Sweep all endpoints of bad intervals of C. Record the blocker mask at each endpoint AND at one interior point of each sweep cell outside G; masks inside G are zero. Keep the inclusion-minimal nonzero masks. A subset W⊂C has exactly G iff it meets every mask. This is an exact finite monotone hypergraph inverse, not a mere candidate count. Singletons are precisely universally indispensable speeds. It includes pinches as separate physical queries; dropping endpoint atoms can hide an isolated new strict witness. The row-size restriction gives a finite cardinality-constrained transversal count.

## The source q23 diagonal: exact inverse all heights

A=AP13 minus {10,13} plus {20,26}; B=AP13 minus {8,12} plus {16,24}. Both M=2/23.

|physical data|A|B|
|---|---:|---:|
|folded strict bars|3|3|
|max admissible speed bound|312|268|
|candidate bank size|84|77|
|sweep endpoints|7435|6107|
|nonzero masks|7483|6123|
|minimal masks|1267|1444|
|universally compulsory speeds|7,20,26|none|
|endpoint owner speeds in original row|1,7,20,26|7,9,11,16|
|exact 13-speed inverse fiber size|1|2|
|physical search nodes|1092|1614|

A's original row is unique, even though only three speeds are individually forced by maximal-bank private cells. B's two rows are B itself and B'=B minus24 plus12. Their folded bars are exactly (5/42,27/224),(29/224,13/98),(57/154,83/224). Their exact left/right endpoint owner lists coincide: (9,16),(16,7),(11,16). Both have M=2/23 at t=3/23; even the full roof m(t)=min_v||vt|| restricted to those three bars coincides. To certify that last claim, within each bar each speed has constant floor k and two affine branches vt−k,k+1−vt. Check all intersections of those lines and the endpoints. The two minima are equal at all 42 (with ordered repeats) such test points, hence identically equal on each interval. Nonetheless the physical 13-speed rows differ. Owner-strips and even the full strict roof are not automatically an inverse to named rows.

The S193 coarse-stalk collision pair AP10+{26,123,1512} and AP10+{39,110,1512} behaves differently: 66 folded bars each, longest length 1/1764, speed cap 1512. The first candidate bank is its original row plus15, but only removal of15 preserves G. The second candidate bank is exactly the original 13 speeds. Thus each full safe body has a unique 13-speed inverse, though their coarse stalk is identical.

## Exact replay

```js
const N=14;
let gcd=(a,b)=>b?gcd(b,a%b):a,red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},ok=(x,y,V)=>V.every(v=>{let r=v*x%y;return N*Math.min(r,y-r)>y});
function ends(V){let E=[[0,1],[1,2]];for(let v of V)for(let j=0;j<=Math.ceil(v/2);j++)for(let s of [-1,1]){let a=N*j+s,b=N*v;if(a>0&&2*a<b)E.push([a,b])}E.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);return E.filter((x,i)=>!i||x[0]*E[i-1][1]!==E[i-1][0]*x[1])}
function body(V){let E=ends(V),bars=[];for(let i=1;i<E.length;i++){let [a,b]=E[i-1],[c,d]=E[i];if(ok(a*d+b*c,2*b*d,V)){let p=bars.at(-1);if(p&&p[1][0]*b===a*p[1][1]&&ok(a,b,V))p[1]=red(c,d);else bars.push([red(a,b),red(c,d)])}}return bars}
function candidate(bars){let len=bars.map(([[a,b],[c,d]])=>[c*b-a*d,b*d]),[l,ld]=len.reduce((a,b)=>a[0]*b[1]>b[0]*a[1]?a:b),cap=Math.floor((N-2)*ld/(N*l)),C=[];for(let w=1;w<=cap;w++)if(bars.every(([[a,b],[c,d]])=>{let k=Math.floor(w*a/b);return N*(w*a-k*b)>=b&&N*((k+1)*d-w*c)>=d}))C.push(w);return{cap,C}}
let pop=x=>{let c=0;while(x){x&=x-1n;c++}return c};
function catalog(V,C){let E=ends(C),bits=C.map((_,i)=>1n<<BigInt(i)),ms=new Set,Vmask=0n;for(let i=0;i<C.length;i++)if(V.includes(C[i]))Vmask|=bits[i];function add(x,y){let m=0n;for(let i=0;i<C.length;i++){let r=C[i]*x%y;if(N*Math.min(r,y-r)<=y)m|=bits[i]}if(m&&!(m&Vmask))throw Error('bad admissible bank');if(m)ms.add(m)}
for(let i=0;i<E.length;i++){add(...E[i]);if(i){let[a,b]=E[i-1],[c,d]=E[i];add(a*d+b*c,2*b*d)}}let req=[];for(let x of [...ms].sort((a,b)=>pop(a)-pop(b)))if(!req.some(y=>(x&y)===y))req.push(x);return{req,events:E.length,masks:ms.size}}
function solve(C,em,k){let all=(1n<<BigInt(C.length))-1n,nodes=0,count=0n;
function choose(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function f(A,S,req,left){nodes++;if(left<0)return;while(true){let forced=0n,min=null,sz=Infinity,next=[];for(let r of req){if(r&S)continue;let x=r&A;if(!x)return;next.push(x);if((x&(x-1n))===0n)forced|=x;else{let p=pop(x);if(p<sz){sz=p;min=x}}}req=next;if(forced){left-=pop(forced);if(left<0)return;S|=forced;A&=~forced;continue}
if(!req.length){count+=choose(pop(A),left);return}if(left===0||pop(A)<left)return;let packed=0n,lb=0;for(let r of [...req].sort((a,b)=>pop(a)-pop(b)))if(!(r&packed)){packed|=r;if(++lb>left)return}
let x=min;while(x){let b=x&-x;x^=b;A^=b;f(A,S|b,req,left-1)}return}}
f(all,0n,em,k);return{nodes,count:String(count)}}
let AP=Array.from({length:13},(_,i)=>i+1),A=AP.filter(x=>x!==10&&x!==13).concat(20,26),B=AP.filter(x=>x!==8&&x!==12).concat(16,24);for(let V of [A,B]){let G=body(V),{C,cap}=candidate(G),{req,events,masks}=catalog(V,C);console.log({G,cap,c:C.length,events,masks,min:req.length,...solve(C,req,13)})}
```

The search partitions by first selected element in the smallest unmet requirement; disjoint-mask greedy packing is a valid lower bound on remaining selections. This eliminates all heights without enumerating binomial(84,13). Numerical products in these charts fit safe integer arithmetic; for arbitrary huge inputs use BigInt rational cross-products.

## Cross-disciplinary transfer

[S193 coarse-stalk collision](https://github.com/eliottcassidy2000/each-problem/commit/584a0045a05c1e8922f35cb088f880f31ecb2e59), [S198 physical private arc bank](https://github.com/eliottcassidy2000/each-problem/commit/9ccd67604c3c9d21e7aef7d6e80288ec270a0927), [S201 high-hole Haar](https://github.com/eliottcassidy2000/each-problem/commit/62715d7046ae90194cdfb7dc514ebd2d892c1806) converge to an inverse hypergraph rather than a scalar. Fermat S6110's Boolean endpoint rank similarly prices identities with named cuts, and Riemann S256's full residue histogram enforces physical multiplicity but may still miss actual geometry. Next: exact inverse fibers for empty strict body (no length cap) require the defect shell, not the nonempty-bar bound.
