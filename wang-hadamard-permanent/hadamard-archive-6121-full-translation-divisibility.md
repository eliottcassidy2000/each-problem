# Full translation-power divisibility, not just defining-prime blindness

Source [permanent orbit compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wang_hadamard_permanent_orbit_compression_20261210/README.md). Instead of attempting to make the defining prime a nonvanishing certificate, keep the entire free orbit size.

**Theorem.** Let any finite group G act on the row and column set X of an invariant integer matrix A. Suppose X=F disjoint union Y, where F is fixed pointwise and G acts freely on Y (each nonidentity has no fixed point there). Then
    per(A) = per(A[F,F]) per(A[Y,Y]) mod |G|.
This holds without assuming a p-group or signs. In particular for every odd prime power q=p^f=1 mod 4, the Paley II Hadamard has permanent divisible by q, not merely p. The q=9 construction even has exact 3-adic valuation 3. This is a divisibility result, not a nonvanishing result.

## Proof
Partition all bijections into those carrying F onto F and those not doing so. The first sum factors as the product of the two indicated permanents. Any permutation in the second set that commutes with a nonidentity g would necessarily preserve that element's fixed set, which is precisely F. Contradiction. Hence conjugation by G acts freely on every permutation in the second set. The weight is invariant under conjugation, so its total is a multiple of |G|. The argument works over any commutative coefficient ring with integer multiples interpreted there.

For the Paley II conference matrix, write C finite rows indexed by the field and one infinity. Translations preserve C, fix infinity and act freely on each of the two finite copies in the doubled Hadamard
    H=[[C+I,C-I],[C-I,-C-I]].
The fixed block is [[1,-1],[-1,-1]], whose permanent is exactly zero. Thus all fixed-block-preserving permutations cancel exactly, and the others have free translation orbits of size q. This works for every extension depth. In fact one may pair the fixed-block-preserving permutations by swapping the images of the two infinity indices: the signs of the two products are opposite and all other weights are unchanged. The pairing preserves each exact translation stabilizer.

There is an exact quotient certificate. Pick a representative for each free permutation orbit by using the first of the two infinity rows mapped to a finite column (in order of their two copy labels) and translating that column to field zero in its copy. Such a row exists for every permutation not preserving F, and the representative is unique. Consequently per(H)/q equals a signed sum of permanents of pinned minors. If the first infinity row maps to field zero in either finite copy, use its two one-row minors; otherwise the first infinity row maps to one of the two infinity columns and the second maps to zero in either copy, giving four two-row minors, with their pinned sign factors. This formula keeps at most six pinned minor terms, with no division by q. It may be evaluated modulo p even though the original orbit compression is blind. It does not presently give a uniform nonzero quotient modulo p.

## Finite exact controls
For q=5, direct permanent is -46080, congruent to 45 modulo 125, valuation 1 at 5. For q=9, Ryser's exact modular formula gives 135 modulo 243, proving v_3=3 (135=27*5). Compute the field as F_3[i] with i²=-1. No full integer permanent is needed for the latter statement.
```js
function conf(q){
 let add,neg,mul;
 if(q==9){
  add=(x,y)=>(x%3+y%3)%3+3*((Math.floor(x/3)+Math.floor(y/3))%3);
  neg=x=>add(x,x);
  mul=(x,y)=>{let a=x%3,b=x/3|0,c=y%3,d=y/3|0;return (a*c+2*b*d)%3+3*((a*d+b*c)%3)}
 }else{
  add=(x,y)=>(x+y)%q;neg=x=>(q-x)%q;mul=(x,y)=>x*y%q
 }
 let squares=new Set(Array.from({length:q-1},(_,i)=>mul(i+1,i+1)));
 let chi=x=>x==0?0:squares.has(x)?1:-1;
 return Array.from({length:q+1},(_,i)=>Array.from({length:q+1},(_,j)=>i==j?0:i==q||j==q?1:chi(add(i,neg(j)))))
}
function H(q){
 let C=conf(q),N=q+1;
 return Array.from({length:2*N},(_,i)=>Array.from({length:2*N},(_,j)=>{
  let c=C[i%N][j%N],d=i%N==j%N?1:0;
  return i<N&&j<N?c+d:i>=N&&j>=N?-c-d:c-d
 }))
}
function ryser(A,mod){
 let n=A.length,s=Array(n).fill(0),last=0,total=0;
 for(let i=1;i<1<<n;i++){
  let m=i^(i>>1),b=31-Math.clz32(m^last),sign=(m>>b&1)?1:-1,prod=1;
  for(let j=0;j<n;j++){s[j]+=sign*A[j][b];prod=prod*s[j]%mod}
  total=(total+(i%2?-prod:prod))%mod;last=m
 }
 return (total+mod)%mod
}
for(let [q,mod,target] of [[5,125,45],[9,243,135]]){
 let A=H(q);
 for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++){
  let s=A[i].reduce((v,x,k)=>v+x*A[j][k],0);
  if(s!=(i==j?A.length:0))throw Error('not Hadamard')
 }
 if(ryser(A,mod)!=target)throw Error('wrong modulus');
 console.log(q,mod,target)
}
```

Three archive lenses: [normalizer action reconstruction](https://github.com/eliottcassidy2000/math/commit/0746e3e5c12d852e4a4790a9b3a6df6f16fcf918), [finite Fourier-to-chain profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [named source-slice residual](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md). The [peer's d,2d central-orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb) similarly distinguishes a fixed central part from freely moving paired parts. Here the fixed two-site permanent vanishes, forcing the full orbit size into the integer divisibility. The arbitrary Hadamard nonvanishing conjecture remains open.
