# Rotation 345 — order-aware harmonic pruning for four, five and six replacements
Source: [Opus S381 THM-1165](https://github.com/eliottcassidy2000/math/commit/0f716028e3d8d60208f2fcdd0c9e70fa2f0f820f), which exhausts four replacements of the classical founder by a per-level uniform budget. The source's claim of a permanent k=7 horizon is only a ceiling of that scalar bound; pass344 already gives an effective local seven-comb cutoff. This pass improves the tractable k≤6 frontier without claiming complete higher-swap enumeration.

Let C be the retained or already chosen distinct speeds, E residual intervals, j remaining, and r the minimum allowed next speed. For a consecutive group of residual intervals of total length w in hull length H, full coverage requires
  7w−jH ≤ (6/7) Σ(1/v_i).
This is the discrepancy hull bound from pass342 with δ=0. Because all replacement speeds are distinct and avoid C, let b_1<...<b_j be the first j allowed integers ≥r not in C. Then Σ(1/v_i)≤Σ(1/b_i), not merely j/r. The latter function is monotone decreasing in r. With Z=max(7w−jH) over all consecutive groups, the exact rational necessary test is (6/7) Σ(1/b_i)≥Z. This yields a binary-search cap within the existing hull cap; it is at least as strong as the per-level uniform estimate and respects the actual retained speed marks.

Root census of all removal sets in both 13-speed founders, counts of distinct possible first choices after excluding retained labels (these are surviving candidates of the bounds, not completions):
```json
[
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12,
   13
  ],
  "m": 4,
  "n": 715,
  "old": 28794,
  "hull": 23690,
  "ord": 22482,
  "maxold": 122,
  "maxhull": 104,
  "maxord": 103,
  "largest": [
   19,
   [
    4,
    5,
    6,
    13
   ],
   122,
   104,
   103
  ]
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   13,
   24
  ],
  "m": 4,
  "n": 715,
  "old": 33075,
  "hull": 26399,
  "ord": 25310,
  "maxold": 122,
  "maxhull": 104,
  "maxord": 103,
  "largest": [
   39,
   [
    5,
    8,
    11,
    13
   ],
   89,
   52,
   50
  ]
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12,
   13
  ],
  "m": 5,
  "n": 1287,
  "old": 85854,
  "hull": 72135,
  "ord": 69608,
  "maxold": 175,
  "maxhull": 150,
  "maxord": 148,
  "largest": [
   27,
   [
    3,
    4,
    5,
    12,
    13
   ],
   175,
   150,
   148
  ]
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   13,
   24
  ],
  "m": 5,
  "n": 1287,
  "old": 100268,
  "hull": 83232,
  "ord": 80686,
  "maxold": 175,
  "maxhull": 150,
  "maxord": 148,
  "largest": [
   40,
   [
    1,
    2,
    3,
    4,
    5
   ],
   93,
   55,
   53
  ]
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12,
   13
  ],
  "m": 6,
  "n": 1716,
  "old": 244322,
  "hull": 207561,
  "ord": 202979,
  "maxold": 375,
  "maxhull": 321,
  "maxord": 319,
  "largest": [
   56,
   [
    2,
    3,
    5,
    6,
    8,
    12
   ],
   375,
   321,
   319
  ]
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   13,
   24
  ],
  "m": 6,
  "n": 1716,
  "old": 288949,
  "hull": 245863,
  "ord": 241185,
  "maxold": 375,
  "maxhull": 321,
  "maxord": 319,
  "largest": [
   56,
   [
    2,
    3,
    5,
    6,
    8,
    24
   ],
   375,
   321,
   319
  ]
 }
]
```
At four replacements the old root banks 28794/33075 become 22482/25310. At five, 85854/100268 become 69608/80686. At six, 244322/288949 become 202979/241185; the largest first cap 375 reduces to 319. The second founder's four-drop {5,8,11,13} root drops from 89 to 50. The census is exact rational integer arithmetic. Replay:
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return [a/g,b/g]}
function cmp(x,y){let z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}
function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])}
function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}
function f(x){return Number(x[0])/Number(x[1])}
function str(x){return x.map(String).join('/')}
function teeth(v){let out=[];for(let j=0;j<=v;j++)out.push([Q(Math.max(0,14*j-1),14*v),Q(Math.min(14*v,14*j+1),14*v)]);return out}
function essential(V){let a=V.flatMap(teeth).sort((x,y)=>cmp(x[0],y[0]));let end=Q(0),E=[];for(let [l,r] of a){if(cmp(l,end)>0)E.push([end,l]);if(cmp(r,end)>0)end=r}if(cmp(end,Q(1))<0)E.push([end,Q(1)]);return E}
function len(E){return E.reduce((m,[l,r])=>add(m,sub(r,l)),Q(0))}
function rem(E,v){let D=teeth(v),out=[],j=0;for(let [l,r] of E){while(j<D.length&&cmp(D[j][1],l)<=0)j++;let k=j,x=l;while(k<D.length&&cmp(D[k][0],r)<0){let [a,b]=D[k++];if(cmp(a,x)>0)out.push([x,a]);if(cmp(b,x)>0)x=b;if(cmp(x,r)>=0)break}if(cmp(x,r)<0)out.push([x,r]);}return out}

const eps=Q(1,1260);
function maxQ(a,b){return cmp(a,b)>=0?a:b}
function cap(E,m,delta=eps){
 let w=len(E),h=E.length,N=sub(mul(Q(7-m),w),mul(Q(7),delta)),ans=N[0]>0n?Number((6n*BigInt(m)*BigInt(h)*N[1])/(7n*N[0])):Infinity;
 let prefix=Q(0),low=null,bestZ=null;
 for(let [l,r] of E){let z=sub(mul(Q(7),prefix),mul(Q(m),l));if(!low||cmp(z,low)<0)low=z;
 prefix=add(prefix,sub(r,l));let t=sub(sub(mul(Q(7),prefix),mul(Q(m),r)),low);if(!bestZ||cmp(t,bestZ)>0)bestZ=t;}
 if(bestZ){let Z=sub(bestZ,mul(Q(7),delta));if(Z[0]>0n)ans=Math.min(ans,Number((6n*BigInt(m)*Z[1])/(7n*Z[0])));}
 if(m===1&&Number.isFinite(ans)&&7n*BigInt(ans)*delta[0]<6n*delta[1]){let M=E.reduce((a,[l,r])=>maxQ(a,sub(r,l)),Q(0)),U=sub(M,delta);if(U[0]>0n)ans=Math.min(ans,Number(U[1]/(7n*U[0])));}
 return ans;
}
function combinations(V,k){if(!k)return [[]];let out=[];for(let i=0;i<=V.length-k;i++)for(let C of combinations(V.slice(i+1),k-1))out.push([V[i],...C]);return out}
function search(V,k,delta=eps){
 let counts=Array(k+1).fill(0),max=Array(k+1).fill(0),tight=new Set(),best=null,witnesses=[],inf=0,below=0,empty=0;
 for(let removed of combinations(V,k)){let C=V.filter(x=>!removed.includes(x)),E=essential(C);counts[k]++;
 function dfs(E,m,l,A){
 if(!m){let q=len(E);if(cmp(q,delta)<=0){let W=[...C,...A].sort((a,b)=>a-b).join(',');if(!q[0])tight.add(W);else{below++;if(!best||cmp(q,best)<0){best=q;witnesses=[W]}else if(cmp(q,best)===0&&!witnesses.includes(W))witnesses.push(W)}}return;}
 if(!E.length){empty++;return}
 let R=cap(E,m,delta);if(!Number.isFinite(R)){inf++;return}max[m]=Math.max(max[m],R);
 for(let r=l;r<=R;r++)if(!C.includes(r)){counts[m-1]++;dfs(rem(E,r),m-1,r+1,[...A,r]);}
 }
 dfs(E,k,1,[]);
 }
 return {V,k,counts,max,tight:[...tight],best:best?str(best):null,witnesses,inf,below,empty}
}

function hullScore(E,m){let prefix=Q(0),low=null,best=null;for(let [l,r] of E){let z=sub(mul(Q(7),prefix),mul(Q(m),l));if(!low||cmp(z,low)<0)low=z;prefix=add(prefix,sub(r,l));let t=sub(sub(mul(Q(7),prefix),mul(Q(m),r)),low);if(!best||cmp(t,best)>0)best=t;}return best;}
function oldcap(E,m){let M=E.reduce((a,[l,r])=>cmp(sub(r,l),a)>0?sub(r,l):a,Q(0));return Number(BigInt(m)*M[1]/(BigInt(7-m)*M[0]));}
function invsum(C,m,r){let s=Q(0);for(let i=0;i<m;){if(!C.includes(r)){s=add(s,Q(1,r));i++}r++}return s;}
function newcap(E,C,m,delta=Q(0)){let Z=sub(hullScore(E,m),mul(Q(7),delta));if(Z[0]<=0n)return Infinity;let R=Number(6n*BigInt(m)*Z[1]/(7n*Z[0])),l=0,h=R+1;while(l+1<h){let a=(l+h)>>1;if(cmp(mul(Q(6,7),invsum(C,m,a)),Z)>=0)l=a;else h=a;}return l;}
function count(C,R){return Math.max(0,R)-C.filter(x=>x<=R).length}
function root(V,m){let n=0,old=0,hull=0,ord=0,maxold=0,maxhull=0,maxord=0,largest=null;
for(let D of combinations(V,m)){let C=V.filter(x=>!D.includes(x)),E=essential(C),O=oldcap(E,m),H=cap(E,m,Q(0)),A=newcap(E,C,m);n++;old+=count(C,O);hull+=count(C,H);ord+=count(C,A);maxold=Math.max(maxold,O);maxhull=Math.max(maxhull,H);maxord=Math.max(maxord,A);if(!largest||O-A>largest[0])largest=[O-A,D,O,H,A];}
return {V,m,n,old,hull,ord,maxold,maxhull,maxord,largest};}

for(let m of [4,5,6])for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]])text(root(V,m));
```
The peer's [positive clearance result for twelve-block replacements](https://github.com/eliottcassidy2000/each-problem/commit/08bbbc48418dd4930822931baf7c818e0541165c) illustrates why one should keep the exact carrier and distinctness instead of collapsing every candidate to a single r. Archive lenses: [harmonic-budget transition](https://github.com/eliottcassidy2000/math/commit/4345a6160cf04525cecd3402e009db7f44b5fb30), [distinct critical-entropy packing](https://github.com/eliottcassidy2000/math/commit/e919f3da58fdbe76cd89f4acfea801c4e0b59686), [triangular distinct summand threshold](https://github.com/eliottcassidy2000/math/commit/892678d380afefece009d99b39445e2add9cb201). No claim of global rigidity or full five/six enumeration.