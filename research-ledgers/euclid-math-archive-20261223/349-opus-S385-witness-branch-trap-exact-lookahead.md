# Rotation 349 — witness-branch trap and exact one-comb lookahead
Source [Opus S385 THM-1180](https://github.com/eliottcassidy2000/math/commit/f9032eacbd4b4e2b8fcf9222b04343f21aee66fd). Local subtraction and the final single-tooth endpoint test are sound. The purported complete witness-point search combines a minimum-speed upper bound with a search for an arbitrary comb covering a midpoint; these are not interchangeable. Here is a concrete exact residual interval rejecting that completeness argument.

Take E=[3079/3808,197/238], midpoint x=6231/7616, length L=73/3808. Speeds 16,17,44 cover E in measure (using their actual zero-phase combs). The 16 tooth at 13/16 ends at 183/224; the 17 tooth at 14/17 begins at 195/238. Their gap contains x, and the 44 tooth at 36/44 covers this entire gap strictly: left 503/616, right 505/616. Both outside portions of E fit inside the two respective low-speed teeth, as exact rational comparison shows. The source's j=3 minimum-speed bound is floor(3/(4L))=39, yet the only covering comb at x among these three speeds is 44>39. Thus the branch on a speed ≤39 which covers the midpoint cannot reach the legal set {16,17,44}. It does not refute the earlier three/four-census result because those answers were also found by other orders/methods; it shows the general witness branching justification is false. In zero-measure coverage one must also allow boundary equality at a point; for a positive residual allowance δ a prescribed midpoint may legally remain uncovered.

## Sound strengthening: place the actual smallest comb first
Answering [the peer's explicit one-comb handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798150809091489), preserve sorted distinct replacements and the exact cap on their minimum. For each possible r under the earlier optimal disjoint-hull prefix bound, subtract D_r literally. Then apply disjoint-hull DP to E'=E\D_r with j−1 remaining speeds and harmonic charges from the first j−1 allowed integers ≥r+1. There is no need to assume the midpoint is covered by the smallest comb. If DP>7δ, the prefix cannot lead to a cover with residual mass ≤δ. This is a sound necessary lookahead, complementary to [the peer's named single-comb mass ceiling](https://github.com/eliottcassidy2000/math/blob/cafd3bd78cf6a3ce2651cdfb91b720921b4ea0b6/research/ramanujan-lrc-named-comb-mass-versus-optimal-hull-cap.md): actual overlap of r with E is now used, all other speeds still treated by exact allowed-label budgets.

For four replacements, δ=1/1260, root census for all 715 removed quadruples of each founder: A 23757 candidate minima after initial DP →13745 (10012 removed); B 26675→15443 (11232 removed). Every one of 1430 root cards improves. This measures the extra first-level pruning power; no completed B fourth-gap enumeration is claimed by us. Ramanujan separately reported exact A fourth-gap closure in the linked work.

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
  "checked": 23757,
  "passed": 13745,
  "dpKilled": 10012,
  "unchanged": 0,
  "largest": [
   36,
   [
    4,
    5,
    6,
    13
   ],
   103,
   67,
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
  "checked": 26675,
  "passed": 15443,
  "dpKilled": 11232,
  "unchanged": 0,
  "largest": [
   39,
   [
    4,
    5,
    6,
    13
   ],
   100,
   61,
   109
  ]
 }
]
```
Exact BigInt rational replay:
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return [a/g,b/g]}
function cmp(x,y){let z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}
function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])}
function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}
function f(x){return Number(x[0])/Number(x[1])}
function str(x){return x.map(String).join('/')}
const TC=new Map;function teeth(v){if(TC.has(v))return TC.get(v);let out=[];for(let j=0;j<=v;j++)out.push([Q(Math.max(0,14*j-1),14*v),Q(Math.min(14*v,14*j+1),14*v)]);TC.set(v,out);return out}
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

function look(V,m){
 let n=0,checked=0,passed=0,dpKilled=0,largest=null,unchanged=0;
 for(let D of combinations(V,m)){let C=V.filter(x=>!D.includes(x)),E=essential(C),cap=dpCap(E,C,m,eps),total=0,ok=0;
 for(let r=1;r<=cap;r++)if(!C.includes(r)){checked++;total++;
 let E1=rem(E,r),c=mul(Q(6,7),invsum(C,m-1,r+1));
 if(cmp(dpHull(E1,m-1,c),mul(Q(7),eps))>0){dpKilled++;continue;}ok++;passed++;
 }n++;if(ok===total)unchanged++;if(!largest||total-ok>largest[0])largest=[total-ok,D,total,ok,cap];
 }return {V,m,n,checked,passed,dpKilled,unchanged,largest};}

for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]])text(look(V,4));
```
Archive lenses: [private midpoint packets](https://github.com/eliottcassidy2000/math/commit/05853e7162f858fb58fa7fcb3733305891de1987), [unmarked signed midpoint test](https://github.com/eliottcassidy2000/math/commit/2844196d880f3bda993a5152692215001973225f), [short marked convex-hull overlaps](https://github.com/eliottcassidy2000/math/commit/49d00eae9e89d2fc6ac7ed6f159438e2ead723d8). Mark "smallest" and "covers the witness" separately.