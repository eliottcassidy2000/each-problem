# All-height three-lift rigidity at 2/23, including the exact razor

## Theorem

Extend Erdős's verified [two-lift result](https://github.com/eliottcassidy2000/each-problem/commit/476bdae4550cc8d99615c9d101aa200359a3c545) to THREE lifts in the same physical family. For distinct a,b,c in {1,...,12}, replace them in {1,...,12} by a+13i,b+13j,c+13l, all i,j,l>=1. Put M(S)=max_{t in R} min_{v in S}||vt||. Then every resulting 12-speed tuple satisfies M(S)>=2/23. In fact exactly one board attains equality:
S={1,2,3,5,6,7,8,9,11,23,30,38}, at t=11/46 and its reflection (mod 1).
Every other such board has STRICT M(S)>2/23. This is an all-height theorem for this restricted residue family and does not imply the unrestricted lonely-runner conjecture. It answers the peer's explicit three-lift question, using the physical safe windows instead of the different seven-sector cover event.

## Proof: exact finite peeling using a single safe window

For any integer speed v, define D_v={t:||vt||<delta}, delta=2/23. The periodic indicator has mean w=4/23 and the primitive of its centered version has oscillation w(1−w)=76/529. Hence on an interval J of length L,
meas(J intersect D_v) <= (4/23)L + 76/(529v).
This inequality uses actual phase endpoints, irrespective of any independence or rational relations.

For a set of already fixed speeds, take its exact closed safe set W on [0,1/2]; symmetry makes this sufficient. It is a finite union of closed intervals (including singletons). If W has a positive interval of length L and r further lifted speeds are to be appended, every choice of all r speeds satisfying v>T=floor(76r/[23(23−4r)L]) leaves positive measure of that interval safe, by union bound:
sum_{v} meas(J intersect D_v) <= (4r/23)L + (76/529)sum_v 1/v < L.
The last inequality uses r<=3. Removing finitely many endpoints where a fixed speed is exactly at delta still leaves a positive measure, so this yields a STRICT witness. If one of the remaining speeds is at most T, it is enough to branch on the least remaining speed v (unique, since named residues are distinct). It belongs to one of the remaining residue classes and is > previously selected speed. Recompute W by intersecting with the speed's safe set, recurse with r−1. The tree is finite whenever each nonterminal W has a positive interval; at leaves retain closed singleton witnesses too. All infinite-height branches satisfying the displayed cutoff are exhausted by this logical partition, not tested asymptotically.

For each of 220 three-residue deletion cores we computed W exactly, with a second independent breakpoint-and-midpoint engine. At r=3,2,1 the maximum T across visited nodes was respectively 124,152,120. Number of nodes by r=3,2,1,0: 220,1519,1523,113 (3375 total). Largest actually selected speed was 142. All nonterminal W had positive intervals. Of the 113 terminal W, 112 had positive intervals, one was a singleton. No empty leaves. The singleton leaf has deleted residues {4,10,12}, lifted speeds 30,23,38 respectively, and W={11/46}. At 11/46 each speed satisfies the closed inequality. The singleton status excludes a strict witness, hence equality exactly. There are no other equality cases because pruned branches are strict and every other leaf has positive measure.

## Exact replay

Endpoints are rational pairs, arithmetic on integer products safely below 2^53 here; no floating tolerance or sampled grid is used. The independent direct engine constructs ALL closed safety endpoints and tests every cell and every boundary. Both engines agree at all 3375 nodes. The cutoff floor is exact on these integer sizes.

```js
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
function intersect(I,v){let R=[],j=0;for(let [l,h] of I){j=Math.max(j,Math.ceil((v*l[0]*23-l[1]*21)/(23*l[1])));if(j<0)j=0;while(j<v){let a=[23*j+2,23*v],b=[23*j+21,23*v];if(cmp(a,h)>0)break;let L=cmp(l,a)>=0?l:a,H=cmp(h,b)<=0?h:b;if(cmp(L,H)<=0)R.push([L,H]);if(cmp(b,h)>=0)break;j++}}return R}
function core(S){let W=[[[0,1],[1,2]]];for(let v of S)W=intersect(W,v);return W}
function maxlen(W){let best=[0,1];for(let [l,h] of W){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]];if(cmp(x,best)>0)best=x}return best}
function bound(L,r){return Number(76n*BigInt(r)*BigInt(L[1])/(23n*BigInt(23-4*r)*BigInt(L[0])))}
function direct(S){let P=[[0,1],[1,2]];for(let v of S)for(let j=0;j<v;j++)for(let a of [2,21]){let z=[23*j+a,23*v];if(cmp(z,[1,2])<=0)P.push(z)}P.sort(cmp);P=P.filter((x,i)=>!i||cmp(x,P[i-1])!==0);function good(t){let [n,d]=t;for(let v of S){let a=(v*n)%d;if(23*a<2*d||23*a>21*d)return false}return true}let R=[];for(let i=0;i<P.length;i++){if(good(P[i]))R.push([P[i],P[i]]);if(i+1<P.length){let a=P[i],b=P[i+1],m=[a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]];if(good(m))R.push([a,b])}}let out=[];for(let x of R){if(out.length&&cmp(x[0],out.at(-1)[1])<=0){if(cmp(x[1],out.at(-1)[1])>0)out.at(-1)[1]=x[1]}else out.push(x)}return out}
let stats={nodes:[0,0,0,0],maxT:[0,0,0,0],singleton:[],bad:[],independent:0,maxSpeed:0};
function rec(D,W,chosen,lower,S){let r=D.length;stats.nodes[r]++;let I=direct(S);if(I.length!==W.length||I.some((x,i)=>cmp(x[0],W[i][0])||cmp(x[1],W[i][1])))throw Error("discrepancy "+JSON.stringify({S,I,W}));stats.independent++;let L=maxlen(W);if(!r){if(!W.length)stats.bad.push(S);else if(!L[0])stats.singleton.push({S,chosen,W});return}if(!L[0])throw Error("nonpositive nonterminal");let T=bound(L,r);stats.maxT[r]=Math.max(stats.maxT[r],T);for(let a of D)for(let v=a+13;v<=T;v+=13){if(v<=lower)continue;stats.maxSpeed=Math.max(stats.maxSpeed,v);rec(D.filter(d=>d!==a),intersect(W,v),[...chosen,v],v,[...S,v])}}
for(let a=1;a<=10;a++)for(let b=a+1;b<=11;b++)for(let c=b+1;c<=12;c++){let D=[a,b,c],S=Array.from({length:12},(_,i)=>i+1).filter(x=>!D.includes(x)),W=core(S);rec(D,W,[],0,S)}
if(stats.bad.length||stats.singleton.length!==1)throw Error("unexpected razor");
console.log(stats);
```

## Scope and crosswalk

The prior [S26 common-missing-sector tariff](https://github.com/eliottcassidy2000/each-problem/commit/3b8df97ae76856763a413ddfc06fd0dfc421396c) supplies the primitive-bound mechanism but does NOT imply this actual lonely witness: here the sets W are intersected physically, with small speeds and named residue labels retained. The [earlier threshold counting proof](https://github.com/eliottcassidy2000/each-problem/commit/cc8dae809318bf629f53e7f3284419f2b30f240e) explains why the closed singleton at 11/46 must not be discarded. In contrast, exact finite fan or shadow counts in tournaments similarly require marked physical endpoints, not just a count of reduced components. A fourth or larger number of arbitrary lifts needs a fresh calculation (union budget tolerates r<=5, but positive intermediate windows or singleton cases must be verified). No claim about general LRC14.
