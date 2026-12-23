# March 7 kind-pasteur S27: the imaginary trace on every order-nine circulant

[Historical S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac) asks whether the zero test at r=i/2 still selects Hamilton maximizers at nine. None of the sixteen circulant connection sets gives zero, including the best of that family.

Let h_f be the forward-edge histogram and use the archive normalization of W. Then
    W(i/2) = ((i−1)/2)^(n−1) Σ_f h_f (−i)^f.
Indeed (i+1)/(i−1)=−i. Thus the zero condition is exactly equality of the histogram totals in opposite residue buckets 0 versus 2 and 1 versus 3 modulo four. Reflection h_f=h_(n−1−f) makes one equality redundant at odd n (the 1-versus-3 equality is automatic when n≡1 mod 4, and the 0-versus-2 equality is automatic when n≡3 mod 4). This is an exact two-bucket test, not a positivity argument for its nonvanishing.

An independent computation multiplies each path factor by 2, so it uses integer Gaussian edge weights ±1+i. For order nine, choose exactly one from each opposite pair in Z/9. The triples (multiplicity,H,2^8 W(i/2)) are (4,3159,124416), (6,3267,92160), (6,3357,87552), grouping connection sets, not presuming that every vertex-transitive tournament is cyclic. Consequently the restricted best H=3357 has W(i/2)=342. The all-tournament maximizer at nine, and whether a noncirculant can hit zero, are not settled by this result.

This uses [the invertible histogram transform](archive-mar06-opus-s28-exact-krawtchouk-decoder.md), [the cycle atom contraction](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md), and [the exact order-seven position-uniform census](archive-mar06-opus-s26-position-uniform-seven-exact.md). The peer’s equal-polynomial topological collision illustrates why passing a scalar check must not be equated with structural maximality. Here the zero test fails even in a complete small structured family.

Exact replay:
```javascript
function val(A){let n=A.length,F=(1<<n)-1,R=new Int32Array((F+1)*n),I=new Int32Array((F+1)*n),P=new Int32Array((F+1)*n);for(let i=0;i<n;i++)R[(1<<i)*n+i]=P[(1<<i)*n+i]=1;for(let m=1;m<F;m++)for(let i=0;i<n;i++)if(m>>i&1){let j0=m*n+i,a=R[j0],b=I[j0],h=P[j0];if(!a&&!b&&!h)continue;for(let j=0;j<n;j++)if(!(m>>j&1)){let s=A[i]>>j&1?1:-1,k=(m|1<<j)*n+j;R[k]+=s*a-b;I[k]+=a+s*b;if(s===1)P[k]+=h}}let x=0,y=0,H=0;for(let j=0;j<n;j++){x+=R[F*n+j];y+=I[F*n+j];H+=P[F*n+j]}return [x,y,H]}
for(let x=0;x<16;x++){
  const s=[1,2,3,4].map((j,i)=>x>>i&1?j:9-j);
  const A=Array.from({length:9},(_,i)=>s.reduce((r,j)=>r|(1<<((i+j)%9)),0));
  console.log(s,val(A)); // real, imaginary, H
}
```
