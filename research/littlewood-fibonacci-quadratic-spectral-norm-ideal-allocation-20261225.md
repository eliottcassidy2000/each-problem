# Littlewood transfer 477 — the genuine quadratic factorization of the Fibonacci spectral norm

Source [Opus March 12 S67d](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), HYP-587–592 and the proposed Galois splitting. The assertion Q(sqrt(5)) is a subfield of the real p-cyclotomic field whenever p≡±1 mod5 is false: a prime cyclotomic field has only one quadratic subfield, Q(sqrt((-1)^((p-1)/2)p)), and the real field contains it exactly when p≡1 mod4. Q(sqrt(5)) occurs here only at p=5. Splitting of 5 modulo p is not subfield inclusion. This pass constructs the correct quadratic norm and assigns every ordinary prime factor of F_p to a named prime ideal by a finite Gauss read.

## Exact split norm

Let p≡1 mod4 be prime, m=(p−1)/2, zeta a primitive pth root of unity, and R,N the nonzero square and nonsquare residue classes (both closed under negation). For the carousel the squared nonconstant adjacency magnitudes Q_t are conjugates of 1/(2+zeta+zeta^-1): since u=zeta^((m+1)t) has u²=zeta^t and zeta^(mt)=u^-1, the squared geometric sum gives |1-u^-1|²/|1-u²|²=1/|1+u|². The denominator is a unit because Norm(1+zeta)=Phi_p(-1)=1.

Define positive real quadratic numbers
```
V_+ = product_{a in R / ±} (3+zeta^a+zeta^-a)
D_+ = product_{a in R / ±} (2+zeta^a+zeta^-a)
A_+ = V_+/D_+
```
and V_-,D_-,A_- in the nonsquare class. They lie in the ring of integers of Q(sqrt(p)), by invariance under the square subgroup and the unit denominator. Conjugation interchanges the two signs, and
```
D_+ D_-=1,   A_+ A_-=F_p.
```
For the second identity, let phi=(1+sqrt(5))/2 and alpha=-phi². Then (1-alpha zeta^a)(1-alpha zeta^-a)=-alpha(3+zeta^a+zeta^-a). Over all m antipodal pairs the product of the left factors is (1-alpha^p)/(1-alpha). Divide by (-alpha)^m to obtain (phi^p+phi^-p)/sqrt(5)=F_p for odd p. This is the archived Fibonacci norm, now with the correct marked split.

There is an additional conductor-two unit gate: D_+ = product_{a in R}(1+zeta^a)= product_{a in R}(1−zeta^(2a))/(1−zeta^a). When 2 is a square modulo p, D_+=D_-=1. Otherwise D_+ is the positive ratio of the two marked cyclotomic difference products and D_- is its reciprocal. Thus the Fibonacci split changes by a real quadratic unit, not by adjoining sqrt(5).

## Every prime factor is assigned to exactly one quadratic prime

For p>5, A_+ and A_- have coprime ideals in the quadratic field. To prove it, extend any hypothetical common prime ideal to the full cyclotomic ring. Its rational characteristic ell cannot equal p, since zeta=1 in characteristic p and each numerator factor reduces to 5, a nonzero unit there. For ell!=p the p roots of unity are distinct. A common divisor would force some square exponent a and nonsquare exponent b both to satisfy
```
X²+3X+1=0
```
at X=zeta^a and X=zeta^b modulo the prime. The two possible roots are inverse to one another (constant term 1), so b=±a modulo p, impossible because -1 is a square. The unit denominators have no effect. This also rules out ell=5 for p>5: the repeated root gives X=1 mod5, impossible for a nonzero exponent of a primitive pth root.

Every rational prime ell dividing F_p is consequently split in Q(sqrt(p)); an inert prime would be fixed by conjugation and divide both factors. At p>5 ramification is excluded above. Furthermore Frobenius preserves the two roots of X²+3X+1, one of which has multiplicative order p, so ell≡±1 mod p. This recovers the prime-divisor congruence with a physical *ideal label*, not merely the residue criterion.

There is a simple independent formula for that label. Work in the two-dimensional algebra F_ell[t]/(t²+3t+1), with t the formal root. If ell|F_p then t^p=1 and t has order p in each field component: the characteristic is not 5, and F_p=(phi^p-psi^p)/sqrt(5) gives (-phi²)^p=1. Define
```
g = sum_{a=1}^{p-1} Legendre(a,p) t^a.
```
The involution t↦t^-1 fixes g, so it is scalar in F_ell. The elementary quadratic Gauss relation gives g²=p mod ell (can derive by the standard character orthogonality convolution). Choose the embedding of the quadratic generator sqrt(p) as the corresponding Gauss sum at zeta→t. Then A_+ vanishes at sqrt(p)=g since it contains the numerator at exponent1, and A_- does not. Hence the whole ell-adic valuation of F_p belongs to the **one named prime ideal** over ell in A_+; the opposite ideal carries the conjugate factor. This argument includes all prime powers dividing F_p, with no assumption of squarefreeness.

## Exact reconstruction from a cyclic integer grid

Work in Z[X]/(X^p-1). Multiply the polynomial (3+X^a+X^-a) over the square antipodal representatives, then multiply (2+X^b+X^-b) over the nonsquare antipodal representatives (D_- = 1/D_+). The result has coefficients c0 at zero, c_R on R and c_N on N by multiplicative invariance. Evaluation at zeta gives
```
A_+=(a+b sqrt(p))/2,
a=2c0-c_R-c_N, b=c_R-c_N,
a²-pb²=4F_p.
```
This is a literal exact integer algorithm; no approximate trigonometric multiplication. The sign of sqrt(p) uses the positive standard Gauss sum for zeta=e^(2pi i/p), or equivalently defines the chosen conjugate by that sum.

Examples:
|p|a|b|F_p|
|--:|--:|--:|--:|
|5|5|-1|5|
|13|75|-19|233|
|17|94|12|1597|
|29|6121|-1105|514229|
|37|173370|-28456|24157817|
|41|37390|4236|165580141|
|53|2490265|-336131|53316291173|
|61|384238575|-49195039|2504730781961|
|73|118634690|12190344|806515533049393|
|89|5511647534|511204140|1779979416004714189|
|97|46087214866|4295222472|83621143489848422977|

For p37 the three verified prime divisors 73,149,2221 allocate to sqrt(37) ≡ 16,22,1246 respectively. For p41, primes 2789,59369 allocate to sqrt(41)≡1944,44588. All examples are checked by arithmetic in the literal two-dimensional quotient, as are the 12 prime divisor marks shown in the replay (each prime confirmed by integer trial division). Larger remaining factors in the general table are not assumed prime.

## Corrections and scope

The source's lattice-gas equality at z=3 for p5 uses a support graph rather than the actual cycle-multiplicity graph. The five-site carousel has five triangles and two directed Hamilton cycles, so I_odd(z)=1+7z, while its spectral product polynomial is z²+3z+1. The difference is z(4-z), and the genuine positive crossing is z=4, not 3. No global critical temperature or partition-function equivalence follows. The top normalized Q mass tends to 4/pi² (on the full doubled spectrum), and IPR to 1/3, in the consistent adjacency convention; the earlier large 2/3 values mix conventions.

## Replay

```js
function fib(n){let a=0n,b=1n;while(n--)[a,b]=[b,a+b];return a}
function run(p){
 const m=(p-1)/2,Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 const factors=(side,c)=>{let A=Array(p).fill(0n);A[0]=1n;for(let j=1;j<=m;j++)if(Number(Q.has(j))===side){A=A.map((x,k)=>BigInt(c)*x+A[(k-j+p)%p]+A[(k+j)%p])}return A};
 const V=factors(1,3),D=factors(0,2),A=V.map((_,k)=>V.reduce((s,x,j)=>s+x*D[(k-j+p)%p],0n));
 const r=A[1],n=A[[...Array(p-1)].map((_,i)=>i+1).find(i=>!Q.has(i))];for(let j=1;j<p;j++)if(A[j]!== (Q.has(j)?r:n))throw Error("orbit");
 const a=2n*A[0]-r-n,b=r-n,F=fib(p);if(a*a-BigInt(p)*b*b!==4n*F)throw Error("norm");
 let fac=[],z=F;for(let l=2n;l*l<=z&&l<=1000000n;l++)if(z%l===0n){let k=0;while(z%l===0n){z/=l;k++}fac.push([String(l),k]);}if(z>1n)fac.push([String(z),"remaining"]);
 return {p,a:String(a),b:String(b),F:String(F),fac};
}

function check(p,l){
 const {a,b}=run(p),P=BigInt(l),norm=x=>(x%P+P)%P;
 const mul=([u,v],[s,t])=>[norm(u*s-v*t),norm(u*t+v*s-3n*v*t)];
 const Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 let g=[0n,0n],z=[1n,0n];for(let j=1;j<=p;j++){z=mul(z,[0n,1n]);if(j<p){let sign=Q.has(j)?1n:-1n;g=[norm(g[0]+sign*z[0]),norm(g[1]+sign*z[1])]}}
 if(z[0]!==1n||z[1]!==0n||g[1]!==0n||norm(g[0]*g[0])!==norm(BigInt(p)))throw Error("Gauss");
 if(norm(BigInt(a)+BigInt(b)*g[0])!==0n||norm(BigInt(a)-BigInt(b)*g[0])===0n)throw Error("allocation");
 return [p,l,String(g[0])];
}
console.log([[13,233],[17,1597],[29,514229],[37,73],[37,149],[37,2221],[41,2789],[41,59369],[53,953],[53,55945741],[61,4513],[61,555003497]].map(([p,l])=>check(p,l)));
```

Three archive lenses:
- [Dihedral Fibonacci norm bridge](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/04-computation/dihedral_fibonacci_bridge.py): Galois transitivity proves the rational full norm, but the square subgroup retains its separate ideal.
- [Golden prime seams](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/05-knowledge/results/golden_prime_seams_20261203/PRIME.md): prime-factor eligibility is not a prime-generation theorem; the marked ideal version fixes a different ambiguity.
- [Artin/Zeckendorf level-11 field gate](https://github.com/eliottcassidy2000/math/blob/f420985179b8a1134ade263660f408ae72adb0f3/05-knowledge/results/artin_zeckendorf_aliquot_level11_20261130/LEVEL.md): distinguish a cyclotomic inclusion from a splitting prime.
Search across math, each-problem, abstract-structures, numerology and translations found the historical Fibonacci and field studies, not this explicit coprime quadratic allocation. The [previous skew norm gap](https://github.com/eliottcassidy2000/each-problem/commit/f2f1ef40193e5a83520cb9e7433fe6b9977234d3) is a complementary shifted norm at the ramified prime; here the numerator factor is unramified and labelled by its Gauss residue. Neither identity decides Fermat-prime finiteness, Pell irreducibility, general Hamilton extremality or class-number behavior.
