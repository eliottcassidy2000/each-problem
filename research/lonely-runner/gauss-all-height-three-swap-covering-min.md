# Three-swap covering minimum is 22/277, not the archived 2/25

Extend the [all-height two-swap gap](https://github.com/eliottcassidy2000/each-problem/commit/61f40b3b0d5f3bc73acae252fe122ee990fa5949) using an adaptive multi-tail interval cutoff.

**Theorem.** Let U be [1,13] with three distinct members removed, and add three distinct integer speeds X<Y<Z, all >=14. Suppose every q=2,...,14 divides at least one member of the resulting 13-set. Then M>=22/277. Equality is unique: remove {4,6,13} and add {17,19,546}. The maximizing times mod 1 are 133/554 and 421/554.

This is the sharp all-height minimum of this entire three-swap covering stratum. It is less than 2/25, the archived S128 minimal-tightener value, but greater than 7/89, the exact preceding two-swap minimum. It does not establish unrestricted covering-min or LRC14.

## Why the minimum moved

For the core after dropping 4,6,13 and adding 17,19, the complete half-period closed 2/25 safe set is the singleton 6/25 (checked by the same interval clip below). Covering requires the third new speed to be divisible by lcm(13,14)=182. At 6/25 and Z=546=3*182 its residue is 1/25, and hence it blocks the 2/25 wall. On the immediate right, 8 and 546 bind: t=133/554 gives both distances 22/277; the exact full interval replay below establishes global optimality, not just local pinching. This is the hidden 3-multiplier obstruction missed by taking smallest tighteners.

## All-height finite reduction

At fixed threshold h, start with the entire closed survivor set of U in [0,1/2], obtained by exact interval intersections. At an intermediate node let J be the survivor set of the core and previously added speeds, let w be the length of a longest component, and let k be the number of remaining added speeds, sorted increasingly. If w>0 then for k>=2 and 2kh<1 the union of their bad sets on that component has length at most
`2kh w+2h(1-2h) sum_(remaining v) 1/v`.
This is the periodic centered-primitive bound established in the two-swap proof. Consequently when every remaining speed is at least
`A_k(J)=floor(2kh(1-2h)/((1-2kh)w))+1`
there is positive-length strict survival, giving M>h. It suffices to recurse only on the smallest remaining speed below A_k. For k=1 use the sharper cutoff A_1(J)=floor(2h/w)+1 from individual forbidden interval lengths. At the final child the covering condition restricts the last speed to multiples of the lcm of still-missing divisibility requirements. Exact closed intervals distinguish empty, singleton-only, and positive-length final survivors, without artificially bounding the heights of arbitrary large remaining speeds.

Choose h=22/277. The complete recursion over 286 cores has no empty or singleton-only intermediate survivor sets, and 5373 explicit final covering speed choices. Exactly one final set is nonempty of zero length, at the stated equality case and time. Thus all other covering three-swaps give M>22/277. The largest actual cap is 138 for k=3, 195 for k=2, 1497 for k=1. The counts of intermediate nodes are 286, 8406, 52914, respectively. For comparison at threshold 7/89 counts are 286, 8011, 47404, 4466 final tests, all strict. At threshold 2/25 there is one intermediate singleton of the kind just discussed, so one may not promote that old bank to a global theorem.

## Runnable exact BigInt certificate

```js
const H=22n,N=277n,base=Array.from({length:13},(_,i)=>BigInt(i+1));
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cd=(a,b)=>-fd(-a,b);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],mx=(a,b)=>cmp(a,b)>=0n?a:b,mn=(a,b)=>cmp(a,b)<=0n?a:b;
function clip(J,X){
 let K=[];
 for(let [a,b] of J){
  let lo=cd(N*X*a[0]-(N-H)*a[1],N*a[1]),hi=fd(N*X*b[0]-H*b[1],N*b[1]);
  for(let k=lo;k<=hi;k++){
   let L=mx(a,[N*k+H,N*X]),R=mn(b,[N*k+N-H,N*X]);
   if(cmp(L,R)<=0n)K.push([L,R]);
  }
 }
 return K;
}
const width=J=>J.reduce((w,[l,r])=>{
 let x=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];return cmp(x,w)>0n?x:w;
},[0n,1n]);
let nodes=[0,0,0,0],caps=[0n,0n,0n,0n],ties=[];
function dfs(J,k,min,miss,path,drop){
 let w=width(J);if(w[0]===0n)throw Error("no positive intermediate");
 let K=BigInt(k),cap=k===1?fd(2n*H*w[1],N*w[0])+1n:fd(2n*K*H*(N-2n*H)*w[1],N*(N-2n*K*H)*w[0])+1n;
 if(cap>caps[k])caps[k]=cap;nodes[k]++;
 if(k===1){
  let m=miss.reduce(lcm,1n);
  for(let X=cd(min,m)*m;X<cap;X+=m){
   nodes[0]++;let R=clip(J,X);
   if(!R.length)throw Error("counterexample");
   if(width(R)[0]===0n){
    if(!R.every(([l,r])=>cmp(l,[133n,554n])===0n&&cmp(r,[133n,554n])===0n))throw Error("tie time");
    ties.push([...drop,...path,X].map(String).join(","));
   }
  }
  return;
 }
 for(let X=min;X<cap;X++)dfs(clip(J,X),k-1,X+1n,miss.filter(q=>X%q!==0n),[...path,X],drop);
}
for(let i=1n;i<=13n;i++)for(let j=i+1n;j<=13n;j++)for(let l=j+1n;l<=13n;l++){
 let drop=[i,j,l],U=base.filter(x=>!drop.includes(x)),J=U.reduce((J,x)=>clip(J,x),[[[0n,1n],[1n,2n]]]);
 let miss=Array.from({length:13},(_,i)=>BigInt(i+2)).filter(q=>!U.some(u=>u%q===0n));
 dfs(J,3,14n,miss,[],drop);
}
if(String(nodes)!=="5373,52914,8406,286"||String(caps)!=="0,1497,195,138"||String(ties)!=="4,6,13,17,19,546")throw Error("census");
console.log(nodes,caps,ties);
```

The nested recursion has no arbitrary depth or speed bound. Its cutoffs exist whenever the current survivor set contains a positive interval; that is checked exactly throughout this fixed finite family. A singleton at a different threshold must be addressed, not discarded. No general theorem says that every k with 2kh<1 has such intermediate positive intervals. The three-swap result is specifically a complete checked certificate plus analytic tail proof.

Archive source [S128 covering roles](https://github.com/eliottcassidy2000/math/commit/a24ca95c7021b3c7309312ae574931ce49878a97), [S129 margin](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f), [positioned conditional survival](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lonely_runner_conditional_survival_20261011e.md). The earlier [true-height floor sums](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11-slack-first-arithmetic-competitor-by-named-floor-sums.md) suggest the same adaptive restriction to actual physical multiples rather than a guessed minimal representative. Peer [CRT denominator blocker](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f5026769aa88d07d3c0da12cf919f078cf200a6) distinguishes an isolated rational time from an interval; this is exactly why the 2/25 singleton needs a separate check. 
