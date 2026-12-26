# Radius two closes at the same twin-prime boundary 2339

Transfer 535 from [kind-pasteur S128c93](https://github.com/eliottcassidy2000/math/commit/092c007b8a90e2c888b68d99dfd806e8cd1f8482), the finite-field descent proposal. Its pure-shell diagnosis used biased greedy samples and does not establish a global shell theorem. Here we prove an exact **local shell theorem**, extending [one exchange](https://github.com/eliottcassidy2000/each-problem/commit/b96d328028082e794c17bf168b266ea65d6e66ed) and answering the requested simultaneous-replacement question.

**Theorem:** For every prime p>2339, any improper 13-element folded speed set within at most TWO substitutions of any dilate of AP={1,...,13} or GW={1,...,11,13,24} is itself a dilate of AP or GW. The bound is sharp: p=2339 has the extra one-exchange 12→36. There is no inverse theorem for sets outside radius two, no claim about unrestricted Lonely Runner, and no assumption about distribution of actual safe primes.

Set k=floor(p/14), fold x=min(x mod p,p−(x mod p)). Improper means for every p-grid time some speed has fold(vx)<=k. Multiplying the speeds by any nonzero residue permutes grid times. Fix the canonical AP or GW, delete a prescribed pair, leaving 11 speeds, and call the two unknown replacements w1,w2. The single-exchange case was already proved. All actual folded speeds are distinct and nonzero. Use p>=2341 throughout.

## I. A literal low-order Fourier carrier

For each of the 156 two-deletion cards, the remaining 11 speeds have a private strict-good interval I in [0,1/2] of length ell>=1/176; exact endpoint computation below. The least maximum cell length occurs for GW deletion {6,8}. There are L>=p ell−1 consecutive integer grid indices inside I. At least half of those must be covered by one new speed w (choose a majority; overlaps harmless). The nonnegative trigonometric polynomial

cos^4(pi t) = [3+4 cos(2pi t)+cos(4pi t)]/8

is >=9/10 on the centered danger interval ||t||<=1/14. For a completely rational check of this inequality, pi<22/7 and cos x>=1−x²/2 imply cos(pi/14)>=4681/4802, whose fourth power >9/10. Hence the run-average cos^4 for this w is >=9/20, and one of the normalized geometric sums S_m=(1/L)sum_{x in run} exp(2pi i m w x/p), m=1,2, has |S_m|>=3/25. Indeed 4Re S_1+Re S_2>=3/5.

The geometric sum bound |S_m|<=p/[2L fold(mw)] (sin(pi u)>=2u for 0<=u<=1/2) gives a scaling q in {1,2} and the first new folded carrier b=fold(qw)<=25p/(6L). For p>=2341 and ell>=1/176, b<=792 by direct rational arithmetic. This is the key finite-field mechanism, not a generic sum-product estimate. It keeps the literal first two frequencies and uses cover density >1/7.

## II. Both carriers become uniformly bounded

Scale the entire cover by q. The known 11 speeds become q times the surviving card; an open strict-good interval is I/q of length ell/q. Suppose b>=2q/ell. This interval has room for an entire strict-good b-cell of length delta=6/(7b). On its p-grid indices the other new carrier c alone must cover. As in the earlier one-edit slope lemma, its centered residues have a fixed adjacent difference c, giving
c<=p/[7(p delta−2)].
Since p>=2341>14*792/5, the denominator is positive and c<b. If c were also >=2q/ell, exchanging roles would force b<c by the same argument (p>14c/5). Impossible. Thus at least one of the two scaled carriers, call it b again, satisfies b<2q/ell.

Now finite rational arithmetic handles that smaller b. For each card, each q=1,2 and each integer b<2q/ell distinct from the known speeds, intersect the base strict-good intervals with those of b. Every one of the 63,585 candidates has a strict-good interval, longest certified length delta>=9/7840 (the minimum 252/219520 on AP deletion {6,10}, q=2,b=80). In particular the p-grid contains enough consecutive points and the other carrier c satisfies
c <= floor(2341/[7(2341 delta−2)]).
The right side follows from p/(p delta−2) decreasing in p; it bounds c for all p>=2341. The largest finite bound is 486. All candidates are consequently smaller than p/2, and no sign folding ambiguity remains. We did not appeal to any continuous 12-speed theorem.

## III. Closing the bounded bank

For every candidate (q,b,c) above, distinct from the other speeds, intersect the base+b strict intervals with c's. Exactly 2,169,558 candidate checks. In 720 cases the strict-good set is empty. Divide the resulting ordinary integer speeds by their gcd: exactly 360 reduce to AP, 360 to GW. Thus these are genuine dilates after undoing q modulo p.

Every other candidate has a strict-good open interval of positive length eta. A p-grid point exists in it whenever p eta>1. The largest needed cutoff is 5314 (private witness length112/595056=1/5313 on AP deletion {1,6}, q=2,b=2,c=138). Only 233 candidate interval sets have eta<=1/2341, so only those can survive at primes in [2341,5313]. For each such candidate and each possible prime not already eliminated by p eta>1, test all strict intervals (a/b,c/d): a grid point exists iff (floor(pa/b)+1)d<pc. Exact 38,264 candidate-prime cards, **zero** improper hits. Hence no new orbit arises at ANY prime >=2341. Fraction comparisons in the replay are integer cross-products; the largest speed is under704 in the second-stage bank, endpoint denominators <=9856 and products of interval numerators with other denominators <5e15<2^53. Arithmetic is exact, not floating threshold fitting.

## Replay

The following compact code reproduces the interval banks and finite cutoff. It includes candidate counts and archive family normalization; no global cover search is required.

```js
function safe(V){
 let es=[[0,1],[1,2]];for(let v of V)for(let j=0;j<=Math.ceil(v/2);j++)for(let s of [-1,1]){let a=14*j+s,b=14*v;if(a>0&&2*a<b)es.push([a,b])}
 es.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let arr=[];for(let i=1;i<es.length;i++){let [a,b]=es[i-1],[c,d]=es[i];if(c*b-a*d<=0)continue;let A=a*d+c*b,B=2*b*d;if(V.every(v=>{let t=v*A%B;return 14*Math.min(t,B-t)>B}))arr.push([a,b,c,d])}return arr}
function intersect(I,v){
 let out=[];for(let [a,b,c,d] of I){let j0=Math.floor(v*a/b),j1=Math.floor(v*c/d);for(let j=j0;j<=j1;j++){let e=14*j+1,f=14*v,g=14*j+13;
 let lo=a*f>=e*b?[a,b]:[e,f],hi=c*f<=g*d?[c,d]:[g,f];if(hi[0]*lo[1]>lo[0]*hi[1])out.push([lo[0],lo[1],hi[0],hi[1]])
 }}return out
}
function maxLen(I){let n=0,d=1;for(let [a,b,c,e] of I){let x=c*b-a*e,y=b*e;if(x*d>n*y){n=x;d=y}}return [n,d]}
function maxOverlap(I,v){let n=0,d=1;for(let [a,b,c,e] of I){let j0=Math.floor(v*a/b),j1=Math.floor(v*c/e);if(j1-j0>=2){let x=12,y=14*v;if(x*d>n*y){n=x;d=y}continue}for(let j=j0;j<=j1;j++){let f=14*v,a1=14*j+1,c1=a1+12;let lo=a*f>=a1*b?[a,b]:[a1,f],hi=c*f<=c1*e?[c,e]:[c1,f];let x=hi[0]*lo[1]-lo[0]*hi[1],y=hi[1]*lo[1];if(x*d>n*y){n=x;d=y}}}return [n,d]}
const base=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]],P=2341;
let first=0,tests=0,remains=0,rare=[],threshold=0,types={},gcd=(a,b)=>b?gcd(b,a%b):a;
for(let fam=0;fam<2;fam++)for(let i=0;i<13;i++)for(let j=i+1;j<13;j++){
 let B=base[fam].filter((_,x)=>x!==i&&x!==j),[ln,ld]=maxLen(safe(B));if(176*ln<ld)throw Error("ell");
 for(let q of [1,2]){
  let left=B.map(x=>q*x),J=safe(left),bmax=Math.ceil(2*q*ld/ln)-1;
  for(let b=1;b<=bmax;b++)if(!left.includes(b)){
   first++;let I=intersect(J,b),[dn,dd]=maxLen(I);
   if(P*dn<=2*dd)throw Error("private");
   let cmax=Math.floor(P*dd/(7*(P*dn-2*dd)));
   for(let c=1;c<=cmax;c++)if(c!==b&&!left.includes(c)){
    tests++;let [xn,xd]=maxOverlap(I,c);
    if(!xn){remains++;let V=[...left,b,c].sort((a,b)=>a-b),g=V.reduce(gcd),key=V.map(x=>x/g).join(",");types[key]=(types[key]??0)+1;continue}
    threshold=Math.max(threshold,Math.floor(xd/xn)+1);
    if(P*xn<=xd)rare.push({xn,xd,I:intersect(I,c)});
   }
  }
 }
}
let primes=[];for(let p=P;p<threshold;p+=2){let ok=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){ok=false;break}if(ok)primes.push(p)}
let checks=0;for(let z of rare)for(let p of primes){if(p*z.xn>z.xd)break;checks++;if(z.I.every(([a,b,c,d])=>(Math.floor(p*a/b)+1)*d>=p*c))throw Error("survivor")}
console.log({first,tests,remains,types,threshold,rare:rare.length,checks});
// first63585,tests2169558,remains720, AP360,GW360,threshold5314,rare233,checks38264
```

Three archive lenses: [slow-fast phase subtraction](https://github.com/eliottcassidy2000/math/commit/eb61f11d10bd2cb36582d7947f87f292bbdb9a1c) justifies a physical carrier read; [bounded midpoint private witnesses](https://github.com/eliottcassidy2000/math/commit/05853e7162f858fb58fa7fcb3733305891de1987) motivates taking a strictly good contiguous interval before counting; [marked multiplier context rank](https://github.com/eliottcassidy2000/math/commit/8a2243386553538b45ac8d831498e5851ad3659f) demands a literal residue scaling rather than a scalar moment. The exact Fourier degree two is a meaningful analogue of the user's degree-two versus degree-three studies: one majority carrier forces a low-frequency witness, and the second carrier is bounded by that witness. The result does not furnish the missing global claim that every improper set lies within radius two. For radius three the same density argument needs a higher-degree trigonometric majorizer; the smaller-carrier argument would also need a new control of the two residual unknowns.

## Scope check against the archived safe-prime samples
The sample's exact-shell reading at 839 and 983 does not classify *all* covers: at 839, AP10→20 and AP12→36 (and their corresponding GW edits) are improper; at 983, AP12→36 is improper. The 719 one-exchange scan gives no extra edit. Independently verified these exceptional folded speed sets are NOT common dilates of AP or GW by testing all h scalings. The p2339 witness AP12→36 is likewise not a dilate: enumerate the h=1169 common scalings of each known family. This certifies sharpness for the radius-two orbit statement, rather than just distinct fixed-base masks. The safe-prime observation in S128c93 concerns greedy reachability and cannot be promoted to a global exact-shell theorem at 700.

## Stronger normalization: all late residuals reduce to TWO earlier one-swap cards
Recheck each of the 233 strictly-good interval survivors at 2341 after dividing its integer carrier by the gcd of all 13 speeds, which is a legitimate nonzero residue scaling at the relevant primes. Of the 233, only 146 normalized cards still have maximum strict interval length <=1/2341. They are exactly two distinct ordinary sets: AP6→69 (50 representations), and AP12→36 (96 representations). Their interval cutoffs are 2657 and 2521 respectively, the same earlier one-swap thresholds. Thus the apparent cutoff 5314=2*2657 came from doubling the first set before normalizing; it is not an independent new arithmetic obstruction. The sharply checked one-swap result already excludes both from all p>=2341; this provides a second, compressed final test of the theorem.

Consequence for the source's proposed mod-p descent: IF a global argument were to put every improper tuple within Hamming radius two of some AP/GW dilate at a bank of primes >2339, the bounded-defect Newton upgrade would no longer be required. This theorem collapses that whole local neighborhood to exact shell membership, so the exact-dilate cage-lift can be applied directly at those primes, subject to its stated grid and height premises. The missing global radius-two assertion is still substantial; this is a conditional simplification of Wall A, not its solution.
