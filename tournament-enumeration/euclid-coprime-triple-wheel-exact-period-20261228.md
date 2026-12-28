# Coprime-triple residual tape: exact finite-wheel period and first missing-prime defect

Corpus pass 71, chunk 61. The odd normalized tournament low-bit formula in the archived [Coxeter phase study](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md) contains the parity of the number of distinct positive pairwise-coprime odd triples summing to n, including triples containing 1. We prove an exact ordinary generating-function theorem for every finite prime-bank approximation of that parity, not a periodicity theorem for the actual triple count.

Let M be squarefree odd (including 1). For odd n≥3 put c_M(n) equal to the number of distinct positive odd triples a<b<c, a+b+c=n, such that for every prime p|M at most one of a,b,c is divisible by p. Write b_M(k)=c_M(2k+3) mod2, k≥0. Let c(n) be the full pairwise-coprime triple count.

**Theorem.** The least period of b_M(k) is 12M, starting at k=0 (equivalently 24M in the odd n coordinate). The corrected tournament tape b_M(k)+(1−(2/(2k+3)))/2 mod2 has least period 12M except M=3, where it is 18. The initial exceptional normalized tournament coefficient at n=3 is omitted from this periodic comparison. If p is the smallest odd prime not dividing M, the first discrepancy between b_M and full triple parity is at n=4p+1, i.e. k=2p−1.

## 1. Exact rational generating function

Write each odd number as 2(i+Mu)+1, with 0≤i<M, u≥0. Let U(x)=sum x^i over i with gcd(2i+1,M)=1, U_j=U(x^j), V=1+x+...+x^(M−1), Q=x^M. Define A(x) as the sum of x^(i+j+k) over valid distinct ordered-by-size residue triples i<j<k (the finite prime constraint is imposed literally). Residue triples with one repeated residue necessarily have the repeated residue a unit mod M; the third can be anything except that residue. Three equal residues also must be units.

Distinct numbers within a repeated residue require distinct nonnegative u's. For multiplicity s their sum generating function in Q is Q^(s(s−1)/2)/prod_{j=1}^s(1−Q^j). Therefore over the integers, with x marking (n−3)/2,
```
sum c_M(2k+3)x^k =
 A/(1−Q)^3 + Q(U_2 V−U_3)/[(1−Q)^2(1−Q²)]
 + Q³ U_3/[(1−Q)(1−Q²)(1−Q³)].
```
This counts multiplicity partitions of the residue multiset, not ordered triples divided by a nonunit in F2.

Reduce mod2. The common denominator is
```
D=(1+Q)^4(1+Q+Q²).
N=(1+Q)(1+Q+Q²)A + Q(1+Q+Q²)U_2 V + Q(1+Q)U_3.
```
It divides 1+x^(12M), since (1+Q^3)^4=1+Q^12. The rational expression is proper (the three original numerator degrees are below their denominators). Thus b_M is purely periodic of period dividing 12M, not just eventually periodic.

## 2. Primitive odd-order pole forces the entire odd part 3M

Work in an algebraic closure of F2. At a primitive (3M)-th root alpha, Q is a primitive cube root. The numerator equals Q(1+Q)U_3; the other terms vanish. Now alpha³ has exact order M, so U_3(alpha) is a monomial times the sum of all primitive M-th roots. In characteristic 2 that sum is μ(M)=1, because M is squarefree. For completeness the sum factors by CRT, with each local nontrivial additive character's sum over nonzero residues equal to −1. Therefore the numerator is nonzero at alpha. Any period must be divisible by 3M.

## 3. The two-adic part 4 is also necessary

For M=1 all residues coincide: the series reduces to x³/[(1+x)(1+x²)(1+x³)], with pole order 4 at x=1. For M>1, U(1)=φ(M)=0 mod2, so U_2/(1+x) is a polynomial. Since V=(1+Q)/(1+x), the numerator contains one factor 1+Q and
```
N/(1+Q) = (1+Q+Q²)A + Q(1+Q+Q²) U_2/(1+x) + Q U_3.
```
At a primitive M-th root alpha≠1, this equals A(alpha)+U_3(alpha)+U_2(alpha)/(1+alpha). We show it is nonzero except possibly M=3.

Lift alpha to a primitive complex M-th root and work in its cyclotomic integers before reducing mod2. Put beta=alpha^(inverse of 2 modulo M), so beta²=alpha. The weighted sum T of ALL allowed ordered residue triples (including repetitions) at alpha is beta^(-3)2^ω(M): CRT gives at a prime factor the contribution (sum nonzero)^3+3(sum nonzero)^2=(-1)^3+3=2. In the same ring,
```
T = 6A + 3 U_2 V − 2 U_3.
```
This separates six orders of distinct residues, three orders of exactly two equal residues and one order of three equal residues. Because V(alpha)=0, divide the integral equality by two BEFORE reduction:
```
3 A(alpha) = T(alpha)/2 + U_3(alpha).
```
Reduction at any primitive M-th root in characteristic2 is valid since M is odd (the cyclotomic factors of x^M−1 are disjoint after reduction). Thus A+U_3 is 0 if ω(M)≥2, or beta^(-3) if ω(M)=1.

Meanwhile U_2(alpha)=beta^(-2)μ(M)=beta^(-2) mod2 is nonzero. For ω(M)≥2 the quotient numerator is plainly nonzero. For M an odd prime it could vanish only if beta=1+alpha, whence squaring implies alpha²+alpha+1=0, so M=3. For M=3 use x=1 instead: in the quotient numerator above U_2/(1+x) and U_3 vanish, and A(1)=1 because the three distinct residues form a legal triple. Thus in every M>1 case at least one root of x^M−1 has residual pole order 3. Since a periodic sequence of period t has series denominator dividing 1−x^t, a multiplicity≥3 in characteristic2 forces 4|t. Combining with 3M gives exact period 12M.

The supplementary character bit of 2k+3 has pattern 1100 repeated, hence denominator dividing (1+x)^3. Adding it does not remove any nontrivial-root pole. For M≥5 the order-three pole already occurs at a primitive M-th root distinct from 1; for M=1 the order-four pole survives at 1. The exceptional M=3 has exact first 36 raw bits
```
000111111100100011111000000011011100
```
and corrected bits
```
110100110000010000110100110000010000
```
whose least period is 18. This completes the corrected-tape claim.

## 4. The sharp first discrepancy from the full arithmetic

If a triple violating full pairwise coprimality passes this wheel, at least two distinct odd members share an omitted odd prime q≥p. Their minimum possible sum is q+3q=4q, and the third positive member is at least 1. So every coefficient with n<4p+1 is exact. At n=4p+1 the only such violating triple is {1,p,3p}: it passes every marked prime and fails the omitted p. Thus the first difference is a genuine parity flip, not just one missing count canceled by another. This proves no fixed finite prime wheel of this form gives even the entire parity tape. It does NOT prove the full tape nonperiodic, or exclude other formulas using a finite modulus but not this wheel computation.

For the primorial of odd primes through P, the period grows as 12M in the index clock, while exactness extends only to n<4 times the next odd prime plus 1. The tradeoff is between a local modular carrier and the actual additive sum, not a primality theorem. The smoothed series in the corpus can take the finite periodic correction and express it as a finite roots-of-unity exponential sum; the omitted-prime error must still be charged, and no equality at pi is inferred.

## 5. Exact finite replay

All 44 squarefree odd M≤105 were independently evaluated by residue-multiset enumeration, checking 637 proper divisors of the period and 324 actual prefix comparisons. The first omitted prime and the corrected period were checked at every M. Example: M=105 (3·5·7) has period 1260 in k and first failure n=45 (p=11); M=1 first fails at 13.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true}
function squarefree(m){for(let p=2;p*p<=m;p++)if(m%(p*p)===0)return false;return true}
let checks=0,prefix=0,models=0;
for(let M=1;M<=105;M+=2)if(squarefree(M)){
 const N=12*M;let A=new Uint8Array(N),banks=new Map;
 for(let den of [[1,1,1],[1,1,2],[1,2,3]]){let dp=new Uint8Array(12);dp[0]=1;for(let d of den)for(let x=d;x<12;x++)dp[x]^=dp[x-d];banks.set(den.join(),dp)}
 for(let i=0;i<M;i++)for(let j=i;j<M;j++)for(let k=j;k<M;k++){
  let a=2*i+1,b=2*j+1,c=2*k+1;
  if(gcd(gcd(a,b),M)>1||gcd(gcd(a,c),M)>1||gcd(gcd(b,c),M)>1)continue;
  let num=i+j+k,den;
  if(i===k){num+=3*M;den="1,2,3"}else if(i===j||j===k){num+=M;den="1,1,2"}else den="1,1,1";
  for(let x=0;num+x*M<N;x++)A[num+x*M]^=banks.get(den)[x];
 }
 for(let d=1;d<N;d++)if(N%d===0){if(A.every((x,i)=>x===A[i%d]))throw Error("period "+M);checks++}
 let B=Array.from(A,(v,i)=>v^(i%4<2?1:0)),want=M===3?18:N;
 for(let d=1;d<=N;d++)if(N%d===0&&B.every((x,i)=>x===B[i%d])){if(d!==want)throw Error("residual "+M);break}
 let p=3;while(!prime(p)||M%p===0)p+=2;
 for(let n=3;n<=4*p+1;n+=2){
  let t=0;for(let a=1;3*a<n;a+=2)for(let b=a+2;2*b<n-a;b+=2){let c=n-a-b;if(gcd(a,b)===1&&gcd(a,c)===1&&gcd(b,c)===1)t^=1}
  if((A[((n-3)/2)%N]^t)!==+(n===4*p+1))throw Error("prefix "+M+" "+n);
  prefix++;
 }
 models++;
}
if(checks!==637||prefix!==324||models!==44)throw Error("totals");
```

## 6. Historical lenses and connections

- [Coxeter phases and three binary digits](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md): pairwise common gcd phases really occur in the Burnside low-bit denominator; the finite wheel is a truncation.
- [A000568, Gilbreath and coherent MRB phases](https://github.com/eliottcassidy2000/math/blob/main/research/shannon-a000568-gilbreath-mrb-coherent-walsh-bank.md): named parity phases survive Pascal XOR. Here primitive poles instead determine the least cyclic period; no conclusion about actual prime-index sequences.
- [Prime cycle-index recovery](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session79_tournament_enumeration_20261027/PRIME_CYCLE_INDEX.md): a partition species retains multiplicities, and ordinary univariate composition can erase the marked action. Our residue multiset GF explicitly preserves repeated slots before reducing mod2.
- [Near-linear CRT interval counter](https://github.com/eliottcassidy2000/each-problem/commit/3001dab0612ed5bba199f35e891d214b81fdfb33) excludes 1 by convention; this proof includes it. [Shannon's exact shifted triple sector](https://github.com/eliottcassidy2000/each-problem/commit/6f67ba3b93f848f44a378229066d22ca0c03c1ab) explains why the same parity approximation repeats at higher sector arrival bits.
- [Kaczynski's cyclic three-register seam](https://github.com/eliottcassidy2000/each-problem/commit/b0a5e67076ebe985ec8913066f67b7c5a6974706): a genuine period must retain the forbidden-window boundary. Here an odd primitive pole and a dyadic repeated pole separately force the period.

Next: use the prime-extension difference series to isolate multiple new primes, or bound the actual parity's complexity by something stronger than the impossibility of a finite wheel. This does not prove Schanuel, Chan–Pak, Gilbreath, or a full nonperiodicity theorem for A000568.
