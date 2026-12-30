# S599 independent endpoint/Helly audit and actual-base census

The [S599 proof](https://github.com/eliottcassidy2000/each-problem/commit/8795ba27fd97774816e2167cb652dca928ff2aaa) passes.

A connected nonempty open safe component can lie in only one of the separated closed danger caps when covered. Inclusive integer-center bounds are necessary and sufficient: endpoint equality is allowed for the open component. If n t=r/d reduced, the rational w r/d has reduced denominator d/gcd(d,w), thus distance 1/n exactly iff this denominator is n and its reduced numerator is ±1 modulo n. For an owner u at t=(nk±1)/(nu), equating nw t=j±1/n gives n w(nk±1)=u(nj±1). Since nj±1 is a unit mod n, this requires n|u. Hence for genuine component endpoints owned by only nonmultiples of n the strict and inclusive tests agree for every w, without sampling. The scaled AP n=4,{4,8},w=3 has equality at one endpoint of each open component on grid Q=32: [2,3],[5,6],[10,11],[13,14],[18,19],[21,22],[26,27],[29,30]. Inclusive test covers each; strict erroneously rejects all.

For the abstract Helly obstruction, nondivisibility by p_i fails at its interval midpoint since the phase distance is ≥1/p_i>1/n. Divisibility for w≤P guarantees throughout the interval distance ≤Pε<1/n. Bounded intersection [1,W] with W=P/min p is empty for the full prime bank, omitting p_i admits P/p_i. The width-anchor at zero admits exactly w≤W: if w>W choose small y within the anchor with 1/n<wy<1/2, while w≤W is contained in the cap centered at0. Thus full r+1-family empty, each deletion has explicit positive witness, proving the stated unbounded Helly lower bound as n grows. Tiny positive widths ensure intervals disjoint; reflecting does not change a language. These intervals are abstract, not shown to arise jointly from a common runner bank.

Independent exact SAFE intersection, with corrected integer floors, matched all 91,032 actual-base tests, no skips:

| n | full language nonempty | singleton empty | pair empty | h≥3 |
|--:|--:|--:|--:|--:|
|4|3|124|224|0|
|5|0|3056|220|0|
|6|3|27135|267|0|
|7|0|29985|15|0|
|8|0|29979|21|0|
|total|6|90279|747|0|

Independent replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function floor(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function safe(S,n){let L=S.reduce(lcm,1),Q=n*L,A=[[0,Q]];if(Q*1000>2**53)return null;for(let v of S){let K=L/v,C=[];for(let [a,b]of A){let j=Math.max(0,-floor((n-1)*K-a,n*K));for(;j<v;j++){let x=(n*j+1)*K,y=(n*j+n-1)*K;if(x>=b)break;let u=Math.max(a,x),z=Math.min(b,y);if(u<z)C.push([u,z])}}A=C;if(!A.length)break}return {A,L,Q}}
function scan(S,n){let z=safe(S,n);if(!z)return null;let {A,L,Q}=z,W=Math.floor((n-1)*Math.max(...S)/n),all=(1n<<BigInt(W))-1n,ms=[];for(let [a,b] of A){let mask=0n;for(let w=1;w<=W&&n*w*(b-a)<=2*L;w++){let left=n*w*b-L,right=n*w*a+L;let lo=-floor(-left,Q),hi=floor(right,Q);if(lo<=hi)mask|=1n<<BigInt(w-1)}if(!mask)return 1;all&=mask;ms.push(mask)}if(all)return 0;for(let i=0;i<ms.length;i++)for(let j=0;j<i;j++)if(!(ms[i]&ms[j]))return 2;return 3}
let rows={},tot=0,counts=[0,0,0,0];
for(let n of [4,5,6,7,8]){let P=Array.from({length:35},(_,i)=>i+1).filter(v=>v%n),H=[0,0,0,0],skips=0;function test(S){let h=scan(S,n);if(h===null)skips++;else{H[h]++;counts[h]++;tot++}}
if(n<=6){function gen(A,i){if(A.length===n-2){test(A);return}for(let j=i;j<P.length;j++)gen([...A,P[j]],j+1)}gen([],0)}else{let seed=599;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};for(let k=0;k<30000;k++){let S=[...P];for(let i=S.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[S[i],S[j]]=[S[j],S[i]]}test(S.slice(0,n-2).sort((a,b)=>a-b))}}rows[n]={H,skips};}
console.log({tot,counts,rows,example:safe([4,8],4)});
```

The abstract obstruction disproves unrestricted low Helly number for cap languages but leaves common-base Helly questions open.
