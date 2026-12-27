# An exact linear-size precision register for the Burnside coprime half-sum

For even n let C(n)=Σ_[1≤a<n/2,(a,n)=1] 1/[a(n−a)] in the 2-adic integers. At q=2^B, B≥2, it can be computed by a divisor state modulo 2^max(B−1,B+2−v₂(n)), not the modulo q² state in the [first fixed-precision register](https://github.com/eliottcassidy2000/each-problem/commit/3d170b155c4e74e99779ce1432f3db222fb60f8c). Thus the number of states is at most q, and at most q/4 if 8 divides n. This is a coprime half-sum result only; it does not remove higher Burnside sectors.

## A base kernel of exact period 4q

Define F(N)=Σ_[1≤a<N/2,a odd] 1/[a(N−a)] for nonnegative even N, with F(0)=0. The odd-residue period sum
```
S_q(N)=Σ_(a mod q odd) 1/[a(N−a)]
```
is q/2 modulo q for *every* even N. At q=2 it is one. For higher q the summand is invariant under a→a+q/2 modulo q: the denominator changes by (q/2)(N−2a)−(q/2)², a multiple of q. Pairing these residues gives S_q(N)≡2S_(q/2)(N) mod q, proving the claim. Consequently
```
F(N+2q)−F(N) ≡ q/2 mod q .
```
The summand is unchanged modulo q and the half interval gains exactly one period. In particular the period of F on even N is exactly 4q: 4q is a period and 2q is not, while any smaller period together with 4q would give a proper divisor of 4q as a period.

## Weighted prime register

If m is the odd part of n, inclusion–exclusion and the change a=d b give
```
C(n)=Σ_(d|rad(m)) μ(d)d^(−2) F(n/d).
```
The argument n/d of F only needs n·d^(-1) mod 4q, hence d modulo 2^max(0,B+2−v₂(n)). The weight d^(-2) mod q has period q/2. Combining the requirements gives the displayed modulus for d. Multiply the group-ring factors 1−[p] over distinct odd primes p in this group, then contract with the fixed kernel d^(-2)F(n·d^(-1)). This uses one state permutation and subtraction per prime, and no half-interval enumeration at the scale of n. The exact period is a claim about the base kernel; the combined register is an upper bound on the required state size.

## Two top valuation regimes collapse

Let k=v₂(n). If k≥B, then
```
C(n) ≡ −φ(n)/2 mod 2^B.
```
The summand is −a^(-2), and the half interval after removing each odd divisor is a union of full periods of length 2^(B−1). The period sum of the positive inverse squares is 2^(B−2), by S_q(0) above. Multiplication by d^(-2) leaves that sum unchanged modulo q, and inclusion–exclusion gives the totient.

If k=B−1 and B≥4, the exact formula instead is
```
C(n) ≡ −5φ(n)/2 mod 2^B.
```
Indeed the inverse expands as −a^(-2)−n a^(-3); the latter term is −n times an even number of summands and vanishes. A half-period block of length 2^(B−2) has positive odd inverse-square sum 5·2^(B−3) mod 2^B. At B=4 and 5 this is a direct calculation. For B≥6 pair the two halves, shifting by 2^(B−3). The difference is −2^(B−2)a^(-3) mod 2^B, whose sum vanishes because the odd residues 1 and 3 mod 4 occur equally often. This gives the induction. Adjacent such half-period blocks have identical sums: shifting by 2^(B−2) changes each odd term by 2^(B−1), with an even number of terms. The half intervals after each odd-divisor change are made of these blocks; d^(-2)≡1 mod 8 preserves their sum. Thus the stated totient coefficient follows. If the odd part m>1, φ(m) is even, making the two coefficients −5 and −1 give the same residue in this regime. At powers of two the distinction remains.

These identities recover the coprime part of the [power-of-two sixth-bit formula](https://github.com/eliottcassidy2000/each-problem/commit/223357f24c2e9ae32e1ccdfd40afd85f0c35981a). They make no claim about its quaternary coprimality term Q.

Archive lenses: [Jacobi-character split](https://github.com/eliottcassidy2000/math/commit/1bdf292782f8d6c3b51b572cf4ac36651d257cc1) separates phase from prime labels; [Boolean Möbius cut](https://github.com/eliottcassidy2000/math/commit/456d386927da6e1ba5b1706f914e32d13a71bfd5) keeps signed divisor choices; [Fermat totient drop](https://github.com/eliottcassidy2000/math/commit/5a33d4f133900585423f65ef20b624ebd33ddefe) supplies another case in which closing the residue register exposes a single valuation comparison.

The replay checks 2,040 period differences, 23,992 smaller registers, and 3,724 closed-regime instances.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const primes=(n)=>{const d=[];for(let p=3;p*p<=n;p+=2)if(n%p===0){d.push(p);while(n%p===0)n/=p;}if(n>1)d.push(n);return d;};
let periods=0,registers=0,closed=0;
for(let B=2;B<=9;B++){
 const q=1<<B,V=4*q,inv=new Int32Array(V);
 for(let a=1;a<V;a+=2){
  let x=1;for(let j=0;j<5;j++)x=Math.imul(x,2-Math.imul(a,x))&(V-1);inv[a]=x;
 }
 const F=new Int32Array(6*q);
 for(let n=0;n<F.length;n+=2){let t=0;for(let a=1;2*a<n;a+=2)t+=inv[(a*(n-a))&(V-1)];F[n]=t&(q-1);}
 for(let n=0;n<V;n+=2){if(((F[n+2*q]-F[n])&(q-1))!==q/2)throw Error('period');periods++;}
 for(let n=4;n<=6000;n+=2){
  let t=0,phi2=0;for(let a=1;2*a<n;a+=2)if(gcd(a,n)===1){t+=inv[(a*(n-a))&(V-1)];phi2++;}
  t&=q-1;
  let m=n,k=0;while(!(m&1)){m>>=1;k++;}
  const mod=1<<Math.max(B-1,B+2-k),ps=primes(m);
  let bank=new Map([[1,1]]);
  for(const p of ps){
   const next=new Map(bank);for(const [a,w] of bank){
    const b=(a*p)&(mod-1);next.set(b,((next.get(b)||0)-w)&(q-1));
   }bank=next;
  }
  let out=0;for(const [d,w] of bank){const e=inv[d];out+=((e*e)&(q-1))*w*F[(n*e)&(V-1)];}
  if((out&(q-1))!==t)throw Error('register');
  registers++;
  if(k>=B||B>=4&&k===B-1){
   if(((-phi2*(k>=B?1:5))&(q-1))!==t)throw Error('closed');
   closed++;
  }
 }
}
console.log({periods,registers,closed});
```
