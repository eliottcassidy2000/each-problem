# Transfer 507 / opus S8: Dedekind realization of a fixed rung has density zero, with real exceptions

[Source opus S8](https://github.com/eliottcassidy2000/math/commit/22008dcf7115eb3e31d92e533545d1ea83038aa7) distinguishes modular value from deciding if a covering set exists. Its reported n=12..14 transition was later explicitly refuted by [opus S10's keep-core family](https://github.com/eliottcassidy2000/math/commit/e4744908a030425950c8ca325f45038667b4756f); we do not assume the optimal covering rung. [Earlier S5](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964) found no single observer for nonconstruction rungs at n=14. This transfer gives a precise all-n replacement: fixed-rung one-sum realization is arithmetically sparse, but not impossible. This is an assertion about scalar equalities, not existence of an interval witness or an unrestricted modular-forms bound.

## Theorem
Fix any integer a≥2. At order n put d=n−1, k=ad+1, rung margin M=(a−1)/(nk). A single-observer realization in the archived normalization is
```
s(h,k) = −n(a−1)/(12k),  gcd(h,k)=1.
```
The set of n≥a for which such h exists has natural density zero. In particular, the necessary local condition for each prime ℓ|k, ℓ odd, is
```
(a²+1)(a²−4a+1) is a square modulo ℓ.
```
More strongly it must be a square modulo any odd divisor of k. Rung a=2 has discriminant −15, so no realization when an inert prime divides 2n−1 (for instance 7 divides it, i.e. n≡4 mod7), or when 9 or 25 divides it. Yet n=42, h=57 or 67, k=83 really does give s(h,k)=−7/166. Thus the numerical single-Dedekind representation does occur away from the cyclotomic construction a=n. It is not a criterion for selecting a physical optimum.

## Proof
For the usual sawtooth Dedekind sum, put Q(h,k)=12k s(h,k). Classical Dedekind reciprocity gives exact integer recursion for coprime 0<h<k:
```
h Q(h,k) = h²+k²+1−3hk−k Q(k mod h,h),    Q(0,1)=0.
```
It proves integrality and Q(h,k)≡h+h⁻¹ mod k jointly by induction: the numerator is zero mod h by the smaller congruence, and reduction of the equality mod k gives the new congruence. In our target Q=−n(a−1)≡d+2−a mod k, so
```
h²−(d+2−a)h+1≡0 mod k.
```
As ad≡−1, multiplication of its discriminant by a² gives (a²+1)(a²−4a+1) mod k. Since a is invertible mod k, the displayed squareclass condition follows (4 is a unit at odd moduli).

Let D(a) denote that discriminant as an integer. It is nonsquare for every fixed a≥2. For a=2,3 it is negative. For even a≥4 the two positive factors are coprime, and a²+1 is strictly between consecutive squares. For odd a≥5 their gcd is 2; if their product were square then both halves would be squares r²=(a²+1)/2,s²=(a²−4a+1)/2. But r²−s²=2a and a<r+s<2a. The lower inequality follows from 4r²s²−(2a−1)²=a²(a²−4a−2)>0. Thus 1<r−s<2, contradiction.

For a nonsquare D, its quadratic character χ (at odd primes away from the discriminant) is nonprincipal periodic by quadratic reciprocity. Its partial sums are bounded, so L(s,χ) is bounded above uniformly for real s>1 tending to 1 (summation by parts). Euler product and log expansion imply Σ_p χ(p)/p^s is bounded ABOVE, whereas Σ_p 1/p^s diverges as s↓1. Therefore Σ_{χ(p)=−1}1/p diverges; finitely many primes dividing 2aD do not matter. Each such prime excludes one residue n mod p via k=a(n−1)+1≡0. For any finite collection of these primes, the upper density of surviving n is at most the CRT product ∏(1−1/p). The product can be made arbitrarily small, proving density zero. No asymptotic assertion about the number of actual equalities inside the surviving squareclass sieve is needed.

For a=2, D=−15, a square mod 7 would have to be 6, impossible. A square congruent −15 modulo 9 or25 cannot exist because its 3-adic or5-adic valuation would be exactly 1. These are explicit finite progression exclusions.

## Two modular values, not one generic observer
There is nonetheless a universal exact signed pair of Dedekind reads. Since a d≡−1 mod k, inverse/converse symmetry and one reciprocity computation give
```
12s(a,k)=(d−a)(1−1/k),   12s(d,k)=−12s(a,k).
```
The first identity follows from k≡1 mod a and 12s(1,a)=(a−1)(a−2)/a. At a=n, d=a−1 it gives −12s(a,k)=1−1/k and reproduces the cyclotomic margin. For a fixed rung it has a big polynomial part and an inverse-denominator correction of the opposite kind. The exact all-rung *regularized* scalar relation is
```
n²M = n[(d−1)(12s(1,k)−k+3)/2 − (d−a) + 12s(a,k)].
```
This follows by 12s(1,k)−k+3=2/k and the previous paired identity, giving n(a−1)/k. It is a two-observer formula plus explicit regularizing terms, not a claim of one canonical dynamical modular observer. The arithmetic curvature transition is not required for this identity.

## Exact replay: rung 2 over 4≤n≤2000
Checked all 1,311 solutions of the necessary quadratic congruence in that range by the exact integer reciprocity recursion, without floating-point. Precisely 30 n admit an observer:
42,114,162,362,378,434,474,498,594,642,714,762,794,834,978,1002,1122,1154,1298,1434,1442,1482,1514,1578,1602,1674,1794,1802,1874,1962.
At n=42, the two h are 57 and67; at n=162, four h are 62,99,232,252. Some local roots fail the full reciprocity equality. Direct sawtooth computation of s(57,83) gives Q=−42.
```js
function q(h,k){
 if(!h)return 0;
 let v=h*h+k*k+1-3*h*k-k*q(k%h,h);
 if(v%h)throw Error("integrality");
 return v/h;
}
let count=0,hits=[];
for(let n=4;n<=2000;n++){
 let k=2*n-1,t=n-1,good=[];
 for(let h=1;h<k;h++){
  if((h*h-t*h+1)%k)continue;
  count++;if(q(h,k)===-n)good.push(h);
 }
 if(good.length)hits.push([n,good]);
}
if(count!==1311||hits.length!==30||hits[0][0]!==42)throw Error("census");
if(q(57,83)!==-42||q(67,83)!==-42)throw Error("first");
```
Integers are exact in the tested numerical range; recurrence extends to arbitrary integers by BigInt.

## Archive/peer bridges
- [S4 continued-fraction rung residual](https://github.com/eliottcassidy2000/math/commit/1b14f2ac6bec40693b51d2244daad99c02313671): the two regularized observers keep its actual denominator rather than mistaking the numerical rung for a proof of its realization.
- [S5 Euclidean reciprocity](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964): using the exact integral congruence before computing full sums replaces an exhaustive arbitrary observer search with a squareclass test.
- [S7 interval versus generic residues](https://github.com/eliottcassidy2000/math/commit/5a28f294ecaab8cb6a6e553e57d080285dfab3b0): an accidental scalar equality like n=42 is not an identified interval chart, and does not contradict a correctly scoped witness-residue theorem.
- Riemann's [signed four-charge discriminant 13 cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ff7c5dcf5cc48c486120553da070816be5497b5e) isolates an actual squareclass rather than a value analogy. Here the exact discriminant depends on a; for rung 2 it is −15, giving a genuine prime exclusion at the apex 7. This is a different arithmetic realization question.

The full value/existence distinction survives, but the categorical claim that no nonconstruction scalar value can equal a single Dedekind sum is false. No unrestricted LRC or modular proof of covering-min is claimed.
