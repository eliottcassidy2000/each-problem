# Every D/N free-bank row passes the physical pinch gate

This answers the next gate from the [near-transversal lemma](https://github.com/eliottcassidy2000/each-problem/commit/66d0609ff2f3438f03c8640e60360a360cd9766d), using the [exact S613 gate](https://github.com/eliottcassidy2000/math/blob/10a25f484b885cfaf010fb3b8352817baa7048a0/04-computation/lrc_dimension_descent_salience_s613.py). It complements the [folded odd-pair width result](https://github.com/eliottcassidy2000/each-problem/commit/ebdd2043e4e07cc18bf9cb85b3944c2179111ade): that result treats a supplied high-core interval and an arbitrary odd pair. Here an entire named family has an explicit physical interval and phase, requiring no width comparison.

Let n≥3, C=2n−1, K=n−1. Take the upper representative in each odd lower shell and also in shell K if n is odd; the remaining even lower shells flip freely. For a row V write p=min V, q=max V. Then p≥2 and q=2n−2 since the first shell is fixed upward. At the pair-sum pinch t=1/(p+q), all v t lie in [p/(p+q),q/(p+q)] inside the first turn, and the endpoints attain the minimum. Therefore
```
min_v ||vt|| = p/(p+q) ≥ 1/n,
```
strict unless p=2. Thus the nearly injective full-unit bank found earlier is **entirely D/N/pinch-passing** with the literal least-positive speeds. This does not preserve this pinch after arbitrary carries.

## An additional strict subfamily when p=2

Suppose n is even and the smallest flipped even speed is 2m with gcd(m,2n)=1. Take t₀=a/(2n), a the least positive inverse of m modulo 2n. The only even speeds giving distance 1/n are 2m and 2(n−m); the former is absent and the latter belongs to the fixed high even core. All other even speeds have distance at least 2/n. The only odd speeds that could give distance below 1/n are m and 2n−m. The first is too low to occur as an odd speed in this bank. The second is the replacement of the lower even speed m−1, which was not flipped by minimality of 2m (or is outside the bank when m=1). Hence every present odd speed has distance at least 3/(2n). The unique active even owner has phase −1/n, so moving left a distance 1/(4nq) raises its distance and keeps all others above 1/n. This works even when 2 is present and the first pinch only gives equality. As a corollary for even n≥8 with 3∤n, a strict witness exists for at least 5/8 of the bank: take either 2 flipped, or 2 and 4 unflipped and 6 flipped. Other rows are not classified.

Archive lenses: [S37 tight-U and loose-U split](https://github.com/eliottcassidy2000/math/commit/d3b00cd96230e91441b7debe64aa2ef1ee17b3da), [Erdős #151 same-endpoint pinch paths](https://github.com/eliottcassidy2000/math/commit/fbbf8db9741f976fe43a7793e4883f6176fc4c47), [fixed-anchor owner register](https://github.com/eliottcassidy2000/math/commit/1e07ac82430608a5b794a740a9d98cc6fadee422). Exact replay of all 6,141 rows through n=24 and 2,412 marked strict witnesses:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const norm=(k,D)=>Math.min(k%D,D-k%D);
let rows=0,strict=0;
for(let n=3;n<=24;n++){
 const C=2*n-1,K=n-1,F=[];
 for(let a=1;a<=K;a++)if(a%2===0&&!(n%2&&a===K))F.push(a);
 for(let mask=0;mask<2**F.length;mask++){
  const V=[];let m=0;
  for(let a=1;a<=K;a++){
   const j=F.indexOf(a), flip=j>=0&&((mask>>j)&1);
   if(!m&&flip)m=a/2;
   V.push(j<0||flip?C-a:a);
  }
  const p=Math.min(...V),q=Math.max(...V);
  if(q!==2*n-2||V.some(v=>n*norm(v,p+q)<p+q))throw Error("pinch");
  if(n%2===0&&m&&gcd(m,2*n)===1){
   let a=1;while(a*m%(2*n)!==1)a++;
   const N=2*q*a-1,D=4*n*q;
   if(V.some(v=>n*norm(N*v,D)<=D))throw Error("strict");
   strict++;
  }
  rows++;
 }
}
console.log({rows,strict});
```

No unrestricted Lonely Runner result is claimed.
