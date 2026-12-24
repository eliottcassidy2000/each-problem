# Million-carry moving Fermat seam and exact second sign-energy shell (S5993)

Pinned source: [moving Fermat Farey seam, chamber jump and sign energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_moving_farey_seam_20261209/README.md) proves the energy minimum (p+q)/2 and small-square-h exclusion. Neighbor [S5992 square/seventh-power depth fence](https://github.com/eliottcassidy2000/each-problem/commit/c3ba18d6b5f052e8fc9438d635faccb77bc12724) excludes h=1 uniformly at every Fermat rung.

**Theorem.** For every proper factor pair of every Fermat number F_n with n≥5, put L=2^n, D=2^t, p=1+Dr,q=1+Du and h=(r+u)/D as in the source. If h<1,000,000, then necessarily

**h=409, n≡5 mod60, t≡7 mod720720.**

Thus every n not in that exponent class (in particular n=6,...,64) has h≥1,000,000 in every proper split, and the same lower fence applies at the other n for every nonmatching depth t. This is an exhaustive all-height congruence certificate for the bounded carry, not a primality theorem or a claim that the surviving classes yield factors. The F5 Euler split is the single actual known low-carry witness used here. No conjectural distribution of prime factors enters.

## 1. Instead of separate sieves use the same named pair

The equations are r+u=Dh, ru+h=2^(L−2t). For any odd prime l dividing h, one has u≡−r mod l and hence −r²≡2^(L−2t) mod l. The right side is a nonzero square. Thus every prime dividing h is 1 mod4, with multiplicity unrestricted. Also r²≡h mod D, so h≡1 mod8. For n≥5 the inherited t≥n+2 suffices. The h=1 case was fully excluded by S5992. These restrictions leave 43,933 possible h in the million interval; they are enumerated by an ordinary integer sieve.

At every odd prime l of order ord_l(2)=o, the actual p,q must be the roots of a quadratic with product N=1+2^(2^n) and sum 2+D²h. Thus the discriminant

Delta_l(n,t,h)=(2+2^(2t)h)²−4(1+2^(2^n)) mod l

must be a square or zero. For the selected primes o divides a common M with 2-adic valuation at most five; none can divide F_n for n≥5 (if 2^(2^n)=−1, then o is precisely 2^(n+1)>32). Consequently this discriminant condition is exact for the existence of two unit roots mod l. It is a necessary physical factor-pair condition, stronger than marginal congruences on p and q considered separately.

All these discriminants depend only on 2^n mod M and 2t mod M. The odd part of M has 2-power sequence period P as stated below, and at n≥5 the power-of-two part is already zero. Hence n lives in the complete set 5,...,4+P, t in 0,...,M/2−1. For a larger M and P, lift the *same* (h,n,t) into the compatible new classes and test the new primes.

| stage | M | P | new primes | remaining (h,n,t) addresses | distinct carries |
|---|---:|---:|---|---:|---:|
| 1 | 720 | 12 | 3, 5, 7, 11, 13, 17, 19, 31, 37, 41, 61, 73, 97, 109, 151, 181, 241, 257, 331, 433, 577, 631 | 54 | 48 |
| 2 | 5040 | 12 | 29, 43, 71, 113, 127, 211, 281, 337, 421 | 10 | 8 |
| 3 | 55440 | 60 | 23, 67, 89, 199, 353, 397, 463, 617 | 14 | 7 |
| 4 | 720720 | 60 | 53, 79, 131, 157, 313, 521, 547 | 14 | 7 |
| 5 | 1441440 | 60 | 193, 449, 661, 673, 1153 | 1 | 1 |

Before adding l=1153 in the final stage the two rows were (409,5,7) and (130561,64,720716). The latter has Delta_1153=558, a quadratic nonresidue; l=1153 has o=288 dividing 1441440. This leaves only the Euler row. The phase table was generated using stage prefix lifting, not by assuming statistical independence between local masks. Total tested row candidates: 189,791,698.

A short independent verification for h<10000 gave six first-stage rows, then six, eight, eight, one; the only surviving carry was also 409. The million scan is the stronger certificate.

### Complete replay (integer JS; direct local sieve)

The optimized replay uses small local mask arrays. All arithmetic below is exact within JavaScript's safe integer range. The primality and order checks are elementary; no access to unknown factors of F_n is required.

```js
const banks=[{"M":720,"P":12,"pr":[3,5,7,11,13,17,19,31,37,41,61,73,97,109,151,181,241,257,331,433,577,631]},{"M":5040,"P":12,"pr":[29,43,71,113,127,211,281,337,421]},{"M":55440,"P":60,"pr":[23,67,89,199,353,397,463,617]},{"M":720720,"P":60,"pr":[53,79,131,157,313,521,547]},{"M":1441440,"P":60,"pr":[193,449,661,673,1153]}];
const limit=1000000;
function pw(a,e,m){let z=1;while(e){if(e%2)z=z*a%m;a=a*a%m;e=Math.floor(e/2)}return z}
let is=new Uint8Array(limit).fill(1);is[0]=is[1]=0;
for(let i=2;i*i<limit;i++)if(is[i])for(let j=i*i;j<limit;j+=i)is[j]=0;
let ok=new Uint8Array(limit).fill(1);
for(let p=3;p<limit;p+=4)if(is[p])for(let h=p;h<limit;h+=p)ok[h]=0;
let hs=[];for(let h=9;h<limit;h+=8)if(ok[h])hs.push(h);
let rows=[],checks=0,counts=[];
for(let j=0;j<banks.length;j++){
 let {M,P,pr}=banks[j],m=M;while(m%2===0)m/=2;
 if(pw(2,P,m)!==1||M/m>32)throw Error("period");
 let tables=pr.map(p=>{if(!is[p])throw Error("prime");let o=1,x=2%p;while(x!==1){x=x*2%p;o++;}if(M%o)throw Error("order");
 let pow=Array.from({length:o},(_,i)=>pw(2,i,p));let qr=new Uint8Array(p);
 for(let i=0;i<p;i++)qr[i*i%p]=1;return{p,o,pow,qr}});
 let next=[];
 if(j===0){for(let n=5;n<5+P;n++)for(let t=0;t<M/2;t++){
 let masks=tables.map(({p,o,pow,qr})=>{let N=(pow[pw(2,n,o)]+1)%p,D=pow[2*t%o];
 return {p,A:Uint8Array.from({length:p},(_,h)=>{let x=(2+D*h)%p;return N&&qr[((x*x-4*N)%p+p)%p]})}});
 for(let i=0;i<hs.length;i++){let h=hs[i],z=0;checks++;while(z<masks.length&&masks[z].A[h%masks[z].p])z++;if(z===masks.length)next.push([h,n,t]);}
 }}else{let old=banks[j-1];
 for(let [h,n,t] of rows)for(let u=0;u<P/old.P;u++)for(let v=0;v<M/old.M;v++){
 let n1=n+u*old.P,t1=t+v*old.M/2;checks++;
 if(tables.every(({p,o,pow,qr})=>{let N=(pow[pw(2,n1,o)]+1)%p,D=pow[2*t1%o],x=(2+D*(h%p))%p;
 return N&&qr[((x*x-4*N)%p+p)%p]}))next.push([h,n1,t1]);
 }}
 rows=next;counts.push(rows.length);
}
console.log(hs.length,checks,counts,rows);
if(hs.length!==43933||checks!==189791698||counts.join()!=="54,10,14,14,1"||JSON.stringify(rows)!=="[[409,5,7]]")throw Error("certificate");
```

## 2. Sign selector energy: exact first excitation and residue

The same named factor cut also yields a clean secondary theta invariant. For an ordered unitary Gaussian split gamma=pi rho, norms p≤q, write alpha−beta=pi u and alpha+beta=rho v. Integral halves require u≡i v mod2 as in the source; being a unit beta mod gamma means u coprime to rho, v coprime to pi. Energy (parallelogram) is

E=(p norm(u)+q norm(v))/2.

Here u,v nonzero. The minimum energy E0=(p+q)/2=1+D²h/2 has eight minimizing ordered pairs. The next distinct energy is

**E1=E0+min(E0,2p)**

with exactly sixteen pairs for this ordered split. To see this, the residue classes of u and v under the parity condition have the same norm congruence mod4 (0,1,2). If both odd their norms are 1 or at least 5; the smallest nonminimal choice is norm5 on the p side and norm1 on q side. If both even, norm2/2 is feasible and smallest. Norm0 mod4 has smallest positive norm4, already higher. The norm2/2 case gives 4·4=16 parity-compatible choices; the norm5/1 case gives 8·4/2=16. All these Gaussian multipliers have norms 1,2,5 and are automatically coprime to the relevant Fermat packets. The two cases cannot tie because q=3p is impossible for coprime proper factors. This classifies the next shell *per fixed partition*, not globally across different partitions.

Moreover put D0=2^(n+2), so all proper p,q≡1 mod D0, and p+q≡2 mod D0² from pq=N. Since a=norm(u), b=norm(v) have a−b divisible by four, the energy congruence is exactly E≡(a+b)/2 mod D0. It follows by expanding 2E=(p+q)(a+b)/2+(p−q)(a−b)/2. For example the first shell has E≡1, the next shell E≡2 (both norm2) or E≡3 (one norm5); these cannot coincide with another split's *first* shell. The source's minimum carry energy theorem now excludes all first-shell energies with h<1,000,000 outside the single possible moving Euler phase. This is a named, quantitative distinction of an actual visible boundary and its excitation, not a claim that an energy shell must appear.

## Structural transfer and boundary

A single physical n,t,h is held across the entire wheel. This is analogous to the exact Cauchy/Weil endpoint cancellation and to Abel's three-to-five local opposition chart: local quadratic legality is necessary but must be glued on the same named vertices. Older 20/41/42 and F=U+S work motivates keeping the divisor sum as a structural carrier; here h is literally the normalized energy minimum. The 1/8 wedge and signed Gaussian switch give the half-parity guard, while the second energy shell separates physical excitations invisible to that first scalar coefficient. The KPS twin-type barrier suggests a counting perspective for the remaining much larger carry range. None of these results rules out a future Fermat prime or implies a uniform bound on h, and the surviving Euler congruence class is not a proof of a factorization at its other heights.
