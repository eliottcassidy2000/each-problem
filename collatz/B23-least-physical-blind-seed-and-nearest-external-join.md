# Least physical B23 blind seed and first external challenger

The independently reported physical example n=17,814,639 sharpens the [positive-Haar bound](https://github.com/eliottcassidy2000/math/commit/b381367bf6ad262b5d0e6ec7574db1e7452df0c6) and the [nowhere-dense refinement theorem](https://github.com/eliottcassidy2000/each-problem/commit/21df38c1abe6fd26d8caff17d78a96552bd225dd). Here is an independent exact finite forward replay, plus the location of the closest external challenger.

Use the shortcut map T(x)=x/2 for even x and T(x)=(3x+1)/2 otherwise. The B23 word has dyadic class n=1,037,423 mod 8,388,608. Its first two positive representatives are **not** physically blind:
- For 1,037,423, the smaller seed 691,615 hits it immediately and then hits its marked endpoint 1,774,541 at step 24.
- For 9,426,031, the smaller seed 8,378,695 first joins at the marked vertex 16,123,448, at steps 26 and 23 respectively. This keeps the even endpoint, rather than discarding it in the odd-to-odd projection.

For the third representative n=17,814,639, the last pre-descent vertex is y=34,281,400 at step 26. Its next value is 17,140,700, below n, and it reaches 1 at shortcut 97. Scan all odd seeds through 19,023,739, checking the possibly even y at every intermediate halving. Among all 9,511,870 odd starts in this range, **exactly three** reach y:
```
17,814,639     the original seed
18,057,691     already on its path (step 19)
19,023,739     the first seed outside that path
```
The last is 1,209,100 above n. It reaches y in 15 shortcut steps and first meets the original path at **28,535,609**, at its step 1 versus the original's step 12. No smaller even seed provides another challenger below this bound: any even seed below 19,023,739 reduces to an odd seed strictly below n, which the scan already excludes. A join to any vertex of the original pre-descent prefix would reach y by following its suffix. This proves that n is the *least positive representative in the B23 cylinder* with no smaller-seed join in the marked prefix, that the obstruction lasts until first descent, and that even on the larger side an internal vertex and a fresh external challenger are distinct minima. The result neither assumes convergence above the checked bank nor claims that the orbit stays join-free after descent.

## Exhaustive replay on positive integers

Only below-bank odd states are cached. Status 1 means terminal 1 without certificate target; status 2 means the target was physically encountered. Between odd states every halving is inspected before discarding it. Each completed run resolves at the target or at a cache leaf already verified by induction. A safe-integer check is made before every chain of exact even halvings, and an explicit per-query cap makes any unresolved calculation fail rather than count as negative.

```js
function audit(n,y,lim=n+2){
 const A=new Uint8Array((lim+1)>>1);A[0]=1;
 let steps=0,H=0,maxChain=0;
 function next(x){let t=3*x+1;if(!Number.isSafeInteger(t))throw Error("unsafe height");do{t/=2;if(t===y){steps++;return y;}}while(t%2===0);steps++;if(t>H)H=t;return t;}
 const found=[];
 for(let m=1;m<=lim;m+=2){
  let x=m,path=[],end=0,ticks=0;
  while(!end){
   if(x===y){end=2;break;}
   if(x<=lim&&(end=A[(x-1)>>1]))break;
   if(x<=lim)path.push((x-1)>>1);
   x=next(x);
   if(++ticks>10000)throw Error("paths");
  }
  for(let j of path)A[j]=end;
  if(path.length>maxChain)maxChain=path.length;
  if(end===2)found.push(m);
 }
 return {n,y,lim,steps,H,maxChain,found};
}
const cases=[
 [1037423,1774541,1037425,[691615,819691,922153,1037423]],
 [9426031,16123448,9426033,[8378695,9426031]],
 [17814639,34281400,19023739,[17814639,18057691,19023739]]
];
for(const [n,y,lim,claimed] of cases){
 const z=audit(n,y,lim);
 if(z.found.join()!=claimed.join())throw Error("target fiber");
 console.log(z);
}
function receipt(n,t){
 let x=BigInt(n),p=[x];
 for(let j=0;j<t;j++){x=x%2n?(3n*x+1n)/2n:x/2n;p.push(x);}
 return p;
}
const P=receipt(17814639,97),Q=receipt(19023739,15);
if(P[26]!==34281400n||P[27]!==17140700n||P[97]!==1n||
P.slice(1,27).some(x=>x<17814639n)||Q[15]!==P[26])throw Error("orbit");
const j=P.slice(0,27).findIndex(x=>Q.includes(x));
if(j!==12||Q.indexOf(P[j])!==1||P[j]!==28535609n)throw Error("first join");
```

The third replay took 16,041,613 odd transitions and its largest observed odd height was 20,114,203,639,877. Integer seed and time are both part of the witness. Three archive links: [exact first-hit handoffs](https://github.com/eliottcassidy2000/math/commit/0915fc128199b846b5accd93d10aec1342afab8d) separate the first crossing and the endpoint; [apex-path block semigroup](https://github.com/eliottcassidy2000/math/commit/7319c023bc4f8f2981947cc815ee37dc12d5fa7e) separates shared suffix assembly from the reachable initial bank; [shared-endpoint assembly pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish new witnesses from reusing an endpoint already in the same path.
