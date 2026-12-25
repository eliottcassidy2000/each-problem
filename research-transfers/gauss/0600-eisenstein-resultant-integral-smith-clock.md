# Transfer 600 — integral Eisenstein clock distinguishes two physical packing resultants

Source [KPS S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) and its [actual script](https://github.com/eliottcassidy2000/math/commit/7629c2a65ca6537b9a92d4773eb22ddaf8b1ea64). The earlier [Eisenstein reflection analysis](https://github.com/eliottcassidy2000/each-problem/commit/ea43c20c9aceb72899af3bcc270b331b60129791) identifies the norm ambiguity; [Cauchy's prime fence](https://github.com/eliottcassidy2000/each-problem/commit/add9b8e6496eab7a3bacbc605a2d8778ed7b1006) keeps its two coordinates. We ask what the integral resultant matrix retains beyond both scalar factors.

For a packing polynomial P(x)=Σ α_i x^i put (a,b,c)=(Σ_(i≡0)α_i,Σ_(i≡1)α_i,Σ_(i≡2)α_i), S=a+b+c=P(1), u=a−c, v=b−c and N=u²−uv+v². Multiplication by P in Z[x]/(x³−1) is the integral circulant with columns (a,b,c),(c,a,b),(b,c,a). Its determinant is S N by evaluation at 1,ω,ω², the source's resultant. Assume SN≠0.

## Exact Smith decomposition

Let d=gcd(a,b,c) and e=gcd(a²−bc,b²−ac,c²−ab). Then its positive Smith factors are
`d, e/d, |SN|/e`.
Proof: the first determinantal divisor is the content, and the nine 2×2 minors are precisely the three displayed expressions up to sign and repetition. The last divisor is |SN|. This is the integral lift, not merely the real Fourier spectrum.

The scalar/Eisenstein coordinate lattice is exactly
`{(S,u,v) ∈ Z³ : S≡u+v mod3}`,
since c=(S−u−v)/3. In particular the 3-primary Smith exponents have a literal seam correction:
`v3(d)=min(v3(u),v3(v),v3(S−u−v)−1)`
with v3(0)=∞ and ∞−1=∞. The adjugate has coordinates (N,S(u−v),−Sv): multiply by the conjugate on the Eisenstein component and by N on the scalar component. Applying the same content formula to its columns gives
`v3(e)=min(v3(S)+min(v3(u),v3(v)), v3(N−S(u−2v))−1)`.
Together with v3(SN), this yields all three primary exponents, including the glue at the ramified prime. Away from 3 the coordinate lattice splits by integral local CRT, so the Smith factors of the direct scalar S and multiplication by u+vω determine the primary multiset. The latter 2×2 matrix has determinantal divisors gcd(u,v), N. This is an exact finite integral chart, not a global absolute shtuka.

## Physical nine-site collision with the same S and N

A random search found the following labeled row out-neighbor masks; independent direct cycle and path enumeration verifies:

| Board | row masks | (α1,α2,α3) | H | S | N | Smith |
|---|---|---|---:|---:|---:|---|
| A | 96,309,1,407,421,332,286,103,133 | 262,91,1 | 897 | 355 | 52381 | 1,1,18595255 |
| B | 384,469,97,135,141,219,409,4,188 | 263,88,3 | 903 | 355 | 52381 | 1,7,2656465 |

Both boards are strong. The common norm is 7²·1069 and the determinant is 18,595,255. For A, (u,v)=(-89,171) is primitive at 7; for B, (-84,175) is divisible by 7, so the two local elementary divisors of the Eisenstein multiplication differ despite identical total valuation. The extra 7 in the second Smith factor sees a split-prime assignment absent from both scalar factors. The source's integer resultant alone therefore cannot recover the integral clock. This is a witness, not a minimum-order claim.

### Standalone exact replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(const A of [[96,309,1,407,421,332,286,103,133],[384,469,97,135,141,219,409,4,188]]){
 const n=A.length,C=[];
 function walk(s,v,m,d){
   if(d>=3&&d%2&&(A[v]>>s&1))C.push(m);
   for(let x=s+1;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))walk(s,x,m|(1<<x),d+1);
 }
 for(let s=0;s<n;s++)walk(s,s,1<<s,1);
 let b2=0,b3=0;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){
   b2++;for(let k=j+1;k<C.length;k++)if(!(C[k]&(C[i]|C[j])))b3++;
 }
 const [a,b,c]=[1+b3,C.length,b2],S=a+b+c,N=a*a+b*b+c*c-a*b-b*c-c*a;
 const d=gcd(gcd(a,b),c),e=gcd(gcd(a*a-b*c,b*b-a*c),c*c-a*b);
 let H=0;function path(v,m){if(m===(1<<n)-1){H++;return}for(let x=0;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))path(x,m|(1<<x))}
 for(let i=0;i<n;i++)path(i,1<<i);
 const strong=A.every((_,s)=>{let r=1<<s;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(r>>j&1)r|=A[j];return r===(1<<n)-1});
 console.log({coeff:[b,b2,b3],H,S,N,smith:[d,e/d,S*N/e],strong});
}
```

## Archive lenses
* [Tower crossing synthesis](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) suggests retaining the binary/integer and cyclotomic registers simultaneously.
* [Offset tent law](https://github.com/eliottcassidy2000/math/commit/1761b1683b908148acaaabcfea6250e8b628272e) preserves a half-shift seam rather than its scalar aggregate.
* [Arc-count kernel](https://github.com/eliottcassidy2000/math/commit/897716d7341aa12d51a9b1fa2d8a24ef16003e9f) separates physical multiplicities from orbit counts.
The [live split-port decoder](https://github.com/eliottcassidy2000/each-problem/commit/f280b3107b54fd99ef178ba60e335fdeda49a87c) is a compatible direction: retaining the actual prime port is stronger than retaining its norm.
