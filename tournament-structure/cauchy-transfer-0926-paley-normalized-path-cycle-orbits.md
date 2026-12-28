# Transfer 926: the Paley path quotient has a cyclic closure register

Historical [S18f](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0) highlights the ratio 1729 at Paley order 11 and asks what comes next. A genuine marked path quotient, rather than the j(i)+1 numeral, supplies an exact decomposition and congruence at every Paley prime.

Let p=3 mod4 be prime and let the arc x->y mean y−x is a nonzero quadratic residue mod p. The square-affine subgroup G acts on directed Hamilton paths freely and transitively on first oriented edges. It has order p(p−1)/2. Every G-orbit of Hamilton paths has exactly one representative starting 0,1. Write f_p(t) for the number of normalized paths ending at t. Then H/|G|=sum_t f_p(t). No claim about equality of G and the full automorphism group is needed for this normalization.

## Exact endpoint law on the closed portion
A normalized path closes to a directed Hamilton cycle iff −t is a square. Let
```
R_p=sum_{−t square} f_p(t),  M_p=(p−1)/2.
```
Then R_p=c_p/M_p, where c_p is the number of directed Hamilton cycles modulo rotations. Moreover
```
R_p = 1 mod p,
f_p(t)=f_p(t^-1) when −t is a square,
product_{−t square} (−t)^f_p(t) = 1 in F_p^*.
```
Proof: each Hamilton cycle has p rooted paths, so division by pM_p gives R_p=c_p/M_p. On a normalized closed path, shift cyclically by one position and apply the unique square-affine renormalization sending the new first arc to 0->1. This acts with order dividing p. A fixed normalized cycle must have all successive increments in a common geometric ratio u in the square group. Cyclicity gives u^p=1 and u^(p−1)=1, hence u=1. The sole fixed point is the arithmetic progression 0,1,...,p−1. All other orbits have size p, giving the congruence. The cyclic sequence of normalized terminal marks along a closed path satisfies −t_i = (previous increment)/(current increment), so their product telescopes to one; the fixed progression also has −t=1. Reversal of the vertex sequence combined with negation is a directed-cycle involution. Renormalize its first edge −t, a square: the terminal mark changes to t^-1. This proves the paired endpoint law.

## Exact computation, including p=23
| p | normalized H | closed R_p | open normalized count |
|---:|---:|---:|---:|
|3|1|1|0|
|7|9|8|1|
|11|1729|1101|628|
|19|6857869865|3817640437|3040229428|
|23|62293308207033|34011633996156|28281674210877|

At p=23 total H=15760206976379349 and c_23=374127973957716. Thus 1729 is a genuine freely normalized path count, but its arithmetic successor is not a small genus or Ramanujan number; the closed/open split is the extra structural register. For p=23 the closed count obeys R−1=23*1478766695485. Full marked endpoint row t=0,...,22:
```
0,0,2553606416914,2553618604788,2552900786487,2819507669181,3102086149802,2819554879607,3102697335873,2554107204639,2819554879607,3419293663178,3102770278075,2553606649578,2819507669181,3418474630467,3102661727191,2819708540767,3103619057530,2819708540767,3418474630467,3419293663178,3418555229756
```
All nonresidue reciprocal pairs agree; the product relation evaluates to 1.

## Independent compressed subset DP
Pin the first 0->1 arc. For each remaining end vertex j store only subsets containing it, removing its bit to halve the dense storage. Each state counts directed extensions exactly. All intermediate counts and normalized sums fit within safe integer bounds in this computation; the final total is multiplied using BigInt. Reproduction (JavaScript):
```javascript
function paley(p) {
 const n=p-2, N=1<<n, sq=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));
 const D=Array.from({length:n},()=>new Float64Array(N>>1)),
       low=Array.from({length:n},(_,i)=>(1<<i)-1);
 function ix(s,i){return (s&low[i])|((s>>>(i+1))<<i)}
 const adj=Array.from({length:n},(_,i)=>{
   let x=0; for(let j=0;j<n;j++) if(sq.has((j-i+p)%p)) x|=1<<j;
   return x;
 });
 for(let j=0;j<n;j++)if(sq.has(j+1))D[j][0]=1;
 for(let s=1;s<N;s++)for(let v=s;v;v&=v-1){
   let i=31-Math.clz32(v&-v), val=D[i][ix(s,i)];
   if(val)for(let w=adj[i]&~s;w;w&=w-1){
      let c=w&-w,j=31-Math.clz32(c),k=ix(s|c,j),z=D[j][k]+val;
      if(!Number.isSafeInteger(z))throw Error("overflow"); D[j][k]=z;
   }
 }
 let f=[0,0,...D.map(a=>a[a.length-1])];
 let Hnorm=f.reduce((a,b)=>a+b,0);
 let R=f.reduce((s,a,i)=>s+(sq.has((p-i)%p)?a:0),0);
 if(!Number.isSafeInteger(Hnorm)||R%p!==1)throw Error("check");
 return [f,Hnorm,R,BigInt(Hnorm)*BigInt(p*(p-1)/2),BigInt(R)*BigInt((p-1)/2)];
}
for(let p of [3,7,11,19,23]) console.log(p,paley(p));
```
This is an exact all-prime modular congruence and marked cycle quotient, plus finite numerical evidence, not a j-invariant relation, Paley maximality or proof of the unrestricted Chan–Pak spectrum.
