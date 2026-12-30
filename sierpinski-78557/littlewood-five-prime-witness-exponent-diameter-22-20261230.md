# The five remaining Sierpiński prime witnesses have exponent diameter at least 22

**Unconditional restriction on actual prime witnesses, not an elimination of a multiplier.** Let K=(21181,22699,24737,55459,67607), the [five remaining smaller candidates](https://www.primegrid.com/forum_thread.php?id=10202&menu=top). Suppose each N_i=K_i·2^n_i+1 is prime for some positive exponent n_i. Then

    max n_i - min n_i >= 22.

If equality holds, put m=min n_i. Necessarily

    m=118 mod 360,
    (n_i-m)=(22,0,9,0 or 12,13).

This is genuinely five-way: in the certificate bank, each four-multiplier subfamily has a compatible diameter at most 15, although all five need 22. The result restricts positive-exponent prime witnesses directly. It does not prove that any of them exist.

## Eleven-prime proof with the exact phase lists

Use the bank

    3,5,7,11,13,17,19,31,37,73,331.

Their orders of 2 are respectively 2,4,3,10,12,8,18,5,36,9,30; their least common multiple is 360. Every prime in the bank is less than K_i·2+1. For each multiplier the exact residues of n modulo 360 avoiding all bank primes are:

| k | allowed residues |
|---:|---|
|21181|20,44,68,92,140,164,188,212,260,284,308,332|
|22699|118,190,262,334|
|24737|7,31,103,127,151,223,247,271,343|
|55459|10,46,58,94,118,130,154,166,190,226,238,274,298,310,334,346|
|67607|27,59,99,131,171,179,251|

In a window [m,m+D], a multiplier with allowed residues U_i is compatible iff m belongs modulo 360 to U_i+{-D,...,0}. Thus the common safe-start set is the intersection of five explicitly dilated sets. At D=21 the successive intersection cardinalities are 264,60,29,19,0. At D=22 they are 276,66,34,23,1, the final residue being 118. In this window the five allowable offset lists are respectively {22},{0},{9},{0,12},{13}. This proves the asserted bound and equality structure.

Deleting one multiplier from the five-bank read yields best diameters (13,11,11,15,11), in the stated order of deleted multipliers. These are bank-compatible phase minima, not assertions of simultaneously prime actual terms. The underlying higher-order obstruction is not visible in pairwise compatibility or even all fourfold compatibility.

The eleven-prime bank is inclusion-minimal for this bound. Removing one of its primes gives respective minimum compatible diameters

    (1,2,5,15,4,11,11,15,11,14,15).

Moreover its largest prime 331 is optimal among *all* banks of prime divisors up to a cutoff. The exponent tuple (1412,1414,1423,1414,1427) has diameter 15 and avoids every prime smaller than 331; the bank with 331 removed already proves the lower bound 15. The tuple (500,478,487,490,491) has diameter 22 and avoids every prime at most 331. These two finite witnesses establish the exact sharp cutoff transition, not the prime status of their terms.

## A finite tightening with every small prime, regardless of period

The full prime sieve up to 1,000,000 on n≤720,742 (all orders included) leaves just two diameter-22 configurations with 1≤m≤720,720:

    m=268318: (268340,268318,268327,268330,268331)
    m=588358: (588380,588358,588367,588358,588371)

The second cannot have all five terms prime because

    2,643,947 | 24737·2^588367+1.

Thus at most the first window can be a five-prime witness of diameter 22 in this finite interval. A further bounded sieve up to 50,000,000 found no divisor of any of the five terms in the first window. This is not a primality assertion, just an exact negative factor search. The first window remains undecided by this particular certificate. Other prime search projects may have independently tested these terms.

## Why merely adding independent axes is insufficient

For either allowed offset tuple h, write the five terms as K_i·2^(118+h_i+360t)+1. If a new odd prime p has multiplicative order d=ord_p(2), its forbidden classes for t consist of at most five residues modulo d/gcd(d,360), one per target. A collection of such primes with pairwise coprime reduced orders, each larger than five, therefore cannot rule out the equality pattern: choose one surviving local class at each new axis and use CRT. More generally a block of b primes sharing a reduced order H excludes at most 5b residues, and if H>5b a surviving class remains. This is a precise obstruction to a proof strategy using disjoint unbounded phase axes, not a claim of infinitely many prime witnesses.

## Small exact replay

```js
const K=[21181,22699,24737,55459,67607],P=[3,5,7,11,13,17,19,31,37,73,331],L=360;
function prime(n){for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1}
function pow(a,b,p){let y=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)y=y*a%p;return y}
function order(p){let d=1,x=2%p;while(x!==1){x=2*x%p;d++}return d}
function allowed(Q){return K.map(k=>Array.from({length:L},(_,n)=>n).filter(n=>Q.every(p=>(k*pow(2,n,p)+1)%p!==0)))}
const U=allowed(P);
function read(U,D){
 let A=Array.from({length:L},(_,i)=>i),counts=[];
 for(const u of U){let T=new Set(u.flatMap(x=>Array.from({length:D+1},(_,j)=>(x-j+L)%L)));A=A.filter(n=>T.has(n));counts.push(A.length)}
 return {A,counts};
}
function best(U){for(let d=0;d<L;d++)if(read(U,d).A.length)return d;return -1}
if(P.some(p=>!prime(p))||P.map(order).join()!=="2,4,3,10,12,8,18,5,36,9,30")throw Error("bank");
if(U.map(a=>a.join()).join("|")!=="20,44,68,92,140,164,188,212,260,284,308,332|118,190,262,334|7,31,103,127,151,223,247,271,343|10,46,58,94,118,130,154,166,190,226,238,274,298,310,334,346|27,59,99,131,171,179,251")throw Error("lists");
if(read(U,21).counts.join()!=="264,60,29,19,0"||read(U,22).counts.join()!=="276,66,34,23,1"||read(U,22).A.join()!=="118")throw Error("window");
if(U.map(u=>Array.from({length:23},(_,i)=>i).filter(i=>u.includes((118+i)%L)).join()).join("|")!=="22|0|9|0,12|13")throw Error("offsets");
if(K.map((_,j)=>best(U.filter((_,i)=>i!==j))).join()!=="13,11,11,15,11")throw Error("fourfold");
if(P.map((_,j)=>best(allowed(P.filter((_,i)=>i!==j)))).join()!=="1,2,5,15,4,11,11,15,11,14,15")throw Error("minimality");
const all=Array.from({length:330},(_,j)=>j+2).filter(prime);
for(const [max,t] of [[330,[1412,1414,1423,1414,1427]],[331,[500,478,487,490,491]]])
 if(t.some((n,i)=>all.some(p=>p<=max&&(K[i]*pow(2,n,p)+1)%p===0)))throw Error("cutoff");
if((24737*pow(2,588367,2643947)+1)%2643947!==0)throw Error("factor");
console.log(read(U,21),read(U,22),U);
```

## Finite sieve replay

The modular operations up to p≤10^6 are exact JS integer arithmetic. This adapted [archived exponent clock sieve](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_five_candidates_exponent_clock_20261213.md) retains names and nearby-window information, not only survivor counts. For each prime, order factorization is exact, and baby-step/giant-step is complete in the cyclic subgroup of powers of 2. The final loops certify the two explicit configurations; the optional last test certifies the no-small-factor statement to 50 million.

```js
const KS=[21181,22699,24737,55459,67607],N=720742,B=1000000;
const f=new Uint8Array(B+1),W=KS.map(()=>new Uint8Array(N+1));
for(let p=3;p<=B;p+=2){
 if(f[p])continue;if(p*p<=B)for(let j=p*p;j<=B;j+=2*p)f[j]=1;
 const pw=(a,b)=>{let y=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)y=y*a%p;return y};
 let d=p-1,m=d;
 for(let q=2;q*q<=m;q+=q===2?1:2){
  if(m%q)continue;while(m%q===0)m/=q;
  while(d%q===0&&pw(2,d/q)===1)d/=q;
 }
 if(m>1)while(d%m===0&&pw(2,d/m)===1)d/=m;
 const targets=KS.map(k=>k%p?(p-pw(k%p,p-2))%p:0);
 const active=targets.map(t=>t>0&&pw(t,d)===1);
 if(!active.some(Boolean))continue;
 const b=Math.ceil(Math.sqrt(d)),baby=new Map();let x=1;
 for(let j=0;j<b;j++,x=x*2%p)baby.set(x,j);
 const step=pw(2,(d-b%d)%d);
 for(let i=0;i<KS.length;i++)if(active[i]){
  let x=targets[i];
  for(let j=0;j<b;j++,x=x*step%p){
   const a=baby.get(x);if(a===undefined)continue;
   const r=(j*b+a)%d;for(let n=r;n<=N;n+=d)W[i][n]=1;break;
  }
 }
}
const T=[];
for(let n=118;n+22<=N;n+=360){
 const o=[22,0,9,0,13];
 if([0,1,2,4].every(i=>!W[i][n+o[i]]))
  for(const h of [0,12])if(!W[3][n+h])T.push([n+22,n,n+9,n+h,n+13]);
}
if(T.map(t=>t.join()).join("|")!=="268340,268318,268327,268330,268331|588380,588358,588367,588358,588371")throw Error("census");
console.log(T);
// Optional independent bounded divisor search for the first tuple:
const C=50000000,mark=new Uint8Array((C>>1)+1);
function powmod(a,b,p){let y=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)y=y*a%p;return y}
for(let p=3;p<=C;p+=2){
 if(mark[p>>1])continue;
 if(p*p<=C)for(let j=p*p;j<=C;j+=2*p)mark[j>>1]=1;
 if(p<=B)continue;
 if(T[0].some((n,i)=>(KS[i]*powmod(2,n,p)+1)%p===0))throw Error("unexpected factor");
}
```

## Links and next test

* [The anchored Sierpiński exponent clock](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_five_candidates_exponent_clock_20261213.md) supplies the residue/order bank; the new statistic keeps five independent offsets as one joint marked window.
* [The interval prime-gap fence and marked staircase](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/gilbreath_logarithmic_collar_height_decodes_private_neighbor_marks_20261215.md) distinguish the actual common window from separate marginal counts; here the common window is encoded by literal cyclic dilations.
* [The Selfridge prime-witness nerve](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/selfridge-witness-nerve-infinite-clique-profinite-address.md) uses named intersections with CRT; this result concerns the complementary avoidance sets. Unlike the ordinary congruence nerve, dilation intersections have genuine higher-order obstructions.
* [Deep-order factor sieve for three candidates](https://github.com/eliottcassidy2000/each-problem/commit/46951e7a684fd346739890f49020f6e43d1fd1ea) bounds any finite cover. The present exponent-diameter statement instead applies directly to actual primes if they exist; neither implies minimality.

Next step: either find a large divisor or a Proth witness/rejection for one term in the sole remaining finite equality window, and investigate coupled rather than independent new clock axes. The unrestricted conjecture still requires at least one prime term for each multiplier, with no imposed common-window requirement.
