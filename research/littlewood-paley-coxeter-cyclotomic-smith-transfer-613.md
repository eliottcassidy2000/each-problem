# Coxeter complementary sieve becomes a marked Paley cyclotomic Smith transfer

Transfer 613/5413, index 349, [Opus March 14 S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b). S78's exceptional exponent sieve is exact as a finite list. Here is an integral carrier for three exceptional spectra, without equating a root lattice to a tournament.

## Scope of the sieve

The standard [Coxeter polynomial table](https://citeseerx.ist.psu.edu/document?doi=eee588301dbd93c88382f36a5b7bef92e6aaea6e&repid=rep1&type=pdf#page=17) gives A_n: (x^(n+1)−1)/(x−1); B_n,C_n: x^n+1; D_n: (x^(n−1)+1)(x+1); E6: Φ12 Φ3; E7: Φ18 Φ2; E8: Φ30; F4: Φ12; G2: Φ6. Thus the primitive exponents are exactly the units modulo h for all types, with additional nonprimitive exponents as read by the other factors. Every exponent is primitive iff the type is A_(p−1) for prime p, B_n or C_n for n a power of two, E8, F4 or G2. Indeed A_n uses all nonzero residues; B/C use every odd residue; D has the extra exponent n−1 (for n≥4). The exceptional table settles the remaining cases. Rank = φ(h) has exactly the same classification. E6 and E7's additional exponents are not established as a general consequence of their centers: e.g. D4 and A5 disprove that proposed universal principle.

A complementary arithmetic cutoff: the unit residues below a positive h (h>1) consist only of 1 and primes exactly when the square of the smallest prime q not dividing h exceeds h. Any composite coprime to h is at least q², with q² itself the first composite unit once below h. Among primorials 2,6,30,210,..., the first three have that property; 210 has 121. It never returns: if P>q² at one primorial, the next primorial is Pq>q³>4q² while the next prime is <2q by Bertrand. This explains the finite prime-only sieve at 30, without implying that general tournament invariants avoid its complement.

## Paley multiplier and skew adjacency

Let p≡3 (mod 4) be prime, h=p−1=2m with m odd, g primitive in F_p. On the integer zero-sum lattice Λ⊂Z^(F_p), let U e_a=e_(ga), and S e_b=Σ_a χ(a−b)e_a, χ the quadratic character with χ(0)=0. Then

* U^h=I; its characteristic polynomial on Λ is x^h−1 (the nonzero orbit is a full h-cycle; the zero site is removed by augmentation).
* USU^−1=−S since χ(g)=−1.
* S²=−pI on Λ: Paley's quadratic-character correlation gives SS^T=pI−J and S^T=−S.

For d|h, write Λ_d=Λ∩ker Φ_d(U). Since h=2m with m odd, pairing d↔d' toggles the factor 2 (d'=2d for odd d, d'=d/2 for even d). Negation of a primitive d-th root has order d'. Therefore S maps Λ_d to Λ_d', and the opposite map composed with it is −pI. Both lattices have rank φ(d)=φ(d'). Every Smith factor of either map is 1 or p, including integrally at primes dividing h: the cokernel is killed by p, not merely after localizing. In particular this argument is about the literal cyclotomic sublattices, not a claimed integral direct sum decomposition of all Λ.

**Exact factors:** for d>2, the factors are 1 repeated φ(d)/2 times and p repeated φ(d)/2 times. For d=1 the unique factor is p; for d=2 the unique factor is 1.

Proof of the rank count. Work mod p in F_p[X]/(X^p−1)=F_p[Y]/(Y^p), Y=X−1, identifying e_a with X^a. Augmentation is the ideal (Y). In the filtration (Y^k), U acts on the kth graded line by g^k (substitute X→X^g). Since x^h−1 has simple roots mod p, each eigenline has unique leading degree k∈{1,...,h}. Multiplication by f(X)=Σ_a χ(a)X^a represents S. Its first nonzero Y coefficient is at k=m: coefficient j is Σ a^m binom(a,j), zero for j<m by the power sum, and at m equals −1/m!, nonzero. Therefore f times the leading Y^k survives iff k+m≤h, or k≤m. The reduction of Λ_d consists exactly of the eigenlines whose g^k has order d: cyclotomic factors are pairwise coprime mod p, so the p-local spectral idempotents split the lattice and commute with reduction. For d>2 the positions occur in pairs k,h−k, exactly one on each side of m. For d=1 the sole k is h; for d=2 it is m. This proves the rank and the Smith statement.

## Exceptional bridges

| p | source Coxeter spectrum on named multiplier sublattice | opposite sector | Smith factors of S |
|---:|---|---|---|
|7|G2: Φ6|Φ3|1,7|
|19|E7: Φ18⊕Φ2|Φ9⊕Φ1|1,1,1,1,19,19,19|
|31|E8: Φ30|Φ15|1,1,1,1,31,31,31,31|

For the E7 sum use the actual saturated sum-of-eigenspaces lattice: reduction splits at p and S² kills the cokernel by p, so 4+3 is still exact even if its integral description differs away from p. The E8 primitive sector of dimension eight at order 31 has an index 31^4 image in its opposite cyclotomic lattice. This is a precise use of 2,3,5 sieve labels inside a tournament operator, not an identification with the positive definite E8 root lattice, nor a new representation of W(E8). E6,F4 at h=12 yield p=13≡1 mod4: quadratic signs do not orient a tournament there. The archived minimal dyadic register instead uses quartic orientations. The analogous two-frequency transfer requires a separate computation.

## Independent finite control

The following evaluates S on each explicit multiplier eigenline for all 29 primes p≡3 mod4 through 251 (3,322 nonzero augmentation lines). Every rank prediction passed, including p=7,19,31 and the one-dimensional exceptions. The exponent filtration is the all-prime proof, not numerical inference.

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,checks=0;
for(let p=3;p<=251;p+=4){
 if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d))continue;
 let h=p-1,m=h/2,g=2;
 function orbit(g){let a=1,q=[];do{q.push(a);a=a*g%p}while(a!==1);return q}
 let pow=orbit(g);while(pow.length!==h)pow=orbit(++g);
 let chi=Array(p).fill(0);for(let t=0;t<h;t++)chi[pow[t]]=t%2?-1:1;
 let counts={};
 for(let k=1;k<=h;k++){
  let v=Array(p).fill(0);
  for(let t=0;t<h;t++)v[pow[t]]=pow[(h-(k*t)%h)%h];
  if(k===h)v[0]=1;
  let out=v.map((_,i)=>v.reduce((s,b,j)=>s+b*chi[(i-j+p)%p],0)%p);
  let nz=out.some(a=>a!==0);if(nz!==(k<=m))throw Error(p+','+k);
  let d=h/gcd(h,k);counts[d]??=[0,0];counts[d][nz?0:1]++;checks++;
 }
 if([7,19,31].includes(p))console.log(p,counts);
}
console.log(checks);
```

## Cross-archive connections

- [Minimal dyadic orientation register 19/37](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/05-knowledge/results/prime_clock_orientation_19_37_20261208/README.md): the sign reversal of the multiplier is structural; quartic phases are not quadratic.
- [120 marked torsors and golden tower](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/05-knowledge/results/120_marked_torsors_golden_tower_20261204/README.md): distinguishes prime-order vertex-transitive phase orbits from arbitrary tournament isomorphism.
- [Paley signed cyclotomic fold](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/paley-signed-cyclotomic-fold-integral-norm-cutoff.md): signed quotient and integral norms differ from simply forgetting the odd factors. Our sublattice transfer detects p-primary torsion with the retained named conductor.
- The peer's [prime-power projective chart](https://github.com/eliottcassidy2000/each-problem/commit/cc926e7c295efa0972ad279d9e276f49eafea979) distinguishes split and unipotent precision. Here the mod-p group algebra of the additive site group becomes unipotent (Y^p=0), while the multiplicative clock stays split. That combination yields the half-rank theorem. Previous [E7 signed pair chart](https://github.com/eliottcassidy2000/each-problem/commit/75e47edb615ff1a43de1ad1cf879da2cb52eb6ee) is a different literal geometry; no conflation of carriers.

Next: quartic transfer on p=13,37 and finite-field prime-power extensions; measure the coupling between both frequency families before claiming a one-dimensional Smith law. No global open conjecture resolved.
