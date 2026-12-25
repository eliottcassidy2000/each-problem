# Weighted repair with three literal midpoints: 175/131

Refines the [245/177 physical residual bound](https://github.com/eliottcassidy2000/each-problem/commit/c363443711c390cd8c4f772b7d32545b38c42aee) on the same 22 residual pairs. The improvement prices the actual two endpoints of the fixed color's matching jointly, rather than charging their selection probabilities separately. This is not asserted sharp.

Keep that note's LP normalization: fractional shore cost 1, residuals 1,a,b with 0<a<=b<1, weights w1,w2 for deleting the two fractional centers, and s the cheaper-endpoint cost of the residual-1 matching. Let D=lcm(den(a),den(b)); every shore coordinate is i/D for 0<=i<=D. Put B=Db and A=Da.

## Two simultaneous matching charges

For each integer A<=j<B apply a randomized complementary threshold pair with sum b: use j/D+epsilon on one shore and (B-j)/D-epsilon on the other, choosing their order by a fair coin, with epsilon smaller than the mesh. This covers every edge of residual >=b. At x=i/D the selection probability is
```
f(i/D) = (1[i>=j+1]+1[i>=B-j])/2.
```
Let L=max_{i>=1} f(i/D)/(i/D). Let gamma=max_{i+k=D} (f(i/D)+f(k/D)), and let G be the maximum of L and all the slopes
```
(f(i/D)+f(k/D)-gamma)/((i+k)/D-1),   i+k>D.
```
These are finite exact rational tests. For a residual-1 matching edge x+y>=1, its two selection probabilities cost at most gamma+G(x+y−1). Charge this inequality at the lesser endpoint weight, and treat the excess endpoint weights and unmatched sites with f(x)<=Gx. Disjointness gives the b-round shore cost at most
```
G−(G−gamma)s.
```
The affine matching envelope is exact for each of the tested threshold laws under these aggregate charges; it does not identify an extremal graph.

There is a second, independent charge from the same threshold. Put u=j/D and K=D/2. If neither matched endpoint exceeds u, the selection sum is at most one. If exactly one exceeds u, the sum is at most 3/2 and its excess above u is >=1/D. If both exceed u, it is at most two and the combined excess is >=2/D. In all cases,
```
f(x)+f(y)<=x+y+K((x-u)_+ + (y-u)_+).
```
The same cheaper-endpoint split now gives shore cost <=L−(L−1)s+K C_u, with C_u=sum_v w_v(x_v−u)_+. Because u>=a and clipping the no-center-deletion threshold at a gives M<=(1-C_a)/a, we have C_u<=1−aM for M the minimum of all available repair bounds. Thus this second b-round cost is bounded by L−(L−1)s+K(1−aM).

Use each of these b-round alternatives after paying w1. This adds to the previous lower bounds for w1 the positive parts of
```
M+(G−gamma)s−G,
(1+Ka)M+(L−1)s−(L+K).
```
As before w1+w2>=M−s and total fractional cost is 1+(b−a)w1+(1−b)(w1+w2). Add the affine pieces for every j and optimize at polygon vertices exactly. The largest bound across the 22 residual pairs is **175/131**, at (4/7,5/7); the next is 231/173 at (6/11,7/11), and all other pairs are <=4/3. The one-fractional-center case is already <=4/3.

## Exact replay

Run the [44-pair replay](https://github.com/eliottcassidy2000/each-problem/commit/681ccd82454f4e30e4d1d7f504646a2e40465a9f) through construction of pairs, and the [245/177 replay](https://github.com/eliottcassidy2000/each-problem/commit/c363443711c390cd8c4e48b86034664538c42aee) through the physical filter. Replace its optimizer starting at const half by:

```js
const half=Q(1n,2n),four=Q(4n),bound=Q(3n,4n);
let best=one,out=[];
for(const [a,b] of pairs.values()){
 const h=pos(D(one,T(two,a))),inv=I(one,b);
 const L=[[one,z,z],[one,z,one],[z,one,one],[h,a,one]];
 const F=[[z,z,z],[z,one,inv]]; // value alpha*s+beta*M-gamma
 const delta=pos(D(a,half));
 if(cmp(b,half)>=0n)F.push([D(one,T(four,pos(D(bound,b)))),A(one,T(two,a)),A(four,T(four,delta))]);
 if(cmp(b,half)>0n){
  const den=a[1]*b[1]/gcd(a[1],b[1]), T0=(2n*den*b[0]/b[1]-den); // equals 2*den*(b-1/2)
  const V=Q(den,2n*((T0+1n)/2n)),L0=cmp(V,two)>0n?V:two;
  const K=Q(den,2n*(den/2n+1n)-den);
  F.push([D(L0,one),A(one,T(K,a)),A(L0,T(K,A(one,T(two,delta))))]);
 }

 if(cmp(b,a)>0n){
  const den=a[1]*b[1]/gcd(a[1],b[1]), A0=den*a[0]/a[1], B0=den*b[0]/b[1];
  for(let j=A0;j<B0;j++){
    const fr=i=>Q(BigInt(i>=j+1n)+BigInt(i>=B0-j),2n);
    let LL=z;for(let i=1n;i<=den;i++){let z0=I(fr(i),Q(i,den));if(cmp(z0,LL)>0n)LL=z0;}const K=Q(den,2n);
    F.push([D(LL,one),A(one,T(K,a)),A(LL,K)]);
    let gamma=z;
    for(let i=0n;i<=den;i++){const q=A(fr(i),fr(den-i));if(cmp(q,gamma)>0n)gamma=q;}
    let G=LL;
    for(let i=0n;i<=den;i++)for(let k=den-i+1n;k<=den;k++){
      const q=I(D(A(fr(i),fr(k)),gamma),Q(i+k-den,den));if(cmp(q,G)>0n)G=q;
    }
    F.push([D(G,gamma),one,G]);

  }
 }
 for(const [u,v,w] of F)for(const [U,V,W] of F)L.push([D(u,U),D(v,V),D(w,W)]);
 let top=one;
 for(const [u,v,w] of L)for(const [U,V,W] of L){
  const det=D(T(u,V),T(U,v));if(cmp(det,z)===0n)continue;
  const s=I(D(T(w,V),T(W,v)),det),M=I(D(T(u,W),T(U,w)),det);
  if(cmp(s,z)<0n||cmp(s,one)>0n||cmp(M,one)<0n||cmp(A(T(h,s),T(a,M)),one)>0n)continue;
  let f=z;for(const [u,v,w] of F){let g=D(A(T(u,s),T(v,M)),w);if(cmp(g,f)>0n)f=g;}
  const cost=A(one,A(T(D(b,a),f),T(D(one,b),D(M,s))));
  let ratio=I(M,cost);if(cmp(ratio,top)>0n)top=ratio;
 }
 if(cmp(top,best)>0n)best=top;
 out.push([a.join("/"),b.join("/"),top.join("/"),Number(top[0])/Number(top[1])]);
}
if(pairs.size!==22||best.join("/")!=="175/131")throw Error("replay");
console.log(best.join("/"));
```

The [two-scale literal rails](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0) likewise keep overlapping endpoints until the charge is formed. Archive lenses: [prime-packet puncture charts](https://github.com/eliottcassidy2000/math/commit/5aaa8232aecd80ce177ea2e22eaca7811ce07075) suggest selecting the better finite observer without requiring a universal single chart; [witness attainment](https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20) distinguishes a candidate envelope from an attained feasible maximum; [tight-locus rigidity](https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3) motivates testing only the two remaining near-tight residuals. This remains a prescribed-repair bound; it does not give the frequency of cheap covers in true maxima, either signed mean, or the fixed-length asymptotic.
