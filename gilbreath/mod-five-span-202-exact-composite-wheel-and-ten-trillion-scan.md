# Span 202: no full prime tuple through 10 trillion, and a sharp composite wheel

The [width-13 mod-five classification](https://github.com/eliottcassidy2000/math/blob/173887dae8742b45813cc5c68f849f4e273dc859/research/gilbreath-mod-five-sharp-width-all-scales-span.md) leaves exactly one span-202 shape and its reflection. The fourteen marked offsets of the forward shape are
```
0,24,48,70,88,100,120,130,150,162,168,178,190,202.
```

**No start at most 10,000,000,000,000 realizes either set of fourteen primes**, even without demanding consecutivity. A separate exact covering calculation finds that **71 is the least prime cutoff allowing one CRT progression to force all unmarked labels composite** while not excluding any of the fourteen selected labels. A cutoff of 67 cannot cover all the skipped labels, no matter which permitted start class is chosen. This is a bound on composite-witness primes, not a proof that a true realization would have to be in the displayed progression.

## Exhaustive ordered start scan

Generate allowed start residues through 29. Both orientations have 73,920 classes at period 6,469,693,230. Visit every class in increasing blocks, exclude starts with a marked divisor at the remaining primes through 251, and use a strong base-two compositeness check on each marked label. Any failed base-two check certifies compositeness; a passing check is not used as a proof of primality. The exceptional starts at most 251 are checked directly to allow for equality to a small wheel prime.

| Orientation | CRT survivors | After primes through 251 | All fourteen pass base 2 |
|---|---:|---:|---:|
| forward | 114,255,812 | 128,093 | 0 |
| reflected | 114,255,803 | 127,908 | 0 |

Both searches found a start with thirteen genuine marked primes (certified by trial division); neither is a consecutive near-witness of only one edit, because there are unmarked primes too:

| Orientation | Start | Missing mark (composite factorization) | Unmarked prime offsets |
|---|---:|---|---|
| forward | 334,727,735,029 | +168: 90647 × 3692651 | 22, 102, 114, 160, 174, 198 |
| reflected | 56,165,694,829 | +178: 991 × 56675777 | 10, 58, 184 |

Only the two minimum-span shapes are tested. In the classified family the next admissible span is 236 (unit scale, word 211 and minimum half-gap 5); the scan says nothing about its occurrence or about all larger spans.

## Least prime needed for a complete composite cover

Run the cover in half-offsets j, where the raw offset is 2j. One blocker prime p can cover exactly one class a mod p, with starting residue −2a mod p. Classes meeting the fourteen marked half-offsets are unavailable. Use parity to discard all odd raw offsets.

The forced p=3,5,7 classes and two choices at p=11 and three at p=13 leave exactly six initial wheels. For each, consider primes 17 through the candidate cutoff and remaining uncovered half-offsets. A maximum bipartite matching matches distinct primes to one label each. Any cover, even if some primes cover several labels, can reach at most this matching size plus the sum, over eligible primes, of the extra capacity beyond one in their largest allowed class. To see this, assign each covered label to one of its covering primes and take one distinct representative per used prime. This bounds and prunes a finite search. At each step either choose a multicover class of the next eligible prime or reserve it for at most one matched label. Covered labels are removed before the recursion, so overlapping classes do not double-count. A complete matching finishes a branch without search. The p≤67 replay rejects all six wheels (2,224 visited nodes); p≤71 accepts.

One certificate writes each pair as (p, forbidden half-offset residue):
```
(3,1), (5,3), (7,6), (11,3), (13,1), (17,5), (19,2),
(23,5), (29,9), (31,11), (37,17), (41,4), (43,29), (47,30),
(53,18), (59,57), (61,26), (67,32), (71,15).
```
With odd starting label the resulting CRT progression is
```
N ≡ 226942855255558227942004249  (mod 557940830126698960967415390).
```
Every skipped even offset is hit and no marked offset is hit. Once N>71 all covered labels are composite. Reflection sends the half-offset residue a at p to 101−a mod p, so the same cutoff is sharp for the reflected shape. The CRT progression yields a much smaller *blocker-prime ceiling* than assigning a distinct prime above 202 to each skip. It still requires simultaneous primality of the fourteen marked forms; the wheel itself does not certify it. Dickson would supply that remaining conditional step.

## Replays

Ordered start scan (approximately two minutes in a normal JS runtime):
```js
function hunt(L,rev=false){
 const S=[0,24,48,70,88,100,120,130,150,162,168,178,190,202],
 O=rev?S.slice().reverse().map(t=>202-t):S;
 function trial(n){if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return n>1;}
 function mr(n){
   const N=BigInt(n);let u=N-1n,e=0;while(!(u&1n)){u>>=1n;e++;}
   let a=2n,b=1n;while(u){if(u&1n)b=b*a%N;a=a*a%N;u>>=1n;}
   if(b===1n)return true;for(let j=0;j<e;j++){if(b===N-1n)return true;b=b*b%N;}return false;
 }
 let M=2,w=[1];for(const p of [3,5,7,11,13,17,19,23,29]){
  let v=[];for(let z=0;z<p;z++)for(const r of w){
   let n=r+z*M;if(O.every(o=>(n+o)%p!==0))v.push(n);
  }w=v;M*=p;
 }
 const ps=[];for(let p=31;p<=251;p+=2)if(trial(p))ps.push(p);
 const tabs=ps.map(p=>{const T=new Uint8Array(p).fill(1);for(const o of O)T[(p-o%p)%p]=0;return T;});
 const small=[];for(let n=2;n<=251;n++)if(O.every(o=>trial(n+o)))small.push(n);
 if(small.length)throw Error("small exceptions "+small);
 let crt=0,after=0,passed=0,exact=0,consecutive=0,best=-1,witness=0,firstFull=0,firstConsecutive=0;
 const counts=Array(15).fill(0);
 const primeTail=O.slice().reverse();
 for(let b=0;b<=L;b+=M)for(const r of w){
  const n=b+r;if(n<=251)continue;if(n>L)break;crt++;
  let i=0;for(;i<ps.length;i++)if(!tabs[i][n%ps[i]])break;
  if(i<ps.length)continue;after++;
  let a=0;for(const o of primeTail)if(mr(n+o))a++;
  counts[a]++;
  if(a>best){let k=O.reduce((j,o)=>j+Number(trial(n+o)),0);if(k>best){best=k;witness=n;}}
  if(a===14){
   passed++;if(O.every(o=>trial(n+o))){
    exact++;if(!firstFull)firstFull=n;
    const Q=[];for(let d=0;d<=202;d+=2)if(trial(n+d))Q.push(d);
    if(String(O)===String(Q)){consecutive++;if(!firstConsecutive)firstConsecutive=n;}
   }
  }
 }
 return {L,rev,M,w:w.length,crt,after,passed,exact,consecutive,best,witness,firstFull,firstConsecutive,counts};
}
const z=[hunt(1e13),hunt(1e13,true)];
if(z.some(r=>r.passed)||z.map(r=>r.after).join()!=="128093,127908"||
   z.map(r=>r.witness).join()!=="334727735029,56165694829")throw Error("prime replay");
```

Cover optimum (independent of the start scan):
```js
const O=[0,12,24,35,44,50,60,65,75,81,84,89,95,101],U=Array.from({length:102},(_,i)=>i).filter(i=>!O.includes(i));
function ptest(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
const allowed=p=>Array.from({length:p},(_,a)=>a).filter(a=>!O.some(x=>x%p===a));
function solve(cap){
 const P=Array.from({length:cap+1},(_,p)=>p).filter(p=>p>13&&ptest(p));
 let prefixes=[[]];for(const p of [3,5,7,11,13])prefixes=prefixes.flatMap(q=>allowed(p).map(a=>[...q,[p,a]]));
 let visits=0;
 for(const pref of prefixes){
  const R=U.filter(x=>!pref.some(([p,a])=>x%p===a));
  const B=R.map((x,i)=>1<<i),ALL=(1<<R.length)-1,opts=P.map(p=>allowed(p).map(a=>[a,R.reduce((m,x,i)=>x%p===a?m|B[i]:m,0)]).filter(([a,M])=>M));
  const pop=n=>{let c=0;while(n){n&=n-1;c++;}return c;};
  const linked=R.map((x,i)=>P.flatMap((p,j)=>O.some(y=>y%p===x%p)?[]:[j]));
  function go(i,T,extras){
   visits++;
   if(!T)return extras;
   const match=Array(P.length).fill(-1);let cov=0;
   function aug(k,seen){for(const j of linked[k])if(!(used&(1<<j))&&!seen[j]){
    seen[j]=true;if(match[j]<0||aug(match[j],seen)){match[j]=k;return true;}
   }return false;}
   let used=0;for(const [j] of extras)used|=1<<j;
   for(let k=0;k<R.length;k++)if((T&B[k])&&aug(k,[]))cov++;
   const n=pop(T);
   if(cov===n)return extras.concat(match.flatMap((a,j)=>a<0?[]:[[j,R[a]%P[j]]]));
   let slack=0,j=-1;
   for(let u=i;u<P.length;u++){let best=0;for(const [,M] of opts[u])best=Math.max(best,pop(M&T));if(best>=2){if(j<0)j=u;slack+=best-1;}}
   if(cov+slack<n||j<0)return null;
   const Q=opts[j].map(([a,M])=>[a,M&T]).filter(([,M])=>pop(M)>1).sort((a,b)=>pop(b[1])-pop(a[1]));
   for(const [a,M] of Q){const t=go(j+1,T&~M,[...extras,[j,a]]);if(t)return t;}
   return go(j+1,T,extras);
  }
  const ans=go(0,ALL,[]);
  if(ans)return {cap,visits,pref,R,ans:pref.concat(ans.map(([j,a])=>[P[j],a]))};
 }
 return {cap,visits};
}
if(solve(67).ans||!solve(71).ans)throw Error("cover replay");
const a=solve(71).ans;
for(let j=0;j<=101;j++){
 const has=a.some(([p,r])=>j%p===r);
 if(has===O.includes(j))throw Error("cover certificate");
}
```

The transfer separates two different reasons a prime wheel is useful: avoiding premature composites on designated labels, and covering all undesignated labels with bounded witnesses. The second is a covering question, not a replacement for the designated prime-tuple theorem.
