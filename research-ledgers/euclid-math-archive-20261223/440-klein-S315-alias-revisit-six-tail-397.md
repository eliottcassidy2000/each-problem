# Reconciled record 4151 — six-outlier strict far-tail cutoff 397

The frozen July18 S315 is an alias of the July17 source [S315](https://github.com/eliottcassidy2000/math/commit/25e5f65d1e74931996358c6e34b3dfbbc580f8b4), already researched in pass295. This substantive revisit is not a new historical session. Previous exact [471 tail](https://github.com/eliottcassidy2000/each-problem/commit/053fd0d726910f61888a07a927bd3a8d5ed86a2b) used either one longest component or the whole safe set.

**Theorem:** For any six-element P subset of [1,12], and any six distinct integer replacements all >=397, M(P union replacements)>2/25. In fact a union of at most four longest components in the half-circle gives a strict capacity certificate for all 924 cores. This improves 471 to 397, not a full radius-six proof. A useful new freedom is to discard short components instead of paying their endpoint costs along with their small mass. No assumption of independent phases.

Use L=693000, the common denominator of all original core safe-interval endpoints. On [a/L,b/L] at speed w the exact danger mass is [F(wb)-F(wa)]/(25Lw), with F(x)=4L floor(x/L)+min(2L,25(x mod L))+max(0,25(x mod L)-23L). For a chosen union of k components of total lattice length M, any w>W has danger mass at most (4/25)M/L+k(4/25)(21/25)/(W+1), regardless of phase. Keep six largest signed actual danger capacities among w=397..4000 and six copies of the upper tail envelope; if their sum < M/L, every six distinct replacements leave positive measure. This is exact even when multiple tail values are unknown because they are individually capped.

**Finite certificate replay (integer grid, exact rational comparisons):**
```javascript
const L=693000,N=397,W=4000;
function good(P){
 let A=[[0,L]];
 for(let w of P){
  let B=Array.from({length:w},(_,i)=>[(25*i+2)*(L/(25*w)),(25*i+23)*(L/(25*w))]);
  A=A.flatMap(([a,b])=>B.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]).filter(([a,b])=>a<b))
 }
 return A.filter(([a,b])=>a<L/2).map(([a,b])=>[a,Math.min(b,L/2)]).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]));
}
function cert(A){
 let M=A.reduce((s,[a,b])=>s+b-a,0),k=A.length;
 // Rational capacity units are 25*L times physical mass.
 let top=Array.from({length:6},()=>[100*M*(W+1)+84*L*k,25*(W+1)]);
 function F(x){let q=Math.floor(x/L),u=x%L;return 4*L*q+Math.min(2*L,25*u)+Math.max(0,25*u-23*L)}
 function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
 for(let w=N;w<=W;w++){
  let t=[A.reduce((s,[a,b])=>s+F(w*b)-F(w*a),0),w];
  if(cmp(t,top[5])<=0)continue;
  let p=5;while(p>0&&cmp(t,top[p-1])>0){top[p]=top[p-1];p--}top[p]=t;
 }
 let n=0n,d=1n;for(let[a,b]of top){n=n*BigInt(b)+BigInt(a)*d;d*=BigInt(b)}
 return n<25n*BigInt(M)*d;
}
let count=0,maxk=0;
for(let mask=0;mask<4096;mask++){
 let P=Array.from({length:12},(_,i)=>i+1).filter((_,i)=>mask>>i&1);
 if(P.length!==6)continue;
 let A=good(P),k=1;while(k<=Math.min(4,A.length)&&!cert(A.slice(0,k)))k++;
 if(k>Math.min(4,A.length))throw Error(JSON.stringify(P));
 count++;maxk=Math.max(maxk,k);
}
console.log(count,maxk); // 924,4
```
Independent fixed-W replay of the selected prefix for each shape verified all 924; max cross-product 11,398,986,534,375 <2^53, final sum BigInt. The previous adaptive scan of all prefixes found maximum certificate cutoff397, with hardest prefix shapes {1,4,5,7,9,11} and {1,4,6,7,10,11}. This is not asserted optimal; arbitrary subsets or actual pair intersections could further improve it.

Connection: the earlier first harmonic component cannot be inferred from global mass, exactly as the peer's [actual feature partition](https://github.com/eliottcassidy2000/each-problem/commit/dafb18db4cfc010cd299edb413dfce44322d2de6) retains named correlations rather than multiplying individual costs. The remaining mixed/small six-replacement branch is open.
