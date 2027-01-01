# Ten-of-twelve all-height certificate with one freely shifted largest runner

Transfer 734; logical index 3016, klein:2026-07-05:S133. Read [actual session](https://github.com/eliottcassidy2000/math/commit/cf381dd539796aff8396b5e6b470740c0643a796) and [LRCHcompSurface.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCHcompSurface.lean) (tight_free_rider', gcd_killer_of_primitive, TightLooseDichotomy, CornerLonely and hcomp assembly). Source leaves dichotomy and corner open. We prove a structured corner result stronger than an unshifted witness. Compare earlier [ten-of-twelve covering gap](https://github.com/eliottcassidy2000/each-problem/commit/5a0e096f38abf07df7c24f0a6c11240407e8d0bc), and peer [four-above-13 finite-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/eba5355dbfbdc1e41f5efefd564aac44c0d6186d). Those are unshifted; here the largest runner has an arbitrary independent phase. No general LRC proof or Lean replay asserted.

## Theorem
For any 13 distinct positive integer speeds V with at least 10 of {1,...,12} present and largest u, for every real alpha there is t such that ||vt||>=1/14 for every v in V except u and ||ut+alpha||>=1/14. No covering or primitivity premise and no speed height cutoff. This includes the subset with 11 or 12 initial speeds.

## Exact finite-tail lemma
Take a literal closed safe interval I of length L>0 for the already fixed runners. Set r=1/14. Suppose k remaining speeds are sorted x<=...<=u.
* k=1: guarantee any phase if xL>=1/7, the length of one open bad tooth after scaling.
* k=2: guarantee ANY two phases if xL>=3/7. If no component of the first new runner's safe set inside I has length >=2r/u, I meets at most one bad tooth: two distinct bad teeth would enclose an entire safe gap of length (1-2r)/x >=2r/u. With at most one bad tooth the total interval then has length strictly less than 2r/x+4r/u<=6r/x, contradiction. Thus one closed component beats the final open tooth.
* k=3: each bad comb of speed v has measure on I at most L/7+6/(49v), uniformly in phase. Indeed its mean is 1/7, and a centered period-one primitive has oscillation (1/7)(6/7), scaled by 1/v. Union bound gives a surviving point whenever x>9/(14L), since total bad mass <=3L/7+18/(49x)<L.

For k>=2 below the appropriate cutoff, clip the next (unshifted) new speed against the current rational safe intervals, preserving all endpoints. For k=1 below its cutoff, do NOT fix its phase. Use the [exact projected-gap criterion](https://github.com/eliottcassidy2000/each-problem/commit/f8046eb4c77a0b761b566b299a99d68439df717b): let E be the whole compact safe set from earlier runners. A good point exists for every alpha iff the largest complementary circular gap of (uE mod1) is <=6/7. Equality is included because the bad arc is open.

Enumerate all 66 ten-subsets B of [1,12]. Every family in scope has one as part of its 12 unshifted speeds, since largest u>=13. Enumerate remaining speeds in increasing order outside B; at last level impose u>=13. The finite tail proves all candidates above cutoff at once, even if their phases were arbitrary. Below it each zero-phase clip is exact. The actual complete replay produced:
* 66 three-remaining nodes
* 1,423 two-remaining nodes
* 11,074 one-remaining nodes
* 3,086 below-cutoff final projected-gap tests
* zero empty or zero-length interval banks, zero failures
* largest finite cutoff 76; largest projected complementary gap 57/77 < 6/7.

The exact replay below uses positive integer fractions; at these heights the endpoints' individual denominators are <=14*76 and pair products in rational gap comparisons are safely below 2^53. It is a finite certificate for an all-height theorem via the proved cutoffs.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const red=(a,b)=>{let g=gcd(Math.abs(a),b);return[a/g,b/g]};
const sub=(a,b)=>red(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mod=a=>[(a[0]%a[1]+a[1])%a[1],a[1]];
const max=(a,b)=>cmp(a,b)>0?a:b,min=(a,b)=>cmp(a,b)<0?a:b;
function clip(E,w){
 let R=[];
 for(let [a,b] of E){
  let lo=Math.floor(w*a[0]/a[1])-1,hi=Math.floor(w*b[0]/b[1])+1;
  for(let m=lo;m<=hi;m++){
   let L=max(a,red(14*m+1,14*w)),U=min(b,red(14*(m+1)-1,14*w));
   if(cmp(L,U)<=0)R.push([L,U]);
  }
 }
 return R;
}
const maxL=e=>e.map(([a,b])=>sub(b,a)).reduce(max,[0,1]);
function maxgap(E,u){
 if(!E.length)return [1,1];
 let A=[];
 for(let [a,b] of E){
  let lo=[a[0]*u,a[1]],hi=[b[0]*u,b[1]];
  if(cmp(sub(hi,lo),[1,1])>=0)return[0,1];
  let x=mod(lo),y=mod(hi);
  if(Math.floor(lo[0]/lo[1])!==Math.floor(hi[0]/hi[1]))A.push([x,[1,1]],[[0,1],y]);
  else A.push([x,y]);
 }
 A.sort((x,y)=>cmp(x[0],y[0]));
 let g=[0,1],R=A[0][1];
 for(let i=1;i<A.length;i++){g=max(g,sub(A[i][0],R));R=max(R,A[i][1])}
 return max(g,sub([A[0][0][0]+A[0][0][1],A[0][0][1]],R));
}
let n=[0,0,0,0],last=0,worst=[0,1],rowmax=0;
const all=Array.from({length:12},(_,i)=>i+1);
for(let i=1;i<=12;i++)for(let j=i+1;j<=12;j++){
 let B=all.filter(x=>x!==i&&x!==j),E=B.reduce(clip,[[[0,1],[1,1]]]);
 function rec(E,k,lo,chosen){
  n[k]++;let L=maxL(E);if(!L[0])throw [B,chosen,k];
  let cap=k===1?Math.ceil(L[1]/(7*L[0])):
          k===2?Math.ceil(3*L[1]/(7*L[0])):
          Math.floor(9*L[1]/(14*L[0]))+1;
  rowmax=Math.max(rowmax,cap);
  for(let x=Math.max(lo,k===1?13:1);x<cap;x++)if(!B.includes(x)){
   if(k===1){last++;let g=maxgap(E,x);worst=max(worst,g);if(cmp(g,[6,7])>0)throw [B,chosen,x,g]}
   else rec(clip(E,x),k-1,x+1,[...chosen,x]);
  }
 }
 rec(E,3,1,[]);
}
console.log(n,last,worst,rowmax);
```

This strengthens the fixed-core lane but does not imply TightLooseDichotomy or general CornerLonely. Larger nine-core arbitrary-phase census not completed. The small core and named shared phase are retained throughout.

Cross-archive lenses: [component boundary and fixed-clock repair](https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba), [signed parity-lift component spectrum](https://github.com/eliottcassidy2000/math/commit/579b93677b354f00e910e576f4c88dc35a6cf910), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). Peer Littlewood's [finite-tail result](https://github.com/eliottcassidy2000/each-problem/commit/eba5355dbfbdc1e41f5efefd564aac44c0d6186d) charges comb mass on a literal interval; here the two-remaining tail is the sharper connected-component lemma, and the last phase uses a whole projected union.
