# S593 exact folded-budget classifier for bounded bases and arbitrary multiple-board speed

30 December 2026. Independent exhaustive experiment across n=6,8,10,12,14. It certifies an infinite-height sector (one arbitrary multiple of n) by an exact finite folded-width cutoff, not the general Lonely Runner conjecture.

**Theorem.** For n∈{6,8,10,12,14}, choose any (n−2)-subset V of {1,...,n+9} excluding multiples of n, and append any speed nw, w a positive integer. Then M(V∪{nw})>1/n, except the following three doubled arithmetic progressions, where M=1/n:

- n=6, V={2,4,8,10}, nw=6;
- n=8, V={2,4,6,10,12,14}, nw=8;
- n=10, V={2,4,6,8,12,14,16,18}, nw=10.

In particular every primitive bank (gcd of all n−1 speeds equal to one) in the stated family has a strictly good time. No restriction on w was used other than the proved finite cover cutoff below.

## 1. Exact folding and cutoff

Let theta=1/n, G be the open set on the unit circle where every base speed has distance strictly greater than theta. The final speed nw is invariant under shifts t→t+1/n, so write P for G folded onto the circle of circumference1/n. The final speed's closed bad set on this circle has total measure2/n² and consists of w closed arcs of equal length2/(n²w), separated by positive gaps.

Thus if the folded mass exceeds2/n², the final speed cannot cover P for **any** w. If the closure of P contains a connected component of length ell>0, then a cover by that last speed requires ell≤2/(n²w): it must lie within one connected closed bad arc. This gives a finite upper bound on w even when folded mass is small.

Use common integer grid Q=n·lcm(all permitted base speeds), and l=Q/n. Every base-safe endpoint (nj+1)/(nv) or (nj+n−1)/(nv) lies on this grid. Intersections of open intervals keep a<b, excluding isolated equality times. Folding in grid units means reduction modulo l. Since the final bad set is closed, it covers P iff it covers the closure of P. It is therefore exact to merge adjacent folded intervals that only touch at endpoints; for mass they have the same measure. Likewise merge first/last portions across the circular seam, representing the joined component on an unwrapped interval [a,b] with possible negative a.

In grid units, for each circular component of closure-width b−a, the width cutoff is

    w ≤ floor(2l/[n max_component_width]).

A fixed component [a,b] lies in one lifted closed bad arc iff there is an integer center j so that

    ceil((nw b−l)/(n l)) ≤ floor((nw a+l)/(n l)).

Indeed phase is w x/l at grid coordinate x, and the allowable arc around center j is |w x/l−j|≤1/n. The full component fits exactly when its ordered endpoints satisfy that inequality. This applies equally across the seam with negative a. Testing all components is necessary and sufficient for a cover, and w above the width cutoff is impossible. Thus no height assumption on the added speed is used.

## 2. Exact census

All bases have nonempty open G.

| n | permitted pool size | bases | folded mass >2/n² | folded mass ≤2/n² | strict underfold | equal fold | tested w | actual covers |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|6|13|715|708|7|6|1|12|1|
|8|15|5005|4999|6|6|0|11|1|
|10|18|43758|43756|2|2|0|3|1|
|12|20|184756|184756|0|0|0|0|0|
|14|22|646646|646641|5|5|0|16|0|
|total||880880|880860|20|19|1|42|3|

The only covers are those three doubled APs with w=1 and gcd2, hence not primitive. A scaled AP of n−1 speeds has maximin exactly1/n by the n-point pigeonhole bound and a direct equality time. For every non-cover row, some folded strict base-safe point is outside the closed last-runner bad set, so a literal lift gives a strictly good time. No unresolved case is inferred from a numerical grid miss: all endpoint operations are exact.

## 3. Complete residual bank and standalone replay

Below is the entire underfold bank, in the common grid units used for exact clipping. The fields mass,width are the folded mass and largest circular component width in integer units. Q and l per n appear in the executable output. The last column W is the exact largest integer w to test.

| n | base V | mass | width | W |
|---:|---|---:|---:|---:|
|6|1,2,3,5|120120|120120|1|
|6|1,3,4,5|108108|54054|2|
|6|1,4,5,9|100100|50050|2|
|6|1,9,10,11|118664|40040|3|
|6|2,4,8,10|90090|90090|1|
|6|2,5,7,9|115544|51480|2|
|6|2,8,10,14|84942|72072|1|
|8|1,2,3,4,5,7|700128|350064|2|
|8|1,2,3,5,7,12|714714|357357|2|
|8|1,3,4,5,7,11|616590|238680|3|
|8|1,3,4,5,7,13|740520|370260|2|
|8|1,4,5,6,7,11|576810|437580|1|
|8|2,4,6,10,12,14|612612|612612|1|
|10|1,2,3,5,6,7,8,9|41570100|20785050|2|
|10|2,4,6,8,12,14,16,18|38798760|38798760|1|
|14|1,2,3,4,5,6,7,8,9,10,11,13|611911872|305955936|2|
|14|1,2,3,4,5,6,7,8,9,11,13,20|611911872|305955936|2|
|14|1,2,3,4,5,7,8,9,10,11,12,13|611555280|202811700|3|
|14|1,2,3,4,5,7,8,9,11,12,13,20|688044264|202811700|3|
|14|1,3,4,7,10,11,13,16,17,18,19,23|737937970|121136400|6|

The common grid is at most Q=74959204320 for n14 (l=5354228880). All endpoint and folding arithmetic is exact Number integer arithmetic safely below2^53; all potentially large products in the center inequalities use BigInt and exact signed floor/ceil. Subsets use a shared DFS intersection tree, not probability sampling; all choose-counts are checked.

```js
function run(n){
 const pool=Array.from({length:n+9},(_,i)=>i+1).filter(v=>v%n);
 function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
 let l=pool.reduce((u,v)=>u/gcd(u,v)*v,1),Q=n*l;
 if(!Number.isSafeInteger(Q))throw Error("grid");
 const safe=new Map();
 for(let v of pool){let q=Q/(n*v);if(!Number.isSafeInteger(q))throw Error("factor");let A=[];for(let j=0;j<v;j++)A.push([(n*j+1)*q,(n*j+n-1)*q]);safe.set(v,A)}
 function intersect(A,B){let C=[],i=0,j=0;while(i<A.length&&j<B.length){let a=Math.max(A[i][0],B[j][0]),b=Math.min(A[i][1],B[j][1]);if(a<b)C.push([a,b]);let x=A[i][1],y=B[j][1];if(x<=y)i++;if(x>=y)j++;}return C}
 function fold(A){let B=[];for(let [a,b]of A){if(b-a>=l)return [[0,l]];let r=a%l,z=r+(b-a);if(z<=l)B.push([r,z]);else B.push([r,l],[0,z-l])}B.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let C=[];for(let z of B){let p=C.at(-1);if(p&&z[0]<=p[1])p[1]=Math.max(p[1],z[1]);else C.push(z.slice())}return C}
 function floor(a,b){let q=a/b,r=a%b;return r<0n?q-1n:q}
 function ceil(a,b){return -floor(-a,b)}
 const results={n,pool:pool.length,Q,l,total:0,empty:0,large:0,under:0,eq:0,underStrict:0,wTest:0,maxW:0,maxWbase:null,covers:[],underBases:[]};
 function check(A,V,g){results.total++;if(!A.length){results.empty++;results.underBases.push({V,empty:true});return}
 let P=fold(A),mass=P.reduce((s,[a,b])=>s+b-a,0);if(n*mass>2*l){results.large++;return}
 results.under++;if(n*mass===2*l)results.eq++;else results.underStrict++;
 if(P.length>1&&P[0][0]===0&&P.at(-1)[1]===l){let a=P.pop()[0]-l,b=P.shift()[1];P.unshift([a,b])}
 let width=Math.max(...P.map(([a,b])=>b-a)),wb=BigInt(2*l)/(BigInt(n)*BigInt(width));
 if(wb>BigInt(Number.MAX_SAFE_INTEGER))throw Error("w range");let W=Number(wb);if(W>results.maxW){results.maxW=W;results.maxWbase=V}
 results.underBases.push({V,mass,width,W});
 const ll=BigInt(l),nn=BigInt(n),den=nn*ll;
 const pieces=P.map(([a,b])=>[BigInt(a),BigInt(b)]);
 for(let w=1;w<=W;w++){results.wTest++;let ww=nn*BigInt(w);if(pieces.every(([a,b])=>ceil(ww*b-ll,den)<=floor(ww*a+ll,den))){let vv=n*w;results.covers.push({V,w,v:vv,gcd:gcd(g,vv),primitive:gcd(g,vv)===1,mass,width})}}
 }
 function rec(i,V,A,g){let left=n-2-V.length;if(!left){check(A,V,g);return}for(let j=i;j<=pool.length-left;j++){let v=pool[j];rec(j+1,[...V,v],intersect(A,safe.get(v)),gcd(g,v))}}
 rec(0,[],[[0,Q]],0);
 return results
}
let all=[];
for(let n of [6,8,10,12,14]){
 let r=run(n);all.push(r);console.log(r);
}
const want=[[715,708,7,1,12,1],[5005,4999,6,0,11,1],
[43758,43756,2,0,3,1],[184756,184756,0,0,0,0],
[646646,646641,5,0,16,0]];
if(JSON.stringify(all.map(r=>[r.total,r.large,r.under,r.eq,r.wTest,r.covers.length]))!==JSON.stringify(want)
 ||all.some(r=>r.empty||r.covers.some(c=>c.primitive||c.w!==1||c.gcd!==2)))
 throw Error("fold census");
```

The complete run passed. The no-primitive-cover conclusion concerns precisely bounded base speeds ≤n+9 and one unrestricted speed multiple of n. It does not show that every primitive bank at arbitrary base heights has positive folded mass or fails the cover test, and does not solve the general lonely runner problem.
