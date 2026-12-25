# Transfer 585 — the complementary sieve is a primitive Coxeter condition, and Fermat numbers are its signed-cycle cokernels

[March S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b) proposed the E8 totative sieve. The structural statement is about characteristic polynomials of Coxeter elements, not a partition of all integers into the subjects of Lie and tournament theory.

## Exact classification
For an irreducible crystallographic root system let h be its Coxeter number and c a Coxeter element on the rational reflection representation. Its exponents are precisely all totatives of h, with no repetitions or extras, iff its characteristic polynomial is Φ_h. The complete list is
```
A_(p−1) (p prime);
B_n and C_n with n a power of 2 (including rank-one aliases);
G2, F4, E8.
```
No D_n (n>=4), E6 or E7 qualifies.

The classical Coxeter polynomials give a direct proof. For A_n, c acts as an (n+1)-cycle on the sum-zero hyperplane, so χ=(x^(n+1)−1)/(x−1)=∏_(d|n+1,d>1) Φ_d; irreducible iff n+1 prime. For B_n and C_n, c is a cyclic coordinate shift with one negative wrap, so χ=x^n+1=∏_(d|2n,d∤n) Φ_d, irreducible iff n is a power of two. Indeed if n=2^r m, m odd, those divisors are exactly 2^(r+1)d for d|m. For D_n, use even signed permutations: a Coxeter element is a negative (n−1)-cycle together with a negative fixed coordinate, hence χ=(x+1)(x^(n−1)+1), always reducible.

Here are the exceptional polynomials, obtained directly by multiplying simple reflections in the standard Cartan bases. They confirm the classical exponent lists and also show the actual imprimitive sectors:
```
G2: Φ6
F4: Φ12
E6: Φ12 Φ3
E7: Φ18 Φ2
E8: Φ30.
```
The center-order relation is not the origin of imprimitive exponents: the determinant of the Cartan matrix equals χ_c(1), so the center order comes from every factor Φ_d with d a prime power (Φ_d(1)=that prime); it need not arise from the imprimitive factors. A_(p−1) has primitive-only spectrum and center of order p; B_(2^r) is primitive-only with Cartan determinant 2. Also E7's sole extra exponent is 9, rather than a new prime. The archived universal E-exponents 1,7,11 are finite intersections, not an infinite generation law for 2^k+3.

## Fermat bridge with an exact integral witness
Let S be the negative-wrap signed shift on Z^n, a B_n Coxeter action; S e_i=e_(i+1) for i<n−1 and S e_(n−1)=−e_0. For every integer a,
```
coker(aI−S) ≅ Z/(a^n+1),
SNF(aI−S)=(1,...,1,|a^n+1|).
```
The convention Z/0=Z applies. Eliminate using e_(i+1)=a e_i; the final relation is (a^n+1)e_0=0. On the quotient S acts as multiplication by a. For a=2 the determinant is odd, so the same cokernel holds on the C_n root lattice (even coordinate sum, index 2): localize at every odd prime and the two lattices coincide, while the odd-order cokernels have no 2-primary part.

For n=2^r the primitive Coxeter polynomial is Φ_(2^(r+1)) and the cokernel order at a=2 is **exactly the Fermat number F_r=2^(2^r)+1**. Conversely if 2^n+1 is prime then n must be a power of two by the elementary odd-factor splitting; the Coxeter polynomial is automatically pure primitive. Thus exactly five Fermat primes is equivalent to exactly five ranks n of the B-family with prime |coker(2I−c)|, counting B1=A1. This is a true reformulation with a cyclic integral carrier, not a proof of finiteness. A separate h+1 version for primitive B/C clocks is also Fermat: h=2n=2^(r+1), hence h+1 prime iff r+1 is a power of 2 and this Fermat candidate is prime. The five known ranks for the determinant test are 1,2,4,8,16; for the h+1 test they are 1,2,8,128,32768.

The primitive clock alone cannot distinguish prime from composite. For every prime q|F_r, 2^(2^r)≡−1 mod q, so ord_q(2)=2^(r+1)=h. For r>=2, h divisible by eight implies q≡1 mod8; the quadratic-residue formula for 2 gives 2^((q−1)/2)≡1, strengthening q≡1 mod 2h. The local scalar eigenspace for eigenvalue 2 is one-dimensional because q is odd and the derivative n 2^(n−1) is nonzero. Already F5=641*6700417 is composite while both prime factors have the same primitive order 64 and satisfy the stronger congruence q≡1 mod128. More generally the same order holds on every prime-power quotient q^e dividing F_r since the signed half-period is −1 there as well. Thus neither common primitive order nor a single local one-dimensional eigenline supplies the missing new Fermat-prime obstruction.

## Reproducibility
The following small exact matrix computation gives the exceptional coefficients in descending order; the proof for the classical infinite families does not depend on finite verification.
```js
function cp(A){let n=A.length,T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
 for(let i=0;i<n;i++){let R=Array(n).fill(0n);for(let j=0;j<n;j++)for(let k=0;k<n;k++)R[j]+=BigInt(A[i][k])*T[k][j];for(let j=0;j<n;j++)T[i][j]-=R[j]}
 let B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j))),c=[1n];
 for(let k=1;k<=n;k++){let C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>T[i].reduce((a,x,l)=>a+x*B[l][j],0n))),tr=C.reduce((a,r,i)=>a+r[i],0n);if(tr%BigInt(k))throw Error('nonintegral trace');let v=-tr/BigInt(k);c.push(v);for(let i=0;i<n;i++)C[i][i]+=v;B=C}return c.join(',')}
function star(arms){let n=1+arms.reduce((a,b)=>a+b-1,0),A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2:0)),idx=1;
 for(let a of arms){let j=0;for(let i=1;i<a;i++){A[j][idx]=A[idx][j]=-1;j=idx++}}return A}
let rows=[cp(star([2,3,3])),cp(star([2,3,4])),cp(star([2,3,5])),cp([[2,-1,0,0],[-1,2,-2,0],[0,-1,2,-1],[0,0,-1,2]]),cp([[2,-3],[-1,2]])];
if(rows.join(';')!=='1,1,0,-1,0,1,1;1,1,0,-1,-1,0,1,1;1,1,0,-1,-1,-1,0,1,1;1,0,-1,0,1;1,-1,1')throw Error('exceptional table');
for(let p of [641n,6700417n]){if(2n**32n%p!==p-1n||p%128n!==1n)throw Error('F5 clock')}
```

## Connections
- [Signed-shift Smith seam](https://github.com/eliottcassidy2000/math/commit/577a307933acf7759b24c8d7d44a99b78be37afe): unit-pivot elimination converts a wrap sign into one literal cyclic quotient.
- [Cyclotomic crystallographic restriction](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4): the exact primitive rank φ(h) is a lattice-dimension condition, now classified for crystallographic reflection representations.
- [Dyadic signed parent cycles](https://github.com/eliottcassidy2000/math/commit/08a4f2e5f0249a54ca0773cce9642bb2fc154238): an actual wrap sign gives the order on the quotient; characteristic-zero cyclotomic factors and integral reduction must be read separately.
- [Fermat's marked affine Jordan transport](https://github.com/eliottcassidy2000/each-problem/commit/62cc1d8773ffc28eb5239ebc9ef38fd77a613cca) likewise separates eigenvalue/order data from the full module. Here all prime factors have the SAME primitive order and scalar local eigenline, but the integral cyclic module retains the entire Fermat integer.

No proof of exactly five Fermat primes, Pollock, Gilbreath or the unrestricted Collatz conjecture. The useful next question is whether a nonlocal integral observable could force a proper nontrivial decomposition of this cyclic module at every r>=5; a primitive clock alone cannot.
