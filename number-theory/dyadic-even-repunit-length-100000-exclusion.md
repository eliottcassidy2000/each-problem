# Even-length dyadic Goormaghtigh slice: no coincidences through length 100,000 at ANY dyadic exponent

The [odd-length literature correction](https://github.com/eliottcassidy2000/each-problem/commit/5053d1a28acae125c104699c2ff8fa37427d8f7e) records Bennett–Gherga–Kreso's noncoprime classification. Here the shorter length is 3 and longer is EVEN, so gcd of exponents-minus-one is 1 instead. We prove an independent bounded-length theorem, not an unrestricted solution.

**Theorem.** There is no x>=2,a>=1,m>=2 with m<=50,000 satisfying
```
x²+x+1 = R_(2m)(2^a) = sum_{j=0}^{2m-1} 2^(aj).
```
In particular this excludes every even length 4..100,000 with arbitrary dyadic height.

Step 1 (peer prime-factor gate, independently derived). Every prime divisor of x²+x+1 is 1 mod3 except 3 of valuation at most1. The divisor 2^(am)+1 of the repunit forces am odd (otherwise it is 2 mod3), and 3∤am by LTE. For every prime r|am, 2^r+1 divides 2^(am)+1. Its quotient by 3 has no prime 2 mod3, so is 1 mod3, forcing r=1 mod6 using powers of 2 modulo9. Hence each prime factor of both a and m is 1 mod6 (including possibility a=1).

Step 2 (new order-12 square gate). Thus a,m are 1 mod6. Modulo13 the element 2 has order12, so R_(2m)(2^a)=1+2^a since 2m=2 mod12 and 2^a≠1 mod13. If a=7 mod12, this is 12, and its discriminant 4R-3 is 6 mod13, a nonsquare. Hence a=1 mod12. Also 5 and 11 cannot divide a by Step 1.

Step 3. Let L=720720. Initially a mod L lies in exactly 43,680 classes: a=1 mod12 and 5,11∤a. For each m satisfying Step 1, eliminate a classes using primes p<=547 with ord_p(2)|L. On a class y=2^a mod p is fixed. Compute R=(y^(2m)-1)/(y-1) if y≠1, else R=2m, modulo p. A necessary condition is that 4R-3 is a square residue (including 0). Because ord_p(2)|L, this is an exact all-a elimination, not a finite exponent search. The following complete replay verifies that all 4,540 surviving m<=50,000 are eliminated. Largest prime used 547.
```js
const L=720720;let primes=[];
for(let p=3;p<=547;p+=2){
 let ok=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){ok=false;break}
 if(ok){let z=2%p,o=1;while(z!==1){z=z*2%p;o++}
 if(L%o===0)primes.push([p,o])}
}
let cand=[];for(let a=1;a<=L;a+=12)if(a%5&&a%11)cand.push(a);
function allowed(m){
 for(let p=2;p*p<=m;p++)if(m%p===0){
   if(p%6!==1)return false;while(m%p===0)m/=p}
 return m===1||m%6===1
}
const pow=(x,e,p)=>{let v=1;while(e){if(e%2)v=v*x%p;x=x*x%p;e=Math.floor(e/2)}return v};
let passed=0,maxp=0;
for(let m=2;m<=50000;m++){
 if(!allowed(m))continue;let C=cand.slice();
 for(let [p,o] of primes){
  let sq=new Uint8Array(p),good=new Uint8Array(o);
  for(let x=0;x<p;x++)sq[x*x%p]=1;
  let y=1;for(let a=0;a<o;a++){
   let R=y===1?2*m%p:((pow(y,2*m,p)-1+p)*pow(y-1,p-2,p))%p;
   good[a]=sq[(4*R-3+p)%p];y=y*2%p;
  }
  C=C.filter(a=>good[a%o]);
  if(!C.length){maxp=Math.max(maxp,p);break}
 }
 if(C.length)throw Error("surviving m="+m);
 passed++;
}
console.log(cand.length,passed,maxp);
```
Output 43680,4540,547. All arithmetic is exact JS integer arithmetic (products below 2^53).

**Why no fixed finite prime bank closes the full slice.** For any finite moduli, choose K divisible by each modulus and the multiplicative order of 2 modulo its odd part (and if needed separately force a large a for the 2-primary part). For a finite *odd-prime square sieve*, take a=m congruent1 mod K with a,m>1 in the semigroup of primes1 mod6. Such numbers exist: choose a prime r=1 mod6 not dividing K (a prime divisor of (3K)^2+3K+1 suffices), then a=m=r^phi(K). For each selected odd prime p, y=2 mod p and length 2m=2 modulo p(p-1) since K includes p,p-1. Hence R=3 mod p and D=9 mod p, passing every square test. Enlarging K to include Euler exponents handles arbitrary odd composite moduli too. The 2-adic discriminant 4R-3=1 mod8 is always a 2-adic square. Thus the all-height finite-length obstruction cannot be turned into a uniform all-length proof by repeating only a fixed modular sieve. This is consistent with the peer's separate finite bad-prime divisor obstruction.
