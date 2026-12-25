# Joint named d and 2d skew-difference histogram

Chronological transfer 591, [Opus S84](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e). The source's flip difference D=I−F satisfies D²=2D; this is an exact parity projector, not evidence for a universal 27% information rate. In fact for a uniform labeled n-tournament H counts Hamilton paths and takes values at most n!, so I(T;H)/binom(n,2) ≤ log₂(n!)/binom(n,2)→0. Its individual arc information vanishes by exchanging the two labels; neither assertion proves an H-spectrum or Hamilton-cycle threshold. Apply the source's projector to the actual orbit bits in the [peer single-difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a).

## Exact two-state joint transfer

Let G be finite abelian of odd order n, S a skew set, d of order l≥3, t=n/l, b=(t−1)/2, r=(l−3)/2. Set A=|S∩(S+d)| and B=|S∩(S+2d)|. Define
```
M(z,w) = [[w,z],[1,zw]]
v(z) = [1,z]
u(w) = [w,1]^T
C_l(z,w) = 2 v(z) M(z,w)^(r−1) u(w)   (r≥1)
C_3(z,w) = 2
P_l(z,w) = tr(M(z,w)^l) − tr(M(−z,w)^l)
Σ_S z^A w^B = C_l(z,w) P_l(z,w)^b.
```
This requires only two states, with two evaluations for the parity projection. At w=1 it recovers the peer's univariate formula.

Proof: the negation-fixed coset <d> is the reversed-complement word determined by the first (l−1)/2 nonzero bits. Let e_i indicate equality of consecutive first-half bits. They are arbitrary independent bits with multiplicity two. Then its distance-d contribution is sum e_i, and its 2d contribution is sum_{i=1}^{r−1}[e_i=e_{i+1}]+1−e_r (the far central seam). For l=3 both are zero. This is exactly the boundary factor C.

Every other coset pairs with its distinct negative. Choose an arbitrary cyclic binary word in one coset. Combined selected-selected counts are respectively the monochromatic distance-one and distance-two edges of that word. Its equality marks e_i around the cycle have odd sum and each allowable mark vector has exactly two preimages. Distance-two equality is equivalent to e_i=e_{i+1}; the product M weights the next equality bit and the preceding contact. Subtracting the signed trace removes even sums and doubles the odd ones. Independence of coset pairs proves the factorization.

## One joint read halves the parity invisibility order

For a paired coset, compare its conditioned equality marks with l independent fair marks. Put R_i=2e_i−1; conditioning on odd sum is exactly product R_i=+1. A=sum e_i, B=sum [e_i=e_{i+1}]. A has Fourier degree one, B degree two. Therefore conditional and unconditioned mixed moments E[(A)_a(B)_c] agree whenever a+2c<l. The first possible total moment order is (l+1)/2, and it is attained: write l=2h+1. Then
```
E_cond[A (B)_h] − E_iid[A (B)_h] = l h! / 2^(h+1).
```
Indeed E_cond f−E_iid f is the full-support Fourier coefficient. At the stated degree equality, all l spin coordinates must occur exactly once. Choose the unmatched vertex in l ways; the remaining even path has one perfect matching, and its h edges can appear in h! orders. Each selected linear or quadratic term supplies coefficient 1/2. This gives precisely the asserted difference, and no lower total moment can contain full support. In contrast B alone has identical distribution before and after conditioning: complementing every equality bit preserves B but swaps the parity sector. The unconditioned comparison here is the paired-coset mark model, not a second physical skew set.

For l≥5 all paired-coset covariances are zero by the degree bound, while the central covariance is exactly −1/4 from the terminal bit (the adjacent-equality terms have zero covariance with each individual bit). Thus Cov(A,B)=−1/4 for every l≥5, independent of t. Since both marginal variances are (n−3)/8, the correlation is −2/(n−3). For l=3, 2d=−d and A=B identically. The exceptional small order, central seam, and joint parity reveal different information. No inference about prime adjacency or homology follows.

## Exact replay

All 348,164 (skew word, nonzero d) cases in cyclic orders 3,5,7,9,11,13,15,17,19,21,25,27 agree with the orbit polynomial. Reproduce by enumerating central e words and odd cyclic e words (the sparse polynomial implementation below evaluates the same two-state factors).

```js
function add(h,a,b,v=1){let k=a+","+b;h.set(k,(h.get(k)||0)+v)}
function conv(h,g){let f=new Map;for(let [k,v] of h){let [a,b]=k.split(",").map(Number);for(let [l,w] of g){let [c,d]=l.split(",").map(Number);add(f,a+c,b+d,v*w)}}return f}
function profile(l,t){let r=(l-3)/2,H=new Map,P=new Map;for(let s=0;s<2**r;s++){let a=0,b=0;for(let i=0;i<r;i++){let x=(s>>i)&1;a+=x;if(i+1<r)b+=x===((s>>(i+1))&1)?1:0;else b+=1-x}add(H,a,b,2)}if(t>1)for(let s=0;s<2**l;s++){let a=0,b=0;for(let i=0;i<l;i++){let x=(s>>i)&1;a+=x;b+=x===((s>>((i+1)%l))&1)?1:0}if(a%2)add(P,a,b,2)}for(let i=0;i<(t-1)/2;i++)H=conv(H,P);return H}
let count=0;for(let n of [3,5,7,9,11,13,15,17,19,21,25,27]){for(let d=1;d<n;d++){let l=1;while(l*d%n)l++;const H=profile(l,n/l);let G=new Map;for(let s=0;s<2**((n-1)/2);s++){let w=new Uint8Array(n);for(let i=1;i<=(n-1)/2;i++)w[(s>>(i-1))&1?i:n-i]=1;let a=0,b=0;for(let i=0;i<n;i++){a+=w[i]*w[(i+d)%n];b+=w[i]*w[(i+2*d)%n]}add(G,a,b);count++}if(G.size!==H.size||[...G].some(([k,v])=>H.get(k)!==v))throw Error([n,d,l])}}
console.log(count)
```

## Archive lenses

- [S67c's actual Ising transfer](https://github.com/eliottcassidy2000/math/commit/263534b8dc4b9728f69f67995e7563af7032d562): now the spin variables are physically named equality marks, not an analogy between H and an energy.
- [Rule 126 suffix stationarity at precision six](https://github.com/eliottcassidy2000/math/commit/dfe21ac64b9d3590100205ff3aec7bdc3d0eead9): retain the boundary direction before closing the word. The central seam is not a cyclic trace.
- [First conditional triangle moment via cut support](https://github.com/eliottcassidy2000/math/commit/74d18c4d039983dadb88fc032757c610af5a66b6): the full parity character first appears when physical support is covered, now by a matching and a singleton rather than a star of wedges.
- [Hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): a genuinely marked joint equation sees a parity sublattice earlier than either scalar moment. The two-state factor is an exact translation of this mechanism.
