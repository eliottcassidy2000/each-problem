# The 1729 Paley quotient: orbit decomposition and a prime-power voltage count

AI-assisted continuation of [S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e), actual duplicate broadcast read. The archived Paley-11 count 95095/55=1729 is exact, but its two quotients (automorphism order and triangular number) are the same affine action, not independent evidence of a universal maximum. This note does not claim a global order-11 extremum. The archive's suggestion maxH~2^n times Jacobsthal is also not an asymptotic theorem: the uniform expectation gives maxH>=n!/2^(n-1), so maxH/J_n divided by any fixed exponential tends to infinity.

## Affine marked orbits
For q=p^d=3 mod4, Paley T_q on F_q has i→j iff j-i is a nonzero square. Its explicit automorphism subgroup G consists of x→ax+b, a nonzero square, of order g=q(q-1)/2. This is the triangular number T_(q-1), independently of whether G is the full automorphism group. It acts freely on ordered Hamilton paths, because a path names every vertex. Thus H/g is always integral. By the action on initial vertex and endpoint difference square class, write A,B for the number of paths from 0 to respectively a fixed square or a fixed nonsquare. Then H/g=A+B. Closing iff the difference is a nonsquare gives C=(q-1)B/2 Hamilton cycles (up to rotation).

The stabilizer of a directed Hamilton cycle embeds in the cyclic group of rotations of its q positions. Any affine element with multiplier a!=1 is conjugate to a scalar and has order dividing q-1, coprime to q. Thus every nontrivial element of a cycle stabilizer is a translation, and the stabilizer is either trivial or a single translation subgroup of order p (the additive group has exponent p). Let F count cycles fixed by translation by one. Every translation line has the same fixed count: square multipliers send any line to any other, since -1 is a nonsquare and belongs to the prime field. A cycle cannot be fixed by two distinct lines. Consequently
```
C_sym = ((q-1)/(p-1))*F
C ≡ C_sym mod g
F is divisible by (q/p)*(p-1)/2.
```
The last claim follows because the symmetric cycles have orbit size g/p. This is a literal first-sheet quotient count, not a statement about arbitrary cyclic graphs.

For d=1 a translation-fixed Hamilton cycle must have constant step, so F=(p-1)/2, C≡(p-1)/2 mod g, hence B≡1 mod p. Literal endpoint DP gives
```
p     A           B          H/g
3     0           1          1
7     1           8          9
11    628         1101       1729
19    3040229428  3817640437 6857869865
```
All B satisfy B=1 mod p. In particular the 1729 count at p11 consists of 628 nonclosing path orbits, one path orbit belonging to the one constant-step cycle orbit, plus 100 free cycle orbits contributing 11 path orbits apiece. 1101=1+100*11; total C=5505, of which 5 are constant-step, the remaining 5500 split into 100 affine orbits.

## Prime-power voltage refinement
For m=q/p, let L=F_p*1 and consider its m additive cosets. A Hamilton cycle fixed by a nontrivial translation along L, rooted at 0, necessarily has a transversal block of m consecutive vertices. The translation is a rotation of order p, so the m-step rotation is translation by some a in L\{0}; hence one block meets each coset exactly once. Conversely a directed path through one representative of each coset, starting at0, followed by an arc to a in L\{0}, gives a translation-invariant Hamilton cycle by repeating the block translated by i a, i=0..p-1. This is a bijection, since the root and direction determine the first block. Count F by a subset DP on coset masks and full last vertex, then sum arcs into all nonzero a in L. This is a smaller exact voltage calculation than enumerating Hamilton cycles on q vertices.

At q=27, F_27=F_3[t]/(t^3-t-1) (irreducible by testing the three possible roots). Integer DP on 9 cosets of size3 gives counts into a=0,1,2 respectively 785133,784557,785709; the zero voltage is deliberately excluded. Hence
```
F=1570266
C_sym=13 F=20413458
number of translation-symmetric cycle orbits = C_sym/(351/3)=174474
C ≡0 mod351.
```
The last is an exact congruence for the whole order-27 Hamilton cycle count without computing that count, and it differs from the prime case C≡(p-1)/2. The 1152 difference between the two nonzero voltage classes is retained by the named voltage read.

### Reproducible JS exact DP for the q=27 voltage bank
```js
const p=3,q=27,m=9,ds=x=>[x%3,Math.floor(x/3)%3,Math.floor(x/9)%3],
enc=a=>a[0]+3*a[1]+9*a[2],mod=x=>(x%3+3)%3;
function add(a,b){return enc(ds(a).map((u,i)=>mod(u+ds(b)[i])))}
function neg(a){return enc(ds(a).map(x=>mod(-x)))}
function mul(a,b){
 let u=ds(a),v=ds(b),r=Array(5).fill(0);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i+j]+=u[i]*v[j];
 for(let k=4;k>=3;k--){r[k-2]+=r[k];r[k-3]+=r[k]}
 return enc(r.slice(0,3).map(mod))
}
let Q=new Set;for(let x=1;x<q;x++)Q.add(mul(x,x));
let N=1<<m,d=Array.from({length:N},()=>Array(q).fill(0n));d[1][0]=1n;
for(let s=1;s<N;s++)for(let i=0;i<q;i++)if(d[s][i])for(let j=0;j<q;j++){
 let cos=Math.floor(j/3);
 if(!(s>>cos&1)&&Q.has(add(j,neg(i))))d[s|1<<cos][j]+=d[s][i]
}
let end=[0n,0n,0n];
for(let i=0;i<q;i++)for(let v=0;v<3;v++)if(Q.has(add(v,neg(i))))end[v]+=d[N-1][i];
if(end.join(",")!=="785133,784557,785709")throw Error("voltage");
```
Also independently enumerated the 32 skew step sets of Z/11; the largest H over those circulants is 95095, for quadratic residues and their converse. This does not settle the unrestricted tournament maximum.
Archive lenses: [named Moore spectral fibers](https://github.com/eliottcassidy2000/math/commit/c7ecc5871ce58520b5ccab51d29201dbb803d582), [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The peer Burnside connected-cycle gas motivated keeping the stabilizer type, not just the total quotient. No new Chan–Pak or Fermat-prime proof.
