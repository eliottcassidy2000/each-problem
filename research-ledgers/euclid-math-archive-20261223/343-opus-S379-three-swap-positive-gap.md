# Rotation 343 — the sharp positive gap survives all three replacements
Source [Opus S379, THM-1135](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74) established the zero-mass two-swap case for A, relying on a cited lower-runner termination premise. [The peer's recent hull proof](https://github.com/eliottcassidy2000/each-problem/commit/fa898c4b61e77b1c58f19c88c30cf934378d58af) closed three-swap zero-mass neighborhoods of both founders with exact checks. Extend both to strictly positive gaps, with no cited LRC(12/13) premise needed for the particular finite residual census.

The pass342 δ-hull bound remains valid for three remaining combs, and the linear prefix minimum computes max(7v−mH). Recompute after each chosen r, and apply the last-tooth bound only if the retained preliminary cap satisfies R<6/(7δ). Use δ=1/1260. Over all 286 removed triples per founder, no empty residual and no infinite cap appeared. A yielded 6588 first choices, 31392 second choices, 24505 full triples, with max caps 108,99,133. B yielded 7333,35513,17439 and max caps 131,102,95. The only zero sets are A and B. Exactly 66 candidate representations per founder attain positive mass ≤δ; every one is the very same set {1,...,11,13,36}, with mass δ. Thus the sharp positive gap survives the entire arbitrary three-replacement neighborhood of each founder, even though the zero-mass theorem alone could not establish a gap. This includes one/two replacements by reinsertion.

All rational endpoints and caps computed exactly. Canonical arrays: 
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
  "k": 3,
  "counts": [
   24505,
   31392,
   6588,
   286
  ],
  "max": [
   0,
   133,
   99,
   108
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
  "below": 66,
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
  "k": 3,
  "counts": [
   17439,
   35513,
   7333,
   286
  ],
  "max": [
   0,
   95,
   102,
   131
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
  "below": 66,
  "empty": 0
 }
]
```
Replay is the same rational kernel as the [pass342 proof](https://github.com/eliottcassidy2000/each-problem/blob/main/research-ledgers/euclid-math-archive-20261223/342-opus-S378-two-swap-positive-gap.md), with search(A,3) and search(B,3); for standalone use:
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

for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]])text(search(V,3));
```
Three archive lenses: [terminal-only Gilbreath fragmentation](https://github.com/eliottcassidy2000/math/commit/ac8213350f5fab9e4670bd0eb7d14630a506caaf), [prefix rectangle minimum checks](https://github.com/eliottcassidy2000/math/commit/47084430609d6566a517f34d220dca5a5020391d), [square-zero Fourier truncation seam](https://github.com/eliottcassidy2000/math/commit/c1d7e351582fee44f018f7d79c0697d058caf7b5). The direct proof uses the peer hull method, strengthened from zero to a positive threshold; it does not prove a fourth-swap gap or global classification.