# Ternary depth 13: a verified 17/8 negative-inverse policy

Immediate extension of [the memory-limit and counting theorem](https://github.com/eliottcassidy2000/each-problem/blob/20d54f929a29b1a67633f02ae607dbcf68d9de75/collatz/negative-inverse-policy-memory-limit-and-depth12.md). Same action cutoff e≤12, now 3^13=1594323 and 1062882 units. The exact Bellman replay yields f_115=f_107+17 componentwise. The eight-layer potential P=min_{0≤j<8}(8 f_(107+j)−17j) has min 1721 and max 1844. A literal scan of all 3188646 state/lift contexts gives worst best excess exactly 17. Thus s_R≤(17 R+123)/8 on the actual negative odd inverse path. The finite game's uniform mean is exactly 17/8 by the displayed additive periodicity; the limiting infinite-information uniform mean need not equal it.

For the 5→107 fresh departure attached to k copies of the 110 ascent, this gives s≤(17/4)k+O(1) over 2k odd inverse steps. The same free-m residue and cost-one cooling tail as before reduce the upper fresh-rival premium coefficient to (5/4)ln2/ln(3/2)=2.1368891141893…, on an explicit progression with sufficiently large m. This improves a chosen-rival bound, not a universal join or Collatz convergence theorem.

## Exact independent replay
The routine below calculates every lifted state in packed integer arrays, tests the componentwise periodicity rather than relying on its detection hash, and checks the full potential directly.
```js
const run=(k,N)=>{
const m=3**k,n=m-m/3, trans=new Int32Array(n*12);
const ix=x=>x-Math.floor(x/3)-1;
let p=0;for(let s=1;s<m;s++)if(s%3){for(let h=0;h<3;h++){const u=s+h*m;let j=0;for(let e=u%3===1?1:2;e<=12;e+=2){const y=((1<<e)*u+1)/3;if(y%3){trans[p++]=16*ix(y%m)+e;j++;}}if(j!==4)throw Error("missing");}}
function T(f){const g=new Int16Array(n);let off=0;for(let s=0;s<n;s++){let mx=-1;for(let l=0;l<3;l++){let mn=9999;for(let j=0;j<4;j++){const w=trans[off++],t=(w&15)+f[w>>4];if(t<mn)mn=t;}if(mn>mx)mx=mn;}g[s]=mx;}return g;}
let f=new Int16Array(n),history=[f],seen=new Map(),summary=[],found;
for(let i=0;i<=N;i++){let a=0,b=0,mn=9999,mx=-1;for(let s=0;s<n;s++){if(f[s]<mn)mn=f[s];if(f[s]>mx)mx=f[s];}
for(let s=0;s<n;s++){const v=f[s]-mn;a=(Math.imul(a,16777619)^v)|0;b=(Math.imul(b,2654435761)+v)|0;}
const key=a+","+b;if(seen.has(key)){const [j,start]=seen.get(key),dr=mn-start;const g=history[j];if(f.every((v,i)=>v-g[i]===dr)){found=[j,i,dr];break;}}
seen.set(key,[i,mn]);if(i%25===0)summary.push([i,mn,mx]);f=T(f);history.push(f);}
if(!found)return {k,m,n,summary};const [j,i,c]=found,per=i-j;const P=new Int32Array(n).fill(2e9);let lo=2e9,hi=-2e9;for(let s=0;s<n;s++){for(let h=0;h<per;h++)P[s]=Math.min(P[s],per*history[j+h][s]-c*h);lo=Math.min(lo,P[s]);hi=Math.max(hi,P[s]);}
let worst=-9999, off=0;for(let s=0;s<n;s++)for(let l=0;l<3;l++){let mn=9999;for(let h=0;h<4;h++){let w=trans[off++];mn=Math.min(mn,per*(w&15)+P[w>>4]-P[s]);}worst=Math.max(worst,mn);}
return {k,m,n,summary,found,per,c,lo,hi,span:hi-lo,worst};};
console.log(run(13,115));
```

Expected: `{"k":13,"m":1594323,"n":1062882,"summary":[[0,0,0],[25,41,57],[50,94,110],[75,148,163],[100,201,216]],"found":[107,115,17],"per":8,"c":17,"lo":1721,"hi":1844,"span":123,"worst":17}`. The archive and peer source links in the preceding note govern this same computation.
