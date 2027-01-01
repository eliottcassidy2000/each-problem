# Exact finite compiler for admissible bounded-gap words

2027-01-01. Extends Euler's fixed-word CRT product from the Gilbreath thread. Modular admissibility only; no occurrence assertion for actual primes.

Let a finite increasing set A of integers be admissible when |A mod p|<p for every prime. Define L(K) as the largest cardinality of such A with consecutive gaps at most K, where K>=1. Then L is finite and primitive-recursively computable. In particular:
K:       1  2  3  4  5  6  7  8  9
L(K):    1  2  2  6  6 19 19 41 41.

## Exact block compiler

For squarefree W containing every prime <=K+1, there is a cyclic gap >K between units: integers 2,...,K+1 are each divisible by one of those primes, so the next unit after 1 is at least K+2. Split the periodic unit sequence at every gap >K. Normalize each maximal block by subtracting its first element, retaining only distinct patterns. This is a finite list B_W.

Every locally admissible gap word for the primes dividing W translates into a subset of one of these blocks. Indeed choose one missing class for each p, combine them by CRT into a single translation making all its sites units, and note its gap bound prevents crossing a large gap. Conversely every block is locally admissible and has gaps <=K. Thus the maximal block length is the exact optimum for this finite wheel.

When adjoining a prime p not dividing W, each normalized block b is repeated at translations congruent modulo W with every possible residue modulo p. Remove one class r mod p from b (try r=0,...,p-1), and split the survivors at gaps >K. The union of all resulting normalized blocks is exactly B_(Wp). CRT realizes every trial; old large gaps cannot shrink. Therefore one never needs to enumerate Wp points or enumerate all subsets of a block.

At any stage if every block has length <=B, then primes p>B cannot obstruct any such block: they see at most B residues. Once all primes <=B have been processed, every surviving block is globally admissible. Since maximal length is nonincreasing, termination follows after processing primes at most the INITIAL maximum, itself <=W. The primorial W <= (K+1)! and all loops (including prime tests, bounded product, scans and finite pattern representation) have PR bounds. For a restricted alphabet S subset [1,K], use the same final blocks and longest directed path DP sharing only allowed distances; every globally admissible word embeds in one. K odd is equivalent to K-1 for K>=3, since local admissibility mod2 forces equal parity.

## Exact replay

For K=2 initial W=6 gives 1 distinct block, max 2; next p=5.
K=4 initial W=30 gives 2 blocks, max 6; next p=7.
K=6 initial W=210, before processing p=11,13,17,19,23 respectively the numbers of blocks/max lengths are (4,20),(48,19),(256,19),(733,19),(1120,19). A final witness is
0,4,6,10,16,18,24,28,30,34,40,46,48,54,58,60,66,70,76.
K=8 initial W=210. A direct admissible witness of length 41 is
0,2,6,8,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,180,182,186,188.
It has gaps <=8 and misses a residue class for every prime <=41 (all later automatic). To prove optimality, discard any block shorter than 41 at every stage: subsequent deletion cannot make it longer. Before p=11,13,17,19,23,29,31,37,41,43 the block counts/max lengths are (1,46),(2,43),(4,42),(2,42),(6,41),(6,41),(6,41),(6,41),(6,41),(6,41). Thus 41 is exact.

Runnable JS replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
function split(A,K,lb=1){
 let M=new Map,c=[];
 function save(){if(c.length>=lb){let d=c.map(x=>x-c[0]);M.set(d.join(),d)}c=[]}
 for(const x of A){if(c.length&&x-c.at(-1)>K)save();c.push(x)}save();
 return M;
}
function initial(K,W,lb){
 let U=[];for(let a=0;a<W;a++)if(gcd(a,W)===1)U.push(a);
 let j=U.findIndex((x,i)=>(i+1===U.length?W+U[0]:U[i+1])-x>K);
 if(j<0)throw Error("missing cut");
 let A=[];for(let s=1;s<=U.length;s++){
   let i=(j+s)%U.length;A.push(U[i]+(j+s>=U.length?W:0));
 }return [...split(A,K,lb).values()];
}
function step(B,K,p,lb){
 let M=new Map;
 for(const b of B)for(let r=0;r<p;r++)
   for(const [k,v] of split(b.filter(x=>x%p!==r),K,lb))M.set(k,v);
 return [...M.values()];
}
for(const [K,W,start,lb] of [[2,6,2,1],[4,30,3,1],[6,210,4,1],[8,210,4,41]]){
 let B=initial(K,W,lb);
 for(let t=start;t<ps.length;t++){
   let p=ps[t],m=B.reduce((m,x)=>Math.max(m,x.length),0);
   console.log(K,p,B.length,m);
   if(p>m){
     let w=B.find(x=>x.length===m);
     if(ps.filter(q=>q<=m).some(q=>new Set(w.map(x=>x%q)).size===q))
       throw Error("not admissible");
     console.log(w);break;
   } B=step(B,K,p,lb);
 }
}
```

A number-theoretic consequence is that any sequence of more than L(K) primes all larger than the primorial-stage cutoff and with all consecutive gaps <=K is impossible: a globally inadmissible tuple occupies every residue mod some prime <= its cardinality, so one of its prime entries must equal that prime. More precisely any run of L(K)+1 primes all >L(K)+1 contradicts the theorem (apply local obstruction to this subrun). This does not assert that a maximal admissible word occurs in primes, nor that it occurs consecutively.

Archive parallels: named interval-cover components, finite gap lids and CRT square-signature aliasing. The relevant object is a literal ordered gap support, not the pair energy histogram.
