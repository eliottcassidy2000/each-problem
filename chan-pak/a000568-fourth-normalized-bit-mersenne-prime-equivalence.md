# A000568 fourth normalized bit: a Mersenne-prime detector

Transfer 543 (archive source S320b is an administrative progress letter, [preserved in S320b2](https://github.com/eliottcassidy2000/math/commit/d3658f089108fdc8369f9393d4edf94030ab4572), not a distinct mathematical session). This is a direct extension of the peer [third-bit theorem](https://github.com/eliottcassidy2000/each-problem/commit/4ac30c856ac6b07a909f9b33bc231c9866eb6c62) and [Burnside staircase](https://github.com/eliottcassidy2000/each-problem/commit/f4c9bc4404769b6e09c13576405b1021331696bd).

## Closed formula
Let a_n=A000568(n), the number of unlabeled tournaments on n vertices. For even n≥8 put
P(n)=φ(n)/2,
G(n)=∏_{p|n}(1−p),
U(n)=[n²φ(n)−nG(n)]/12 (an integer),
ε(n)=+1 if n≡2 mod4, −1 if n≡0 mod4.
Define the correction
C(n)=8 P(n) if n≡4 mod8;
C(n)=0 if n≡0 mod8;
C(n)=2[φ(n)+σ∏_{p|n/2}(1−χ₄(p))] if n≡2 mod4,
where σ=−1 if n≡2 mod8, +1 if n≡6 mod8, and χ₄(p)=1 or −1 according as odd p≡1 or3 mod4.

Then the **exact normalized residue modulo 16** is
```
a_n / 2^(n/2) ≡ U(n)+C(n)+4 ε(n) 1_(3|n) φ(n/3)/2
                    +8[φ(n−2)/2+1_(n=10)]  (mod 16).
```
The term with n/3 is zero when 3 does not divide n (do not evaluate φ on a noninteger). This is a factored-arithmetic read, not a sum over tournament isomorphism classes or a random low-bit estimate.

### Proof of the truncation
In the odd-cycle-type Burnside sum, partition λ=(l_i) of n with m odd parts has contribution 2^e/z, e=(n−m)/2+Σ_{i<j}gcd(l_i,l_j), z=∏ l^{multiplicity}multiplicity!. Normalized valuation is −m/2+Σ gcd−Σ v₂(multiplicity!). The general bound (m²−4m+2)/2 implies every m≥6 term is divisible by 16. For m=2 with distinct odd u<v and u+v=n, only gcd 1 or3 contributes; if equal u=v=l, normalized exponent l−2, hence the only n≥8 surviving equal term is n=10,l=5, contribution 8 modulo16. The gcd3 pairs contribute 4 ε(n)φ(n/3)/2 modulo16, because uv ≡ε(n) mod4 and their rescaled unordered pairs are coprime.

For m=4 the exponent equals 4 plus the sum of pairwise gcd excesses over one minus factorial valuation. All distinct have exponent ≥4. A repeated length ≥3 adds at least 2 gcd excess and cannot yield exponent≤3; if two double lengths occur the two factorial losses are 2 and at least one repeated length ≥3; if all equal, length≥3. Thus the only contributions modulo16 have parts (1,1,u,v), u<v odd coprime, u+v=n−2, permitting u=1 (three ones). Their exponent is exactly 3; each term contributes 8 regardless of odd denominator. There are φ(n−2)/2 of them. Therefore the normalized expression is exactly the coprime pair sum Σ(uv)^(-1) mod16 plus the two corrections above.

### Proof of the coprime-pair formula
For odd r, r^(-1)≡r or r+8 modulo16: the correction occurs iff r≡3 or5 mod8. The unordered coprime-pair product sum Σuv=U(n). Indeed symmetric pairing gives half of Σ_{gcd(u,n)=1}u(n−u); the first power sum is nφ(n)/2 and the second is n²φ(n)/3+nG(n)/6 by Möbius inversion of the square sum. This gives the asserted integer U.

If n≡0 mod4, uv≡n−1 mod8 for odd u, so all need correction +8 precisely at n≡4 mod8. If n≡2 mod4, uv≡1 or5 mod8; the correction marks u≡3 mod4 when n≡2 mod8, and u≡1 mod4 when n≡6 mod8. In either case u and v lie in the same class mod4. The signed reduced-residue count is
Σ_{gcd(u,n)=1}χ₄(u)=Σ_{d|n/2}μ(d)χ₄(d)=∏_{p|n/2}(1−χ₄(p)).
Indeed each inner sum over the odd integers below 2 times an odd number equals one. Hence the number of marked unordered pairs is [φ(n)+σ∏(1−χ₄(p))]/4; multiply by8 to obtain C(n).

## Exact Mersenne-prime equivalence
Specialize n=2^r, r≥6. The U term is divisible by16: 3U=(n²φ(n)−nG(n))/4, each integer term on RHS has 2-adic order at least four. All other terms except 8φ(n−2)/2 vanish modulo16. Since n−2=2(2^(r−1)−1), φ(n−2)/2 is odd precisely when the odd Mersenne number M=2^(r−1)−1 is a power of one prime p≡3 mod4. Such a Mersenne prime power must be prime: even power is excluded mod8; for odd exponent >1, p^e+1=(p+1)(p^(e−1)−p^(e−2)+...−p+1), with the second factor odd and >1, contradicting power of two. Consequently
```
v2(A000568(2^r)) = 2^(r−1)+3  iff  2^(r−1)−1 is prime,  r≥6.
Otherwise v2(A000568(2^r)) >= 2^(r−1)+4.
```
Equivalently the fourth normalized bit is exactly the Mersenne primality bit, with all first three normalized bits zero. Examples r=6,8,14,18,20 give Mersenne primes31,127,8191,131071,524287 and normalized residue8; r=7,9,10,11,12,13,15,16,17,19 give residue0. This is a direct exact relationship between the actual tournament enumeration and prime structure, not numerological inference. It does not provide a faster Mersenne primality algorithm or prove infinitude, nor decide Fermat-prime count.

## Replay (exact integer JavaScript)
The first loop independently compares the formula with the two-part plus four-part truncated sum for every even n=8..10000. The second compares exact odd-part Burnside terms through n=60 (53,846 partitions). All odd denominators invertible modulo 16 and factorial powers stripped explicitly.
```js
function fac(n){let a=[],t=n;for(let p=2;p*p<=t;p++){if(t%p===0){a.push(p);while(t%p===0)t/=p}}if(t>1)a.push(t);return a}
function phi(n){let a=n;for(let p of fac(n))a=a/p*(p-1);return a}
function gcd(a,b){return b?gcd(b,a%b):a}
function inv(a,m){for(let i=1;i<m;i+=2)if((a*i)%m===1)return i}
const mod=a=>(a%16+16)%16;
function formula(n){
 let P=phi(n)/2,G=fac(n).reduce((a,p)=>a*(1-p),1),U=(n*n*phi(n)-n*G)/12;
 if(!Number.isInteger(U))throw Error(n);
 let C=0;
 if(n%4===0)C=n%8===4?8*P:0;
 else {
  let d=fac(n/2).reduce((a,p)=>a*(1-(p%4===1?1:-1)),1);
  C=2*(phi(n)+(n%8===2?-1:1)*d);
 }
 return mod(U+C+(n%3===0?4*(n%4===0?-1:1)*phi(n/3)/2:0)+8*(phi(n-2)/2+(n===10?1:0)));
}
for(let n=8;n<=10000;n+=2){
 let t=8*phi(n-2)/2+(n===10?8:0);
 for(let u=1;u<n/2;u+=2){let v=n-u,g=gcd(u,v);if(g<=3)t+=2**(g-1)*inv(u*v%16,16)}
 if(mod(t)!==formula(n))throw Error(n);
}
function v2fac(n){let s=0;while(n){n>>=1;s+=n}return s}
let checks=0;
for(let n=8;n<=60;n+=2){
 let sum=0;
 function part(arr,v,left){
  if(left===0){
   let m=arr.length,e=-m/2,z=1,f={};
   for(let i=0;i<m;i++){
    z=z*arr[i]%16;f[arr[i]]=(f[arr[i]]||0)+1;
    for(let j=0;j<i;j++)e+=gcd(arr[i],arr[j]);
   }
   for(let k of Object.values(f)){e-=v2fac(k);for(let j=1;j<=k;j++){let h=j;while(h%2===0)h/=2;z=z*h%16}}
   if(e<0)throw Error("valuation");
   if(e<4)sum=mod(sum+2**e*inv(z,16));checks++;return;
  }
  for(let x=v;x<=left;x+=2)part([...arr,x],x,left-x);
 }
 part([],1,n);if(sum!==formula(n))throw Error(n);
}
if(checks!==53846)throw Error(checks);
```

The relevant prior numerology is now a genuine structural connection: the neighboring n−2 totient term originates physically in the four-part Burnside layer (two fixed points), and on the powers-of-two rail it tests the preceding Mersenne number. The 2, 4, 8 quantizer ladder and the marked tournament symmetry remain distinct mechanisms unless an explicit bijection is proved.
