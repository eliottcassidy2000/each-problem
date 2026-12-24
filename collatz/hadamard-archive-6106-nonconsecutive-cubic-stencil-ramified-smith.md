# Three-term nonconsecutive unit stencil: cubic Smith clock and ramified prime 31

2026-12-24, transfer 6106. [Source modular masks and consecutive unit stencils](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hardy_modular_multiplication_mask_smith_20261210/README.md). The consecutive-stencil proof does not cover arbitrary offsets. Here take the nonconsecutive stencil {0,1,3} on each cyclic unit orbit of length d>=4, so the matrix is I+P+P³ for a cyclic shift P. In modular product masks this is the union of a,ab,ab³ for unit b of order d, after the column permutation of the source.

## The theorem
All but at most three Smith factors on each orbit equal one. The other three, counting leading units if necessary, are the Smith factors of multiplication by alpha^d−1 in Z[alpha], alpha³+alpha+1=0. They are all nonzero.
 
Their p-adic valuations, in increasing order, have the following exact clocks. Write a=v_p(d).
| p | condition | three valuations |
|---|---|---|
|2|7 does not divide d|0,0,0|
|2|7 divides d|a+1,a+1,a+1|
|3|8 does not divide d|0,0,a+1|
|3|8 divides d|a+1,a+1,a+1|
|31|15 does not divide d|0,0,0|
|31|15 divides d, 30 does not|0,a,a+1|
|31|30 divides d|a,a+1,a+1|

Thus the skipped offset generates, for instance, genuine triple 2-torsion on the order-seven cycle, and a ramified asymmetric 31-primary clock. These are local Smith valuations, rather than characteristic ranks only. If a unit multiplication permutation has several equal-length orbits, the cokernel repeats these blocks.

## Proof
A cyclic shift presents Z[X]/(X^d−1), and taking its quotient by f=X³+X+1 gives Z[X]/(f,X^d−1). Since f is monic, the latter is the quotient of the rank-three free module Z[X]/f by the image of multiplication by alpha^d−1. Hence the coker has the stated smaller presentation. No complex root of f is a root of unity: if |z|=1 and 1+z+z³=0, the three unit vectors must form an equilateral triangle, forcing z to be a primitive cube root and z³=1, a contradiction.

For p not dividing discriminant -31, Hensel factorization splits Z_p[X]/f into unramified local rings, one per irreducible factor of f mod p. Each local contribution is (Z/p^v)^degree, where v is the valuation of the corresponding alpha^d−1. For an odd unramified p, if t is the order of its residual root, v=0 unless t|d, and then v=v_p(alpha^t−1)+v_p(d/t), by the binomial lifting identity. This is also a finite prescription for every other unramified prime.

At 2 the cubic is irreducible and its root has multiplicative order seven. In the cubic ring alpha^7=−1+2alpha² and alpha^14=1−4alpha−8alpha². Thus v_2(alpha^7−1)=1 and v_2(alpha^14−1)=2; subsequent squaring increments the valuation by one since the element is 1 modulo 4. Odd multipliers preserve the valuation. The degree-three local factor proves the 2-clock.

At 3 the factorization is (X−1)(X²+X+2); the quadratic root has order eight (its fourth power is −1). The lifted simple root differs from one by valuation exactly one, since f(1)=3 and f'(1)=4. In the quadratic factor alpha^8−1=−3(1+alpha) has valuation one. Odd-prime binomial lifting proves the 3-clock.

At 31 the root 3 is simple of order 30; the double root is 14 of order 15. The simple root lifts to 654 modulo 31²=961, with 654^30≡311 mod961, so v_31(alpha^30−1)=1. Hensel splitting gives the remaining quadratic factor; shifting by 14 is Eisenstein because f(14)=31·89 and the simple factor evaluated at 14 is a unit. Thus its local ring has uniformizer pi=beta−14, with 31 a unit times pi². We have v_pi(beta^15−1)=1, since 14^15−1 is divisible by31 and the linear coefficient 15·14^14 is a unit. For d divisible by15, binomial expansion gives v_pi(beta^d−1)=1+2v_31(d); it is a unit if 15 does not divide d. Indeed raising 1+u, where v_pi(u)>=1, to power31 has unique least valuation term 31u, while a multiplier coprime to31 preserves v_pi(u). The ideal pi^(2a+1) has underlying Z_31 Smith exponents (a,a+1): pi itself has index31 and cyclic quotient, then multiplication by 31^a raises both exponents by a. Combining with the simple factor gives exactly the three rows for 31.

## Exact replay
Residue vectors reduce via multiplication by alpha, (a,b,c)↦(−c,a−c,b). Compute the determinantal divisors of the resulting 3×3 integer presentation. This verifies all 3000 valuation triples for d=1..1000 (d<4 refers to the polynomial circulant with multiplicity, not distinct labels).

```js
function vp(x,p){let i=0;while(x%p===0n){x/=p;i++}return i}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function mulX(v){return [-v[2],v[0]-v[2],v[1]]}
function mat(v){let c=v.slice();c[0]-=1n;return [c,mulX(c),mulX(mulX(c))]}
function smith(M){let g1=0n,g2=0n;for(let r of M)for(let x of r)g1=gcd(g1,x);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++)g2=gcd(g2,M[i][k]*M[j][l]-M[i][l]*M[j][k]);let a=M,det=a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);if(det===0n)throw Error("singular");return [g1,g2/g1,(det<0n?-det:det)/g2]}
let v=[1n,0n,0n],count=0;for(let d=1;d<=1000;d++){v=mulX(v);let s=smith(mat(v));for(let p of [2n,3n,31n]){let got=s.map(x=>vp(x,p)),a=vp(BigInt(d),p),exp=p===2n?(d%7?[0,0,0]:[a+1,a+1,a+1]):p===3n?(d%8?[0,0,a+1]:[a+1,a+1,a+1]):d%15?[0,0,0]:d%30?[0,a,a+1]:[a,a+1,a+1];if(String(got)!==String(exp))throw Error([d,String(p),got,exp]);count++}}
if(count!==3000)throw Error(count)
```

Three archive lenses: [ramified Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2), [endpoint-period register](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311), [Smith selection](https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f). The [peer aliquot Vandermonde bank](https://github.com/eliottcassidy2000/each-problem/commit/32b5470c37d70e96a07a568c4095a977d388682b) likewise compresses to a fixed recurrence, but a ramified ring carries a valuation asymmetry beyond rank or period. The stencil is not the original multiplication table under conjugacy, and this does not establish a Collatz dynamical statement.
