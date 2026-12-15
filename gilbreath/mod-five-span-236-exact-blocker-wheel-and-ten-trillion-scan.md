# The span-236 Gilbreath tent: sharp blocker wheel and an exact tuple-weight comparison

The [width-13 mod-five scale law](https://github.com/eliottcassidy2000/math/blob/173887dae8742b45813cc5c68f849f4e273dc859/research/gilbreath-mod-five-sharp-width-all-scales-span.md) and [span-202 census](https://github.com/eliottcassidy2000/each-problem/blob/97c205206dac435e4fc1267f6f04253065a667f3/gilbreath/mod-five-span-202-exact-composite-wheel-and-ten-trillion-scan.md) leave this next span to check. At scale 1 and minimum half-gap 5, word 211 gives the reflection-invariant offsets

    0,18,36,56,80,98,108,128,138,156,180,200,218,236.

## Complete blocker wheel

The least prime cutoff for a CRT progression forcing **all 105 skipped even offsets composite**, while allowing all fourteen marked offsets, is **71**. At that cutoff exactly four of the ten eligible small-wheel entrance classes through 13 extend to a complete cover. In half-offset units the allowed initial forbidden classes are (2,b,3,4,c) at (3,5,7,11,13), with b in {1,2} and c in {3,6,7,8,11}. The successful pairs (b,c) are (1,6),(1,7),(2,7),(2,8). Reflection j -> 118-j pairs the two b=1 successes with the two b=2 successes.

For one solution, the following pairs (p,a) impose N = -2a mod p:
    
    (3,2), (5,1), (7,3), (11,4), (13,6), (17,8), (19,3), (23,7), (29,5), (31,12), (37,1), (43,39), (47,8), (59,13), (61,27), (41,3), (53,14), (67,57), (71,33).

Together with odd parity this is N = 378801212303604285859928993 mod 557940830126698960967415390. For N>71 the divisors in this certificate are proper. Simultaneous primality of the fourteen remaining forms is still required; it would follow from Dickson, since no other prime can obstruct these forms identically (all primes up to 71 divide the progression step, and larger primes exceed the number of forms).

The exact lower test checks all ten entrances at cutoff 67 (1,182 search nodes). At every branch, a maximum matching assigns one remaining offset per unused prime. Adding the sum of the largest possible extra coverage per prime gives an upper bound for any completion: select one representative per prime and charge other covered offsets to that prime's largest available class. Branch on the remaining prime's multicover class or reserve that prime for singleton matching. Removing offsets as soon as covered avoids duplicate accounting. This is exact even if two classes in a proposed cover overlapped, because each offset could have been assigned to just one of them.

## Exact local-weight ratio

For marked offsets S let ν_S(p) be the number of occupied classes mod p. The singular-series ratio from the 202 forward shape to the 236 shape is

    product_p (p−ν_236(p))/(p−ν_202(p)) = 35211237165/23416988672 = 1.503662048874...

Reflection does not change ν. Both packets have fourteen marks, so the denominators (1−1/p)^14 cancel. For p>236 the offsets are distinct in both packets and all factors cancel. The only nontrivial triples (p,ν_202,ν_236) are:

    (5,4,3) (11,9,10) (13,10,8) (17,10,12) (19,9,11) (23,12,8) (29,13,12) (31,12,9) (37,13,14) (41,12,11) (53,13,14) (59,14,13) (71,13,14) (83,13,14) (89,12,14) (101,13,14) (109,14,12).

This comparison counts only local weights for marked primality. It does not price the 105 skipped offsets or imply that either template occurs.

## Ordered scan

No start $N\le 10^{13}$ supports all fourteen marked primes, even if extra primes between marks are allowed. Exhaustive CRT enumeration through 29 leaves 157,658,169 candidate starts above 251 in 102,000 classes modulo 6,469,693,230. Filtering through 251 leaves 192,634; none passes the strong base-two test at every mark. Starts $2\le N\le251$ were checked by trial division, so coincidence of a mark with a small wheel prime is not discarded. Strong base-two failure certifies compositeness; no positive primality claim relies on passing that test.

The first wheel survivor with thirteen actual marked primes, verified by trial division, starts at **1,813,590,533,021**. Its missing mark +36 factors as 500179 × 3625883. The unmarked prime offsets are +12, +158, +170, +182 and +198. It is not a consecutive-prime sighting, nor is this the first claimed thirteen-prime near hit without the wheel-survivor condition.

## Replays

The cover proof and its four surviving entrance classes can be checked independently of the scan:

```js
const O=[0,9,18,28,40,49,54,64,69,78,90,100,109,118],U=Array.from({length:119},(_,i)=>i).filter(i=>!O.includes(i));
function ptest(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
const allowed=p=>Array.from({length:p},(_,a)=>a).filter(a=>!O.some(x=>x%p===a));
function solve(cap,only){
 const P=Array.from({length:cap+1},(_,p)=>p).filter(p=>p>13&&ptest(p));
 let prefixes=[[]];for(const p of [3,5,7,11,13])prefixes=prefixes.flatMap(q=>allowed(p).map(a=>[...q,[p,a]]));
 if(only)prefixes=prefixes.filter(x=>String(x)===String(only)); let visits=0;
 for(const pref of prefixes){
  const R=U.filter(x=>!pref.some(([p,a])=>x%p===a));
  const B=R.map((x,i)=>1n<<BigInt(i)),ALL=(1n<<BigInt(R.length))-1n,opts=P.map(p=>allowed(p).map(a=>[a,R.reduce((m,x,i)=>x%p===a?m|B[i]:m,0n)]).filter(([a,M])=>M));
  const pop=n=>{let c=0;while(n){n&=n-1n;c++;}return c;};
  const linked=R.map((x,i)=>P.flatMap((p,j)=>O.some(y=>y%p===x%p)?[]:[j]));
  function go(i,T,extras){
   visits++;
   if(!T)return extras;
   const match=Array(P.length).fill(-1);let cov=0;
   function aug(k,seen){for(const j of linked[k])if(!(used&(1n<<BigInt(j)))&&!seen[j]){
    seen[j]=true;if(match[j]<0||aug(match[j],seen)){match[j]=k;return true;}
   }return false;}
   let used=0n;for(const [j] of extras)used|=1n<<BigInt(j);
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
const small=[3,5,7,11,13];
let pre=[[]];for(const p of small)pre=pre.flatMap(q=>allowed(p).map(a=>[...q,[p,a]]));
if(pre.length!==10||solve(67).ans||solve(67).visits!==1182||
   pre.filter(q=>solve(71,q).ans).map(q=>[q[1][1],q[4][1]].join(":")).join(",")!=="1:6,1:7,2:7,2:8")
 throw Error("cover replay");
```

```js
function hunt(L,rev=false){
 const S=[0,18,36,56,80,98,108,128,138,156,180,200,218,236],
 O=rev?S.slice().reverse().map(t=>236-t):S;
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
    const Q=[];for(let d=0;d<=236;d+=2)if(trial(n+d))Q.push(d);
    if(String(O)===String(Q)){consecutive++;if(!firstConsecutive)firstConsecutive=n;}
   }
  }
 }
 return {L,rev,M,w:w.length,crt,after,passed,exact,consecutive,best,witness,firstFull,firstConsecutive,counts};
}
const v=hunt(1e13);
if(v.crt!==157658169||v.after!==192634||v.passed!==0||
   v.witness!==1813590533021||v.best!==13)throw Error("scan replay");
```

Exact ratio replay:
```js
const A=[0,24,48,70,88,100,120,130,150,162,168,178,190,202];
const B=[0,18,36,56,80,98,108,128,138,156,180,200,218,236];
let num=1n,den=1n;
for(let p=2;p<=236;p++){
 let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0){prime=false;break;}
 if(!prime)continue;
 const nu=S=>new Set(S.map(t=>t%p)).size;
 num*=BigInt(p-nu(B));den*=BigInt(p-nu(A));
}
if(num*23416988672n!==den*35211237165n)throw Error("ratio replay");
```

No statement here controls longer spans or the prime-2 wall.
