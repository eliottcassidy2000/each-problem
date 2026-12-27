# Transfer 624 — S67g: whole integer fugacity family of cyclic Gram Smith groups

[Source](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) discusses spectral products and functional equations. Extend the [unit-fugacity Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/e01e8145a8870d0df00fd0c57de754a169e3436e) to every positive integer fugacity a and odd n=2m+1.

Use h=g^m cyclic generator, P=sum_(j=0)^(n-1) h^j, C=2+h+h^-1, AA*C=1+(n-2)P. On augmentation Lambda, C is unimodular. Let B=B_m(a) satisfy B0=1, B1=1+a, Bj=(2+a)B_(j-1)-B_(j-2), and D=1+a m². In quadratic R=Z[h]/(h²+(2+a)h+1), P=(-1)^m B h^m (trace recurrence, h unit). Therefore Lambda/(I+aAA*)Lambda=(Z/B)^2. In particular the full determinant is D B² and its normalized square root is the exact Morgan-Voyce polynomial, not a heuristic L-function functional equation.

As in the unit case, full cokernel has a three-generator presentation with two B relations and D u+delta=0, where delta is the reduction in R/B of
`a[(n-2)P+1-m² C]/(h-1)`.
This Laurent polynomial has integral coefficients. Write delta=u0+u1 h. The Smith factors are G,B,BD/G, G=gcd(B,D,u0,u1). Set g=gcd(B,D), and let g_clean remove every prime factor dividing a+4. Then the full closed formula is
`G = g_clean * 3^e`,
where e=0 unless 3 divides a+4, and otherwise 
`e=max(0,min(v3(g),v3(n-3)-1))`, with v3(0)=infinity.
 
Proof: modulo g, P=0 and C=-a, so (h-1)delta=0. The determinant of multiplication by h-1 on R is a+4. Every primary part away from a+4 survives unchanged. For prime q dividing both g and a+4, reduction gives h²+(2+a)h+1=(h-1)^2, P(1)=n=0 mod q. Thus q cannot be 2. For q>=5 the derivative of delta at 1 equals a[(n-2)P''(1)-m² C''(1)]/2 ≡ -a m²≠0 modulo q, proving total removal. For q=3 and n divisible9 the same argument works because P''(1)=n(n-1)(n-2)/3 is divisible3. If 3|n but 9 does not divide n, P_n=P_3 sum h^(3j), second factor a unit modulo3 since h=1 in the residue field and n/3 is a 3-adic unit; P_3=-(a+1)h. Hence v3(B)=v3(a+1). For any k<=v3(g), reduce a to -1 modulo3^k (allowed by that valuation); the ring becomes Z[h]/(h²+h+1) mod3^k. Compute delta first integrally at a=-1: (h-1)delta=m²-1 because P_n=0 and C=1. Thus delta=-(m²-1)(h+2)/3; coefficients have common valuation v3(n-3)-1. This proves the displayed e, including n=3 where delta=0. The calculation is polynomial in a before reduction, so the specialization modulo 3^k is legitimate.

Exact independent Laurent coefficient remainders and determinantal divisors verified 4900 cases (all odd n=3..99, a=1..100). Examples n=21,a=8: gcd(B,D) has 3² but only 3 survives in G; n=57,a=26: 3³ falls to 3². At a=1 this reduces to stripping prime5, as before.
```js
function smith(n,z){let m=(n-1)/2,a=BigInt(z),C=Array(n).fill(0n);C[0]=2n;C[1]=C[n-1]=1n;let d=1n+a*BigInt(m*m),N=C.map(v=>a*(BigInt(n-2)-BigInt(m*m)*v));N[0]+=a;let w=[],acc=0n;for(let j=0;j<n-1;j++){acc-=N[j];w.push(acc)}let u=0n,v=0n,x=1n,y=0n;for(let s of w){u+=s*x;v+=s*y;[x,y]=[-y,x-(2n+a)*y]}let B=1n,D=1n+a;for(let i=1;i<m;i++)[B,D]=[D,(2n+a)*D-B];let Q=m?D:B;let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a};let g=gcd(Q,d),r=gcd(gcd(g,u),v);return {n,z,B:String(Q),d:String(d),g:String(g),r:String(r)}}
```
