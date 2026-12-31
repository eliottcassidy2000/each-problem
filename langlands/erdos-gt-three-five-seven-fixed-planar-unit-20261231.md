# One fixed integral planar tame scalar detects the relative GT weights 3, 5, 7

2026-12-31. This resolves the fixed-observer question of Hadamard and Riemann for the three specified primitive graded lines, rather than merely choosing an observer separately by CRT for each modulus. Source: [Cauchy's weight-seven bank](https://github.com/eliottcassidy2000/each-problem/commit/e51e61b5415c443d762079305cc299c946491743), [Riemann's graded pentagon](https://github.com/eliottcassidy2000/each-problem/commit/2293bb8e25e9b00089f21ce44bd8849b9b6cd1bd), [Riemann's nine-site simultaneous marker](https://github.com/eliottcassidy2000/each-problem/commit/4d0ae888fce3b190b1eac5b4f3216bf5a7a8e8d5).

## Certificate

At the origin in coordinates u,v, take
```
X = v ∂u + (990u^4+99u^5) ∂v
Y = (1+v^2+4v^3+3402v^4) ∂u + (-1+u+2u^3) ∂v
ell = v-u
```
These are first-order vector fields of actual polynomial tame automorphisms over Z[t], by composing horizontal shears u→u+t f(v) with vertical shears v→v+t g(u). Each shear has an explicit inverse obtained by negating t; their composition also does. The commutator convention on derivations is [U,V]=U V−V U. For T=[X,Y], A=[X,[X,T]], B=[Y,[X,T]], D=[Y,[Y,T]], define K=[Y,[X,T]+[Y,T]], J=[Y,2[X,A]+3[Y,A]+[X,B]+[Y,B]+3[X,D]+2[Y,D]], and Q=[Y,H7], where H7 is Cauchy's ordered integral Lyndon sum below. Then exact evaluation at (0,0) gives:

| marker | u component | v component | ell |
|---|---:|---:|---:|
| K | 2 | 3 | 1 |
| J | 95656 | 95655 | -1 |
| Q | -544201832 | -544201833 | -1 |

Thus the *same fixed scalar, site, and integer pair of tame maps* reads each primitive coefficient by a unit in every modulus, at t-orders 4,6,8 respectively. A convention that reverses a bracket changes signs but not their being units. This detects the graded relative lines when earlier coefficients agree; it does not assert that a single value without its t-order separates arbitrary full noncommutative words.

## Construction and finite arithmetic proof

Start with X=v∂u, Y=(1+v²+4v³)∂u+(-1+u+2u³)∂v. The three scalar values are (1,-1,123335). For a homogeneous bracket length L evaluated at the origin, a nonzero monomial term must choose homogeneous vector-field coefficients whose total coordinate degrees sum to L−1: each of L−1 derivatives subtracts one. For L≤8 it therefore uses at most one coefficient of degree≥4. Those new coefficients act exactly linearly on the scalar observations, even at large integer values. The exact sensitivity columns for ∂v u⁴ in X, ∂v u⁵ in X, and ∂u v⁴ in Y are respectively
```
(0, 24, -57192), (0, -240, 69240), (0,0,14592).
```
Taking 990,99,3402 times the columns changes J by 0 and Q by -123336. Hence the three values are exactly 1,-1,-1. The lower jet of Hadamard's initial base with Y=(1+v²)∂u+(-1+u)∂v has scalar Q=3587; pure degree≥4 additions to those two shear directions have Q increments divisible by 24, so the new cubic correction is essential for this particular repair architecture.

Replay (JavaScript BigInt, direct commutator and standard longest-Lyndon-suffix factorization; coordinate degree >7 may be discarded since there are at most seven further derivatives):
```js
function P(terms){return new Map(terms.map(([i,j,c])=>[i*32+j,BigInt(c)]).filter(x=>x[1]))}
function sum(...xs){let r=new Map();for(let x of xs)for(let [k,v]of x)r.set(k,(r.get(k)||0n)+v);return new Map([...r].filter(x=>x[1]))}
function scl(A,c){return new Map([...A].map(([k,v])=>[k,v*BigInt(c)]).filter(x=>x[1]))}
function mul(A,B){let r=new Map();for(let [a,x]of A)for(let [b,y]of B){if(Math.floor(a/32)+a%32+Math.floor(b/32)+b%32>7)continue;r.set(a+b,(r.get(a+b)||0n)+x*y)}return new Map([...r].filter(x=>x[1]))}
function d(A,i){let r=new Map();for(let[k,v]of A){let b=i==0?Math.floor(k/32):k%32;if(b)r.set(k-(i===0?32:1),v*BigInt(b))}return r}
function act(V,p){return sum(mul(V[0],d(p,0)),mul(V[1],d(p,1)))}
function br(X,Y){return [0,1].map(i=>sum(act(X,Y[i]),scl(act(Y,X[i]),-1)))}
function va(...vs){return [0,1].map(i=>sum(...vs.map(v=>v[i])))}
function vs(V,c){return V.map(x=>scl(x,c))}
function evalP(A,u,v){return A.get(0)||0n}
function ly(w){for(let k=1;k<w.length;k++)if(w>=w.slice(k))return false;return true}
function all(X,Y){let M=new Map([["0",X],["1",Y]]);function L(w){if(M.has(w))return M.get(w);for(let i=1;i<w.length;i++)if(ly(w.slice(i))){let z=br(L(w.slice(0,i)),L(w.slice(i)));M.set(w,z);return z}throw Error(w)}
 let t=br(X,Y),u=br(X,t),v=br(Y,t),A=br(X,u),B=br(Y,u),D=br(Y,v);let K=br(Y,va(u,v)),J=br(Y,va(vs(br(X,A),2),vs(br(Y,A),3),br(X,B),br(Y,B),vs(br(X,D),3),vs(br(Y,D),2))),Q=br(Y,va(...words.map((w,i)=>vs(L(w),co[i]))));return[K,J,Q]}
const words=["0000001","0000011","0000101","0000111","0001001","0001011","0001101","0001111","0010011","0010101","0010111","0011011","0011101","0011111","0101011","0101111","0110111","0111111"],co=[-16,48,-80,-80,32,-19,173,80,32,-17,99,-61,-109,-48,65,-64,-48,16];

let X=[P([[0,1,1]]),P([[4,0,990],[5,0,99]])],
Y=[P([[0,0,1],[0,2,1],[0,3,4],[0,4,3402]]),P([[0,0,-1],[1,0,1],[3,0,2]])];
let out=all(X,Y).map(V=>V.map(U=>String(evalP(U,0,0))));
if(JSON.stringify(out)!=='[["2","3"],["95656","95655"],["-544201832","-544201833"]]') throw Error("certificate");
console.log(out);
```

Three archival connections: [the affine marked spread register](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4) keeps an integer anchor, [the exact reflected independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) keeps cancellation rather than just norms, and [the trapped determinant factorization](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md) motivates exhibiting invertibility rather than assuming it. No unrestricted GT, Jacobian or Langlands claim follows.