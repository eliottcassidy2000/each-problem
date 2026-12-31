# S649: sharp local entropy of Euler prime windows and the class-number failure scale

Status: completed scoped unconditional quadratic prime-window theorem and singular-series asymptotics. The actual infinite prime-window statement is explicitly conditional on Dickson's conjecture. Independently audited by arithmetic_bridges.

## Source

Read [S649](https://github.com/eliottcassidy2000/math/commit/b3b35855e72639148941f0ef043008d3c248feef), HYP-2225, reflection, computational source/output and broadcast packet. The source's Euler-Rabinowitsch polynomial is f_p(x)=x²+x+p, with square endpoint f_p(p−1)=p². The six lucky primes p=2,3,5,11,17,41 correspond to class-number-one discriminants −7,−11,−19,−43,−67,−163. We retain the literal input window and its marked modular collisions, not just the tournament spine count.

## 1. A short unconditional first-failure gate

For every prime p outside the six lucky primes, write D=4p−1 and X(p) for the first nonnegative x with composite f_p(x). Then
    X(p)≤floor((√(D/3)−1)/2).
In particular no nonlucky prime has a prefix approaching the linear p−1 endpoint. This is a direct consequence of known class-number-one and quadratic-form reduction results, not an independent solution of the class number problem. Related short-window results for general quadratic polynomials are known.

Proof. If D is not squarefree, let odd q satisfy q²|D. The quotient D/q²≡3 mod4 is at least3, so q≤√(D/3)<p. Then −D≡0 modq and f_p has a double root modulo q with representative (q−1)/2. Its value exceeds q and is composite.

If D is squarefree, −D is the fundamental discriminant of Q(√−D). By the [Heegner–Baker–Stark theorem](https://pubmed.ncbi.nlm.nih.gov/16591455/) and p outside the list, its class number exceeds1. Choose the reduced primitive positive definite form (a,b,c) in a nonprincipal class, so a>1, |b|≤a≤c and 3a²≤4ac−b²=D. A prime q|a has q≤√(D/3)<p. Since p is odd, −D≡5 mod8 and b is odd, so a cannot be even (otherwise b²−4ac≡1 mod8); therefore q is odd. The identity b²+D=4ac gives a root of f_p(x)=0 modq via x=(b−1)/2. The symmetry x↔−1−x gives a root in [0,(q−1)/2]. Its positive polynomial value is ≥p>q, hence composite. This proves the bound. For the lucky six, the finite prime-value check through their respective endpoints proves X(p)=p−1. Classical background: [Mollin–Williams, On prime valued polynomials and class numbers, Nagoya Math. J. 112 (1988), Theorems 1.1–1.2](https://doi.org/10.1017/S0027763000001185).

Exact sieve over all 78,498 primes p≤10^6 confirms the bound and exactly six lucky primes. Among nonlucky primes the longest run is 10; successive records in increasing p are (p,X)=(7,1),(29,2),(101,4),(347,5),(1277,7),(21557,8),(844427,10). Largest checked normalized X/√p occurs at p101, X4. These are finite observations, not claims about infinite record holders.

## 2. Exact local prime-prefix capacities

Now let the positive integer p vary, and require primality of the L forms
    p+i(i+1), 0≤i<L.
For an odd prime q, two shift residues collide iff
    i(i+1)≡j(j+1) modq ⇔ i≡j or i+j+1≡0 modq.
The first (q+1)/2 nonnegative indices therefore have distinct shift residues, and all later residues are in that image. Thus the exact number of forbidden p residues is
    ν_q(L)=min(L,(q+1)/2) (q odd), ν_2(L)=1.
For every finite L the forms are locally admissible. In particular the Hardy–Littlewood local singular series is
    S_L=∏_q (1−ν_q(L)/q)/(1−1/q)^L.
This is positive and convergent for fixed L; the result below concerns this exact deterministic product, not the unproved actual prime density of these forms. The subject is classically studied in [Granville–Mollin, Rabinowitsch revisited](https://intra.dms.umontreal.ca/~andrew/2001.php).

## 3. Large-window singular-series asymptotic

Let ℓ=log L and a=log 2. Then as L→∞,
    log S_L = L log log L + γ L − L/log L
      + (π²/12−1) L/log² L + O(L/log³ L).
Here is the cancellation calculation, including the second coefficient.

For odd q≤2L, 1−ν_q/q=(1−1/q)/2; q=2 contributes the one special factor. Hence the exact small-prime logarithm is
    (L−1) Σ_{q≤2L}[−log(1−1/q)] −(π(2L)−1) a.
By the classical effective prime number theorem and Mertens product estimate, its expansion is
    L(log ℓ+γ) +(a−2a)L/ℓ
      + [−a²/2−2a(1−a)] L/ℓ² + O(L/ℓ³).
Indeed log log(2L)=log ℓ+a/ℓ−a²/(2ℓ²)+O(ℓ^−3) and π(2L)=2L/ℓ+2(1−a)L/ℓ²+O(L/ℓ³). The constants removed by L−1 and π−1 are negligible at this scale.

For q>2L set H(t)=log(1−1/t)+1/t. Replacing −L log(1−1/q) by L/q changes the tail by O(L Σ_{q>2L}q^−2)=O(1/log L). The tail is therefore
    Σ_{q>2L} H(q/L)+O(1/log L)
    = L∫₂^∞ H(t)/(ℓ+log t) dt + O(L/ℓ³).
The last step follows by partial summation with π(x)=Li(x)+O(x exp(−c√log x)); H=O(t^−2), H'=O(t^−3). Expanding the denominator through ℓ^−2 gives L I₀/ℓ−L I₁/ℓ²+O(L/ℓ³), since ∫|H|log²t is finite. Exact integrals:
    I₀=∫₂^∞ H(t)dt=log 2−1,
    I₁=∫₂^∞ H(t)log t dt=1−2a+(3/2)a²−π²/12.
For I₀ use primitive (t−1)log(1−1/t). For I₁ let F(t)=(t−1)log(1−1/t)+1; F'=H, F→0. Integration by parts gives I₁=−(1−a)a−∫₂^∞F(t)/t dt. With u=1/t, F=Σ_{k≥1}u^k/[k(k+1)], so the last integral is
    Σ_{k≥1}2^(−k)/[k²(k+1)] = Li₂(1/2)+a−1.
Use Li₂(1/2)=π²/12−a²/2, from its standard integration identity. The log2 terms now cancel: first coefficient −a+(a−1)=−1, second coefficient −a²/2−2a(1−a)−I₁=π²/12−1. QED.

## 4. Exact one-more-position tariff

For any L≥1, the residue count increments by one only for q>2L (all smaller prime images are saturated). Consequently
    S_(L+1)/S_L = ∏_{q≤2L}(1−1/q)^−1 · ∏_{q>2L}(1−L/[(q−L)(q−1)]).
The exact local tail factor comes by dividing the forbidden-residue factors: q(q−L−1)/[(q−L)(q−1)]=1−L/[(q−L)(q−1)]. In particular a new position has a local entropy gain of ∼e^γ log L. More precisely,
    log(S_(L+1)/S_L)=log log L + γ + π²/(12 log² L)+O(log^−3 L).
To see this independently of differencing the global asymptotic, Taylor-expand the tail logarithm: its first term is −Σ_{q>2L} L/[q(q−L)] with error O(1/(L log L)) from replacing q−1 by q and the quadratic remainder. Partial summation now gives
    −J₀/ℓ + J₁/ℓ² + O(ℓ^−3),
where J₀=∫₂^∞ dt/[t(t−1)]=a, J₁=∫₂^∞ log t dt/[t(t−1)]=a²+Li₂(1/2)=π²/12+a²/2. The small-prime Mertens term is log ℓ+γ+a/ℓ−a²/(2ℓ²)+O(ℓ^−3). Adding gives exactly the displayed incremental tariff: the entire order 1/log L cancels. This supplements rather than assumes the global asymptotic.

## 5. Conditional exact first-failure lengths

For each specified L≥1, Dickson's conjecture would imply infinitely many prime p with X(p)=L. Choose a prime q>L(L+1) and fix p≡−L(L+1) modq. Then the Lth value is divisible by q and, for p sufficiently large, exceeds q. All earlier L shifts are different nonzero residues modq under this condition (the differences of shifts are nonzero integers of absolute value <q). In the new parameter p=b+q t, the first L affine forms remain distinct with positive coefficient q and locally admissible: at q all values are nonzero, at any other prime q is invertible and the capacity formula ν<prime applies. Dickson would yield infinitely many simultaneous prime values, including p itself. The first failure is then exactly L. This is conditional, unlike the exact local product and asymptotics.

## Replay and three archive lenses

A direct sieve through p≤10^6 (value sieve through 2·10^6, larger than every needed first-composite value by the proved bound) verifies the six lucky endpoints and all first failures. Modular capacity replay checked every prime q≤500 and L≤500: all 47,500 checks passed. Exact finite replay:
```js
const N=1000000,U=2000000,s=new Uint8Array(U+1).fill(1);
s[0]=s[1]=0;
for(let p=2;p*p<=U;p++)if(s[p])for(let i=p*p;i<=U;i+=p)s[i]=0;
const lucky=[],records=[];let max=0,count=0;
for(let p=2;p<=N;p++)if(s[p]){
 count++;let x=0;while(s[p+x*(x+1)])x++;
 if(x===p-1){lucky.push(p);continue}
 if(3*(2*x+1)**2>4*p-1)throw Error("failure bound");
 if(x>max){max=x;records.push([p,x]);}
}
if(count!==78498||max!==10||JSON.stringify(lucky)!=="[2,3,5,11,17,41]")throw Error("census");
let checks=0;
for(let q=2;q<=500;q++)if(s[q]){
 const R=new Set;for(let L=1;L<=500;L++){
  R.add((L-1)*L%q);if(R.size!==(q===2?1:Math.min(L,(q+1)/2)))throw Error("capacity");
  checks++;
 }
}
if(checks!==47500)throw Error("count");
```
The singular product tails converge absolutely for fixed L; no semiprime/primality inference is made from truncated products.

- [THM-4666 Kronecker tournament ranking excess](https://github.com/eliottcassidy2000/math/commit/309af1b454e9cb2814a33fdecd14cace29f54901): class numbers are a separate arithmetic order register, not the same as prime-window lengths.
- [S91g logarithm / Euler dilogarithm](https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441): here the classical dilogarithm contributes an actual π²/12 coefficient in a logarithmic local product.
- [S115 discriminant symmetry](https://github.com/eliottcassidy2000/math/commit/609aab95ecdf8303b181d889a3f096840d78e576): the reflection of quadratic roots is the exact finite reason local residues saturate at half rather than an arbitrary count.

Independent arithmetic_bridges audit confirmed the class-number reduction, local saturation, exact-prefix conditional construction, first- and second-order asymptotics, and distinct incremental cancellation. No actual prime-tuple density beyond Dickson and no new proof of the nine class-number-one fields are claimed.
