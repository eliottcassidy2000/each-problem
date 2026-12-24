# Rotation 342 — exact positive gap under arbitrary two replacements
Source [Opus S378, THM-1125](https://github.com/eliottcassidy2000/math/commit/51ea4d3746a07d7832cd87ab5d927e339c003d99) proved the single-swap containment bound and its formal set identity. Pass341 closed the zero-mass double-swap case. This pass closes the strictly positive gap: among all integer two-speed replacements of either known tight founder A={1,...,13} and B={1,...,11,13,24}, the least positive safe measure is exactly 1/1260. The unique resulting positive set attaining this value is {1,...,11,13,36}. This is a complete infinite-parameter local result, not a global gap. The archive's earlier limited 2-drop scan had not excluded arbitrary heights.

Let δ=1/1260, remaining number of combs m, residual E with h positive intervals, total w. If final uncovered measure ≤δ, any consecutive block of residual intervals of total length v in a hull of length H has at least v−δ covered by the m new combs. The centered primitive has oscillation 6/49, so for min speed r:
  7v−mH−7δ ≤ 6m/(7r).
Maximize the left over all consecutive hull blocks and use also (7−m)w−7δ ≤ 6mh/(7r) from summing intervals individually. These give exact upper bounds whenever positive. This extends [the peer's zero-deficit hull](https://github.com/eliottcassidy2000/each-problem/commit/fa898c4b61e77b1c58f19c88c30cf934378d58af) to a nonzero leftover allowance.

The hull maximization is linear in h: with cumulative lengths P_i before interval i, subtract the running minimum of 7P_i−m l_i from 7P_{j+1}−m r_j. When m=1 and preliminary cap R<6/(7δ), every possible tooth gap exceeds δ. Thus the longest residual interval M must fit within one tooth and at most δ outside it, giving r≤1/[7(M−δ)] if M>δ. No branch with zero or unbounded residual was encountered. Sorted distinct replacements, neither in the retained core, remove duplicates.

Replay below prints two candidate counts 2623 and 1791, respectively. Every positive result at or below δ equals δ and the one resulting set above; all other candidates have >δ. There are 12 representations each of this champion, by allowing one removed speed to be reinserted. The only zero results are A and B.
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

const A=Array.from({length:13},(_,i)=>i+1),B=[1,2,3,4,5,6,7,8,9,10,11,13,24];
for(let V of [A,B])text(search(V,2));
```
Exact output: 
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
  "k": 2,
  "counts": [
   2623,
   1127,
   78
  ],
  "max": [
   0,
   95,
   66
  ],
  "tight": [
   "1,2,3,4,5,6,7,8,9,10,11,12,13",
   "1,2,3,4,5,6,7,8,9,10,11,13,24"
  ],
  "best": "1/1260",
  "witnesses": [
   "1,2,3,4,5,6,7,8,9,10,11,13,36"
  ],
  "inf": 0,
  "below": 12,
  "empty": 0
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
  "k": 2,
  "counts": [
   1791,
   1238,
   78
  ],
  "max": [
   0,
   74,
   66
  ],
  "tight": [
   "1,2,3,4,5,6,7,8,9,10,11,13,24",
   "1,2,3,4,5,6,7,8,9,10,11,12,13"
  ],
  "best": "1/1260",
  "witnesses": [
   "1,2,3,4,5,6,7,8,9,10,11,13,36"
  ],
  "inf": 0,
  "below": 12,
  "empty": 0
 }
]
```
Archive cross-links: [same-address entrance fragmentation](https://github.com/eliottcassidy2000/math/commit/a86089aa18be9440edeebea2bd7fa71e9b8533dd), [weighted prefix greedy](https://github.com/eliottcassidy2000/math/commit/394293c1c1cdd3f47768aad0dfd01489a4641b35), [phase packing](https://github.com/eliottcassidy2000/math/commit/ec45d1cd4f68ba2c29495c832991cd7e6dcab1bf). The prefix trick avoids repeated hull recomputation.