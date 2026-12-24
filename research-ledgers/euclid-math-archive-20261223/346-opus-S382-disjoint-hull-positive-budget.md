# Rotation 346 — one shared positive budget, optimally partitioned, with distinct speed charges
Source: [Opus S382](https://github.com/eliottcassidy2000/math/commit/6267c6973aa4ea9fe1395ce47f38201cd8742573), a checkpoint not a completed five-swap census. Its code calls the total-measure test complementary to the longest-component test at zero allowable leftover, but its Lean source correctly notes the redundancy: if every interval length ≤B, their sum is automatically ≤hB. At a positive leftover δ, summation can be genuinely stronger because δ must be paid only once.

Let E have intervals [l_i,r_i] sorted and disjoint; P_i=total length before interval i. Let m be remaining speed count, r a lower bound, C excluded labels. As in pass345 set c=(6/7)Σ_{j=1}^m 1/b_j with b_j the first allowed integers ≥r not in C. On a hull containing consecutive indices i..j, at least
  (7(P_{j+1}−P_i)−m(r_j−l_i)−c)/7
mass remains uncovered. For any disjoint bank of such hulls, sum the deficits; all refer to distinct residual physical intervals. So the maximum score S over disjoint groups must satisfy S≤7δ (taking the empty bank allows S≥0).

The exact optimal disjoint-hull relaxation is a linear dynamic program. D_j is the best score using indices through j. The recurrence
 D_j=max(D_{j−1}, 7P_{j+1}−m r_j−c + max_{i≤j}(D_{i−1}−7P_i+m l_i)).
Maintain one running maximum of the inner expression while scanning. This is optimal within the bank of disjoint consecutive hulls by considering whether the last chosen hull ends at j; no assertion of optimality over all possible geometric cover relaxations. The score is monotone in r because c decreases, so binary search gives a sharper finite cap. The [peer independently derived the uniform version](https://github.com/eliottcassidy2000/each-problem/commit/ce01daa90fd61133dac9437274d1d61aaff1d1a2), reporting four-drop maximum caps 114/110. Retaining excluded and distinct speeds improves these to 112/109.

At δ=1/1260, exact root results for j=4,5,6:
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
  "old": 26114,
  "ord": 25129,
  "hull": 23757,
  "max": 112,
  "changed": 644,
  "largest": [
   12,
   [
    4,
    5,
    6,
    13
   ],
   126,
   124,
   112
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
  "old": 29314,
  "ord": 28339,
  "hull": 26675,
  "max": 109,
  "changed": 682,
  "largest": [
   15,
   [
    4,
    5,
    6,
    13
   ],
   126,
   124,
   109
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
  "old": 80329,
  "ord": 77782,
  "hull": 73123,
  "max": 163,
  "changed": 1287,
  "largest": [
   22,
   [
    2,
    3,
    5,
    6,
    12
   ],
   162,
   160,
   138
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
  "old": 93704,
  "ord": 91149,
  "hull": 85144,
  "max": 163,
  "changed": 1286,
  "largest": [
   24,
   [
    2,
    3,
    5,
    8,
    9
   ],
   173,
   171,
   147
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
  "old": 246249,
  "ord": 241762,
  "hull": 219118,
  "max": 346,
  "changed": 1715,
  "largest": [
   144,
   [
    2,
    3,
    5,
    6,
    8,
    12
   ],
   493,
   490,
   346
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
  "old": 300099,
  "ord": 295778,
  "hull": 262952,
  "max": 346,
  "changed": 1715,
  "largest": [
   144,
   [
    2,
    3,
    5,
    6,
    8,
    24
   ],
   493,
   490,
   346
  ]
 }
]
```
Here old=prior single-hull plus total residual cap, ord=single-hull cap with exact distinct harmonic charges, hull=optimal disjoint-bank cap with those charges. The five-root banks become 73123/85144 and the six-root banks 219118/262952. Compared with ordered single-hull caps, almost every five/six-drop root tightens; the biggest six-drop cap improvement is 490→346 at {2,3,5,6,8,12} (or replace 12 by 24 in B). This is an exact first-level comparison, not a completed four/five/six-swap positive-gap census. Can be used at each deeper node without changing valid survivors.

Replay (all rational endpoints, DP scores and tested inequalities):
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

function dpHull(E,m,c){let P=Q(0),dp=Q(0),best=null;
for(let [l,r] of E){let x=add(sub(dp,mul(Q(7),P)),mul(Q(m),l));if(!best||cmp(x,best)>0)best=x;P=add(P,sub(r,l));let z=add(sub(sub(mul(Q(7),P),mul(Q(m),r)),c),best);if(cmp(z,dp)>0)dp=z;}
return dp;}
function dpCap(E,C,m,delta){let R=newcap(E,C,m,delta);if(!Number.isFinite(R))return Infinity;let l=0,h=R+1;while(l+1<h){let r=(l+h)>>1,c=mul(Q(6,7),invsum(C,m,r));if(cmp(dpHull(E,m,c),mul(Q(7),delta))<=0)l=r;else h=r;}return l;}
function rdp(V,m){let n=0,old=0,ord=0,hull=0,M=0,largest=null,changed=0;for(let D of combinations(V,m)){let C=V.filter(x=>!D.includes(x)),E=essential(C),O=cap(E,m,eps),A=newcap(E,C,m,eps),B=dpCap(E,C,m,eps);if(!Number.isFinite(B))throw Error('infinite');n++;old+=count(C,O);ord+=count(C,A);hull+=count(C,B);M=Math.max(M,B);if(B<A)changed++;if(!largest||A-B>largest[0])largest=[A-B,D,O,A,B]}
return {V,m,n,old,ord,hull,max:M,changed,largest}}

for(let m of [4,5,6])for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]])text(rdp(V,m));
```
Archive links: [weighted interval gluing](https://github.com/eliottcassidy2000/math/commit/e3fd78a3acfd4429ca74063e3b59eb87911c3b5a), [packed-block alternating cuts](https://github.com/eliottcassidy2000/math/commit/baff7e2688e392eb01f4b5d25800217ef3d87d94), [Gilbreath block-cut tree reduction](https://github.com/eliottcassidy2000/math/commit/05ed6f21f11e39de724fa5bbdc066890f062b9de). The key mechanism is paying the global remaining mass once, not independently per named interval.