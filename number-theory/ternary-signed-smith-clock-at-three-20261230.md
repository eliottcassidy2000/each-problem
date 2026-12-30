# Signed ternary Smith clocks and exact ramification at three

This is the cubing counterpart of the [dyadic companion-clock proof](https://github.com/eliottcassidy2000/each-problem/commit/8a05ad54fda43845a61d609d786d4f63158d2bab). Take A=[[x,−1],[1,0]], y_i=tr(A^(3^i)), so y_0=x and y_(i+1)=y_i³−3y_i. For ε=±1 define M_(k,ε)=∏_{i<k}(y_i+ε). Then
```
SNF(A^(3^k)−εI) = (|M_(k,ε)|, |2−εx|·|M_(k,ε)|).
```
Indeed for B=A^(3^i) with tr B=y_i, Cayley–Hamilton gives B³−εI=(y_i+ε) B(B−εI), and A−εI has an entry of magnitude 1. This includes zero Smith entries. The coefficient of A in A^(3^k) is M_(k,+)M_(k,−) because B³=(y_i²−1)B−y_i I. Its absolute value is the index of the generated order in Z[A] if nonzero; zero gives a rank drop, not a finite index.

If x≡s mod 3 with s=±1, only the clock ε=−s has any three-adic gain. Its seed contribution is v₃(x−s), and every subsequent factor contributes exactly one: writing z≡0 mod 3, (s+z)³−3(s+z)−s=−3s+3s z²+z³. When x≡0 neither clock gains. At p≠3, any y_i≡±1 immediately maps to ∓2, a fixed trace for cubing, so again at most one factor of the order index is divisible by such a p. This contrasts the indefinitely growing three-adic branch with one-time non-three primes.

## Exact multiplicative order modulo 3^e

For e≥1 let (r,t) be given by
```
x mod 3   r   t
0         4   v₃(x)
1         6   v₃(x−1)
−1        3   v₃(x+1).
```
Then ord_(3^e)(A)=r·3^max(0,e−t), with t=∞ interpreted in the evident way. Modulo 3, the characteristic polynomial and the marked off-diagonal entry show the three exact orders r. If x≡0 use A⁴−I=(A²−I)xA, with A²−I a unit modulo 3. If x≡1 use A⁶−I=(A³−I)(A³+I), with A³−I a unit modulo 3 and signed clock depth v₃(x−1). If x≡−1 use A³−I directly. In each case t is the exact minimum entry valuation of A^r−I. For t<∞ and t≥1, if B=I+3^tU with some entry of U a unit, cubing raises the minimum entry valuation by exactly one. A prime-to-3 power leaves it unchanged, by binomial expansion. This proves the order lift, including the finite-order degeneracies.

Exact replay at −20≤x≤20 of both Smith factors through k=4 and actual orders through e=5:
```js
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const I=[1n,0n,0n,1n];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const det=([a,b,c,d])=>a*d-b*c;
const v=x=>x===0n?Infinity:x%3n===0n?1+v(x/3n):0;
for(let x=-20n;x<=20n;x++){
 const A=[x,-1n,1n,0n];let B=A,M=[1n,1n];
 for(let k=0;k<=4;k++){
  for(const [i,e] of [[0,1n],[1,-1n]]){
   const D=B.map((b,j)=>b-e*I[j]);const d=D.reduce(gcd,0n);
   if(d!==abs(M[i])||abs(det(D))!==d*d*abs(2n-e*x))throw Error("smith");
   M[i]*=B[0]+B[3]+e;
  } B=mul(mul(B,B),B);
 }
 const y=(x%3n+3n)%3n, base=[4,6,3][Number(y)],depth=v(y===0n?x:y===1n?x-1n:x+1n);
 for(let e=1;e<=5;e++){
  const q=3n**BigInt(e), red=a=>a.map(z=>(z%q+q)%q);let B=I,j=0;
  do {B=red(mul(B,A));j++;if(j>6*Number(q))throw Error("order bound");} while(B.some((b,i)=>b!==I[i]));
  if(j!==base*3**Math.max(0,e-depth))throw Error("order");
 }
}
```

Archive comparisons: [Lucas tripling and the Pisano clock](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98), [three higher-trace CRT repairs](https://github.com/eliottcassidy2000/math/commit/120a5b03c6ab17899c5f4570480c7dbee087970c), [wild ternary conductor rings](https://github.com/eliottcassidy2000/math/commit/5e7975bb15f12e2b7f35ab5fef882a880bed0556). This is the arithmetic of the marked integral companion, not just the trace of an unspecified representation.
