# Cayley prime-prefix integrality: the safe-prime fence, and the exact power/square charts

Chronological transfer 601, [kind-pasteur S116b](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883). Keep Q(x)=(1+x)/(1−x), but distinguish exact arithmetic from the old numerical coincidences.

## A single safe prime blocks a whole interval

Let P(X)=∏_{p≤X, p prime}(p+1)/(p−1). Suppose q≥5 is prime and 2q+1 is prime. Then
```
v_q(P(X)) = −1   for 2q+1 ≤ X < 4q−1.
```
Indeed q≡2 mod3, since otherwise 2q+1 is divisible by 3. So 2q−1 is composite, being divisible by 3 and larger than 3. For odd primes p≤X the positive integers p±1 are even, and their only possible positive multiple of q less than 4q is 2q. The numerator occurrence p=2q−1 is absent, and the denominator occurrence at p=2q+1 occurs once. No q² can occur in this interval since q²>4q−1 for q≥5. The special prime 2 contributes neither numerator nor denominator at q. This proves the exact exponent and the nonintegral prefix interval. Equivalently every safe prime s≥11 blocks every X from s up to 2s−3, exclusive.

This gives an explicit covering problem rather than a mysterious numerical integer. If the safe-prime intervals overlap from one point onward, their union certifies eventual nonintegrality. In particular that follows from the *unproved* hypothesis that all sufficiently large consecutive safe primes s,s' obey s'≤2s−3. Infinitely many safe primes alone would only guarantee infinitely many nonintegral prefixes, not complete coverage. We assert neither hypothesis.

### Finite coverage and first gap

Run a smallest-prime-factor sieve to 2,000,001. All 148,933 prime prefixes at p≤2,000,000 were tested by exact signed prime valuations. The only integers are
```
p    2  3  5  7  19
P    3  6  9 12  21 .
```
Moreover, among the 148,925 prime endpoints p≥23, **148,924 are covered by the single-safe-prime interval criterion**, with sole exception 43. At 43 the actual value is 152/5 (prime valuations e2=3,e5=−1,e19=1), so that remaining endpoint also fails. There are 7,744 safe primes s≥11 in the sieve. The last is s=1,999,619 (q=999,809); its certified obstruction extends to every real X with s≤X<3,999,235, independent of the sieve cutoff. No prime search above the tested bound is required for that particular interval.

Replay, including the full value check and the independent interval union:
```js
const N=2000000,spf=new Int32Array(N+2);
for(let i=2;i<=N+1;i++)if(!spf[i]){spf[i]=i;if(i*i<=N+1)for(let j=i*i;j<=N+1;j+=i)if(!spf[j])spf[j]=i}
let e=new Int32Array(N+2),neg=0,ints=[],np=0,sg=0,lim=0,covered=0,miss=[],last=0;
function f(x,s){while(x>1){let p=spf[x];if(e[p]<0)neg--;e[p]+=s;if(e[p]<0)neg++;x/=p}}
for(let p=2;p<=N;p++)if(spf[p]===p){np++;f(p+1,1);f(p-1,-1);
 if(!neg){let v=1n;for(let i=2;i<=p+1;i++)if(e[i])v*=BigInt(i)**BigInt(e[i]);ints.push([p,String(v)])}
 if(p>=11&&spf[(p-1)/2]===(p-1)/2){sg++;let q=(p-1)/2;lim=4*q-1;last=q}
 if(p>=23){if(p<lim)covered++;else miss.push(p)}
}
console.log({np,ints,sg,covered,miss,last})
```
This is a structural finite explanation of the old integer 21 prefix, not a proof that all subsequent prefixes are nonintegers or why 21 is excluded as a Hamilton count.

## Which multinacci constants are actually raised to an integer power?

Let t_d>1 solve ∑_{j=1}^d t_d^(−j)=1, d≥2. For each d the sum decreases strictly with t, so t_d is unique; adding the next positive term shows that t_d increases strictly with d and remains below 2. The S116b examples are
```
Q(1/t_2)=t_2^3,       Q(1/t_3)=t_3^2.
```
They follow by the quadratic and cubic defining identities. For d≥4, t_d>t_3, while Q(1/t)=(t+1)/(t−1) decreases strictly for t>1 and t² increases. At t=t_3 equality holds with t². Therefore
```
t_d < Q(1/t_d) < t_d²   (d≥4),
```
where the first inequality follows from t_d<2 and Q>3. No integral exponent can give equality in any higher degree. Thus the integer-power bridge is special to the Fibonacci and tribonacci constants, not an indefinite rule based on polynomial degree.

## Pythagorean parity is an individually marked square

For a rational t∈(−1,1), there exists rational s with t²+s²=1 iff Q(t) is a rational square: if s exists Q(t)=((1+t)/s)², and conversely a positive square r² yields t=(r²−1)/(r²+1), s=2r/(r²+1). Hence in the S116b primitive triple formula **each** leg's Cayley ratio is square individually, not just their product. For a=u²−v², b=2uv, c=u²+v², u>v>0, the two square roots are u/v and (u+v)/(u−v), exchanged by the involution f(r)=(r+1)/(r−1). Its fixed point is 1+√2, not rational. This gives a canonical unordered-leg wedge: r∈(1,1+√2) or its reciprocal chart via f; at the boundary the legs would coincide. If u,v have opposite parity, u+v,u−v are both odd, so the exchanged chart is not the usual opposite-parity Euclidean parameter chart. The arithmetic orientation mark matters when returning to primitive triples. No Collatz descent or Pollock representation follows from this involution alone.

## Archive lenses

- [Telescoping prime-tail pitch budget](https://github.com/eliottcassidy2000/math/commit/e22dd9257142fdfc87a49490383525c74bf0d970): a physical interval bound can certify a whole family of arithmetic marks without a purported limiting prime law.
- [Mixed multinacci norm relation lattice](https://github.com/eliottcassidy2000/math/commit/7ce6ae6864f953bb361d601db878b0fca296f414): preserve each individual degree rather than extending an accidental low-degree identity. The monotone root inequality gives an exact cutoff at degree three.
- [Coordinate versus geometric cube clocks on right triangles](https://github.com/eliottcassidy2000/math/commit/7b35412ffd3992e0dfa7c24e5c33782429bfbd89): the square root coordinate preserves the circle relation, unlike independent ordinary powers of triangle coordinates.
- [Peer's signed Collatz physical fuel obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7536e8aced87c9dde0a2583e7917eabe8d5ccbfc): a finite exclusion interval need not supply a renewal mechanism. Here the next safe prime is exactly the additional arithmetic ingredient; we do not assume its continued availability.
