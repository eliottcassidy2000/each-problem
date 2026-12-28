# C067 — Prime/composite floor-coordinate echoes beyond 15→23

Source: conversation chunk 67 (24701–25078); the 32 defect of 15 and the 32 normalized coordinate of 23, fourfold scaling, prime versus composite odd multiplication tables. The existence statements about simultaneous primes are conditional on Dickson's prime-tuples conjecture. The local classification and finite witnesses are unconditional.

## 1. Fixed-core equation and exact local admissibility

Let Δ(n)=4B(n)−C(n)−R(n), with B product-floor, C cube-floor, R inverse cube-root staircase. By [C064](https://github.com/eliottcassidy2000/each-problem/commit/06bac62c0ecf755ea27bb1c02edb812422d899af) extending the [archived floor carry law](https://github.com/eliottcassidy2000/math/commit/68cdc667fcef73b684fca8fff8d2f2142ff2e051),
```
Δ(n)=2Z(n)−4n+3−G(n),
Z(n)=Σ_(x mod n) gcd(x,n), G(n)=#cube-zero residues.
```
Both Z and G are multiplicative by CRT (Z counts all zero-product pairs, G all cube zeros). The normalized third prime floor coordinate is (3P−5)/2 for a prime P. Fix any odd integer A>1. For an odd prime b not dividing A, Z(Ab)=(2b−1)Z(A) and G(Ab)=G(A). Thus the target echo Δ(Ab)=(3P−5)/2 is equivalent to the **linear** equation
```
3P = U b+V,
U=8(Z(A)−A)>0,
V=11−4Z(A)−2G(A).
```
Writing b=6t+r with r∈{1,5} absorbs 2 and 3 (except b=3). The candidate P is integral iff 3|(Ur+V), then its linear form is
```
P=2Ut+c_r, c_r=(Ur+V)/3.
```
The two forms 6t+r and 2Ut+c_r are admissible iff gcd(2U,c_r)=1. Necessity: an irreducible form cannot be divisible by a fixed prime at all t. Sufficiency: both forms are odd; modulo 3 the first is a unit, the second is either a unit-valued constant or nonconstant because of the gcd; each prime ℓ≥5 has at most two forbidden residue classes. No other local obstacle occurs. Thus Dickson implies infinitely many prime echoes for precisely those fixed cores admitting at least one such class. If neither class is admissible, there are at most finitely many exceptions (b=3, b dividing A, or one of the two P forms equal to its fixed prime divisor). This gives a literal equivalence with the corresponding two-linear-form infinitude, not a proof of Dickson.

The squarefree subcase A b: if neither factor core nor b supplies the prime 3, then either some prime factor q≡2 mod3 makes Z≡0 and n≠0, or every q≡1 makes both ≡1. Because G=1, 3P is congruent Z+n mod3; neither case vanishes. With 3 dividing n, integrality requires at least one other prime factor ≡2 mod3. This explains the first semiprime echo 15→23 but does not imply that the new coordinate is prime.

## 2. Complete local exponent classification for prime-power cores

Let A=q^a with q odd prime, a≥1, and write g=a−ceil(a/3). Then
```
Z=q^(a−1)((a+1)q−a), G=q^g,
U=8a q^(a−1)(q−1),
V=11−4q^(a−1)((a+1)q−a)−2q^g.
```
- q=3: only a=1 admits integral echo on infinitely many b≠3, and b≡2 mod3. For a≥2, U≡0,V≡2 mod3.
- q≡1 mod3: Z≡G≡1, U≡0,V≡2 mod3, impossible.
- q≡2 mod3: quantities mod3 are periodic in a mod6, since g(a+6)=g(a)+4. The complete table is

| a mod6 | U mod3 | V mod3 | allowable nonzero b mod3 |
|---:|---:|---:|---:|
| 1 | 2 | 0 | none |
| 2 | 2 | 2 | 2 |
| 3 | 0 | 1 | none |
| 4 | 1 | 0 | none |
| 5 | 1 | 0 | none |
| 0 | 0 | 2 | none |

Therefore, apart from the A=3 semiprime line, the only possible exponents in a prime-power core are a≡2 mod6 with q≡2 mod3, b≡2 mod3. This is an exact exclusion, independent of Dickson. For a allowed, gcd test in §1 completely decides local admissibility.

### Dyadic exponent tower, a=2^(2j+1)

The allowed exponent class picks exactly **odd powers of two** as exponent indices: a=2,8,32,128,... . Here U has prime support only in 2, q, and q−1. V is odd; modulo q, since a≥2 and g≥1, V≡11; modulo any ℓ|q−1, V≡5. The 3 obstruction has already been handled, because U≠0 mod3 and b=6t+5.
Consequently no odd prime ℓ≠3 divides the two coefficients simultaneously unless q=11 or q≡1 mod5. Conversely each such obstruction really divides both (5 always if q≡1 mod5, and 11 if q=11). The latter is already included in q≡1 mod5. Thus for all j≥0:
```
q^(2^(2j+1)) admits an admissible prime echo line
iff q≡2 mod3 and q≠1 mod5.
```
The hypothesis q odd excludes 2. This is an all-rung local theorem, and conditional on Dickson it gives infinitely many echoes per admissible core. It is not a statement about Fermat primes, just an appearance of dyadic exponent rungs in a proven arithmetic constraint.

In particular q=5,a=2 gives A=25, Z=65,G=5, U=320,V=−259. With b=6t−1,
```
P=640t−193,  Δ(25b)=(3P−5)/2.
```
First valid t=2 is b=11, n=275, P=1087, Δ=1628; the squareful core therefore produces echoes genuinely beyond the squarefree semiprime case. At 1≤t≤500 there are 54 simultaneous prime hits excluding b=5. Compare the obstructed A=121: U=1760,V=−1375, gcd(U,V)=55, hence any integer P is divisible by 5 and 11, and cannot be prime. The separate factors and the actual local failure, not mere numerical size, distinguish these two square cores.

## 3. Exact replay

595 direct residue-count comparisons for A odd 3–99 and primes b 5–47 coprime to A confirmed the affine equation. 1,620 prime-power cases (q odd prime up to199, a=1–36) confirmed the mod-three table:
```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function counts(n){let Z=0,G=0;for(let i=0;i<n;i++){Z+=gcd(i,n);if(i*i*i%n===0)G++}return{Z,G}}
let checks=0,corecheck=0;
for(let A=3;A<=99;A+=2){
 let{Z,G}=counts(A),U=8*(Z-A),V=11-4*Z-2*G;
 for(let b=5;b<=47;b+=2)if(prime(b)&&A%b){
  let n=A*b,{Z:ZZ,G:GG}=counts(n),D=2*(ZZ-2*n+1)-(GG-1);
  if(2*D+5!==U*b+V)throw Error("affine");checks++;
 }
}
for(let p=3;p<=199;p+=2)if(prime(p))for(let a=1;a<=36;a++){
 let A=BigInt(p)**BigInt(a),Z=BigInt(p)**BigInt(a-1)*BigInt((a+1)*p-a);
 let G=BigInt(p)**BigInt(a-Math.ceil(a/3)),U=8n*(Z-A),V=11n-4n*Z-2n*G;
 let allow=[1n,2n].filter(b=>(U*b+V)%3n===0n);
 let expected=(p===3&&a===1||p%3===2&&a%6===2);
 if((allow.length===1)!==expected||(expected&&allow[0]!==2n))throw Error("core");corecheck++;
}
let hits=0;for(let t=1;t<=500;t++)if(6*t-1!==5&&prime(6*t-1)&&prime(640*t-193))hits++;
console.log({checks,corecheck,hits});
```

## 4. Archive crosslinks and remaining problem

- [Triangular tiling AM–GM and SCC](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/triangular_tiling_amgm_umbral_scc_20261204/README.md): the normalized prime coordinate is its own dimension register. Our composite correction matches that register only on the explicit local line.
- [F=U+S tagged divisor boxes](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/arithmetic_braids_20260917_divisors.md): prime multiplicity determines G separately from Z. In particular q² and q³ cannot be substituted even when the two factor supports are identical.
- [Independent Gaussian/Eisenstein Fermat discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/6431c1488706d53b06eced9b8efda99c4f1f5c61): the mod-three sign of a factor controls its norm role. Here it controls a genuinely different floor echo; the separate modular 5 test is essential.
- [Compensated prime quartet switches](https://github.com/eliottcassidy2000/each-problem/commit/fbd1377f72d5ff6145638145c7bc3d73ba7e5f0b) supplies a parallel conditional prime-tuples architecture.

Next: characterize the additional primes ℓ|a that can forbid arbitrary a≡2 mod6, and seek an actual tournament compiler in which the same target P is the Hamilton-path count. The echo identity and even Dickson's conjecture do not supply that tournament. No proof of prime distribution, Fermat primes or Collatz follows.
