# 78557 is the first odd multiplier with a cover using at most seven primes; the seven-prime cover is unique

This is a new **cardinality-restricted** minimality theorem, not ordinary Sierpiński minimality. It does not impose a bound on individual prime size, prime order, or smoothness of the period. An adaptive exact search proves its own finite cutoff, using the residual uncovered density. Unlike the [earlier 97-smooth restricted minimality theorem](https://github.com/eliottcassidy2000/each-problem/commit/ba487c58e7d398f0df10baa51e981e672b1ffc12), here the sole restriction is the number of guards.

**Theorem.** Among every odd 1<=k<=78557, the only multiplier with a covering of all positive integer exponents by at most seven fixed primes dividing k*2^n+1 is k=78557. Moreover all seven prime labels are forced: {3,5,7,13,19,37,73}; no cover of six or fewer exists, and this seven-prime cover is unique as a set of rational primes.

## Exact finite search over arbitrary orders

Each active odd prime p with multiplicative order t=ord_p(2) contributes exactly one exponent class r mod t, determined by p|k*2^r+1. If k is odd the term is odd, so 2 never contributes. Multiple primes with the same class are redundant. We can enumerate which exponent classes admit at least one such prime without factoring Mersenne numbers. For t>=1, start V_t=2^t-1, and for every proper positive divisor j of t repeatedly divide V_t by gcd(V_t,2^j-1) until coprime. A prime factor of V_t has order exactly t, and every prime of order t remains with its full valuation. Thus a guard class (t,r) is available iff gcd(V_t,k*2^r+1)>1. This is exact even if the gcd is composite.

Suppose a partial guard bank B is ordered by (t,r), and is not yet a cover. Its union is periodic of modulus L=lcm(t for t in B); let D be the number of uncovered residues in that period. These counts can be evaluated exactly by inclusion-exclusion without listing L residues. An intersection of selected residue classes is nonempty iff every pair of residues agrees modulo the gcd of its moduli, by generalized CRT; if so its size in this period is L/lcm(of the intersection moduli).

If at most R further classes complete B and the least remaining order is t, their entire union has density at most R/t. Consequently D/L<=R/t and

    t <= floor(R*L/D).

Enumerate only available classes no earlier than the last selected one, within this computed bound. Repeat, reducing R by one. Terminate the branch if no uncovered residue remains (actual cover) or R=0 (failure). The recursive depth is finite and every node has finite branching, so this is a complete decision algorithm for arbitrary k and cardinality cap, WITHOUT a priori order or prime bound. Any cover with <=7 guards can be stripped of redundancies and sorted, and each of its successive choices is included by the density inequality. This proves exhaustiveness.

## Exact results

All 39,279 odd k=1,3,...,78557 were independently tested at cap seven. Total 896,818 recursive nodes; largest computed order upper bound was 64. The sole successful leaf over the whole scan:

    k=78557: (t,r)=(2,0),(3,1),(4,1),(9,3),(12,11),(18,15),(36,27).

For k=78557 alone, depth-by-depth node counts at cap7 are 1,3,7,14,22,27,26,11. The bounds at depths0..6 are 7,12,20,24,36,36,36. The actual available classes up to t=36 are as follows, including exact contents gcd(V_t,k*2^r+1) (each prime):

```
t    r    gcd
2    0    3
3    1    7
4    1    5
9    3    73
10   6    11
12   11   13
14   12   43
18   15   19
20   10   41
23   12   47
28   26   29
35   4    71
36   27   37
36   31   109
```

Unique cover plus exact prime contents prove the uniqueness assertion. Its coverage may also be checked directly on the 36 residues. The cap6 scan for this k had depth counts 1,3,5,8,11,9,2, largest bound24, no cover. Every other smaller k is excluded by the global cap7 scan. No claim that any smaller k cannot have a finite cover with more than seven primes, and no implication that a non-covering multiplier admits a prime term. The ordinary minimal Sierpiński problem still requires the five positive prime witnesses.

## Reproducible exact JS

All arithmetic of coverage, primitive gcd, and bounds is BigInt. The only branch restriction at order 300 is a runtime assertion: the observed maximum is 64, so it cannot prune a branch. The loop includes k=1 conservatively.

```js
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
const LC=(a,b)=>a/G(a,b)*b;
const pv=new Map;
function primitive(t){
 if(pv.has(t))return pv.get(t);
 let V=(1n<<BigInt(t))-1n;
 for(let d=1;d<t;d++)if(t%d===0){
  let g,M=(1n<<BigInt(d))-1n;
  while((g=G(V,M))>1n)V/=g;
 }
 pv.set(t,V);return V;
}
function gap(A){
 let L=1n;for(let a of A)L=LC(L,BigInt(a[0]));
 let covered=0n;
 for(let mask=1;mask<(1<<A.length);mask++){
  let good=true,l=1n,n=0;
  for(let i=0;i<A.length;i++)if(mask>>i&1){
   n++;let [a,r]=A[i];l=LC(l,BigInt(a));
   for(let j=0;j<i;j++)if(mask>>j&1){
    let [b,s]=A[j];
    if(BigInt(r-s)%G(BigInt(a),BigInt(b))!==0n){good=false;break;}
   }
   if(!good)break;
  }
  if(good)covered+=(n%2?1n:-1n)*L/l;
 }
 return [L-covered,L];
}
let maxT=0,nodes=0,covered=[],ks=0;
for(let k=1;k<=78557;k+=2){
 let K=BigInt(k),cache=new Map;
 function guards(t){
  if(cache.has(t))return cache.get(t);
  let V=primitive(t),A=[];
  if(V>1n){
   let K0=K%V;
   for(let r=0;r<t;r++){
    if(G(V,K0+1n)>1n)A.push([t,r]);
    K0=(2n*K0)%V;
   }
  }
  cache.set(t,A);return A;
 }
 function dfs(A,low,lr){
  nodes++;let [d,L]=gap(A);
  if(d===0n){covered.push({k,A});return;}
  let rem=7-A.length;if(!rem)return;
  let bound=BigInt(rem)*L/d;
  if(bound>300n)throw Error("unexpected bound");
  let tmax=Number(bound);maxT=Math.max(maxT,tmax);
  for(let t=low;t<=tmax;t++)
   for(const ar of guards(t))
    if(t!==low||ar[1]>lr)dfs([...A,ar],t,ar[1]);
 }
 dfs([],1,-1);ks++;
}
console.log({ks,nodes,maxT,covered});
if(ks!==39279||nodes!==896818||maxT!==64||JSON.stringify(covered)!=="[{\"k\":78557,\"A\":[[2,0],[3,1],[4,1],[9,3],[12,11],[18,15],[36,27]]}]")throw Error("replay");
```

## Why the method offers a new route

It is independent of selecting some fixed smoothness alphabet in advance. To advance to larger cardinalities use the same recursive decision problem; the uncovered marginal density and modulus jointly generate the exact search depth. This could in principle test an asserted bounded covering construction for any smaller multiplier. It cannot settle the unrestricted problem without a separate argument that every composite-only sequence has a cover of finite bounded cardinality. The latter statement is not established; it is a genuine additional hypothesis, not a restatement to be silently assumed.

Three archive lenses:
- [Aliquot-binary landing versus order](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): mark the physical order rather than the existence of a factor; this is why we saturate lower orders out of V_t.
- [Elliptic addition relative-phase budget](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): actual coincidence of two marks requires common congruence; generalized CRT is our joint compatibility test.
- [Exact minimum Golay observer catalog](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e): separate minimum catalog cardinality from the cost of the readings. Here cardinality alone yields a dynamic order bound.

The recent [fixed-anchor smooth-order feasibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/3d73634c80e032cd2214f7430280edbb4faf684b) is a complementary prime-order gcd construction; our search does not assume smoothness, instead proving finite branching from the exact uncovered density.
