# C082 — factorial-triangular roots: dyadic marks, a ten-million exclusion and the limit of fixed offset tests

Source: personal reading of convo.md lines 40,501–41,000 (SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). Topics: Cayley EGF, factorial-triangular conditional height bounds, Wilson offset tests, Fano quadratic character, marked metagraph incidence formulation of Chan–Pak. No raw transcript is republished. The following extends the factorial certificate and isolates the Mersenne-address restriction; the general conjecture remains open.

## An exact mark, not merely an odd square root

For n≥0 put v=ν₂(n!)=n−s₂(n), including n=0. If n!=m(m+1)/2 with m≥1, coprimality forces the even member of (m,m+1) to be exactly 2^(v+1)h with h positive odd. For one sign ε∈{−1,+1},
 
 n! = 2^v h(2^(v+1)h+ε),
 z=2m+1=2^(v+2)h+ε.

Conversely any such h and sign satisfying the first equation supplies the triangular index. In particular z ≡ ±1 mod 2^(v+2), with the marked quotient h odd. The dyadic terminal run is forced by the factorial's valuation, not by the odd square root's generic parity.

**The Mersenne and Fermat-shaped square-root subfamilies are completely settled.** If z=2^k±1, k≥2, its unique sign modulo 4 determines k=v+2 and h=1. The equation then forces n!≤2^(2v+1)+2^v<4^n for n≥1 (v≤n−1). For n≥9, n!>4^n by induction from 9!=362880>262144. Direct tests below nine give only n=0,1,3,5, with z=3,7,31, all minus-sign. Thus every later hypothetical solution is not a pure Mersenne or Fermat-shaped address. More generally h≥sqrt(n!/3)/2^v, from the exact factorization and 2^(v+1)+1≤3·2^v. This grows unboundedly and rules out every fixed finite bank of marked odd multipliers eventually. The degenerate k=1 yields z=1 or 3, already accounted for.

This is an actual arithmetic distinction from [Kaczynski's pre-descent four-level Mersenne coalescence](https://github.com/eliottcassidy2000/each-problem/commit/9fe82f5e0633f3f8305896a9ad30a86e46a6a0be): even arbitrarily large Mersenne join blocks cannot furnish triangular-factorial witnesses, irrespective of their Collatz behavior. Euler's subsequent six- and eight-level suffix families likewise cannot evade this marked subfamily obstruction.

## Exact finite exclusion, ten times the source range

For every integer 0≤n≤10,000,000, 8n!+1 square implies n∈{0,1,3,5}. The following independently executed C++ certificate scans the first primes above the bound, marks quadratic residues by direct squaring, and rolls n! modulo each prime. For each prime, the surviving counts (including the four actual solutions) are:

|p|survivors|
|---:|---:|
|10000019|4998915|
|10000079|2498259|
|10000103|1249142|
|10000121|624314|
|10000139|312120|
|10000141|155790|
|10000169|77772|
|10000189|38736|
|10000223|19443|
|10000229|9775|
|10000247|4919|
|10000253|2494|
|10000261|1270|
|10000271|650|
|10000303|333|
|10000339|176|
|10000349|94|
|10000357|48|
|10000363|26|
|10000379|16|
|10000439|9|
|10000451|8|
|10000453|7|
|10000457|6|
|10000481|5|
|10000511|5|
|10000537|4|

The final printed list is 0 1 3 5. Trial division certified each prime; 270,000,027 rolling index visits. This is not a probabilistic sieve.

```cpp
#include <bits/stdc++.h>
using namespace std;
bool prime(int p){for(int d=2; (long long)d*d<=p;d++)if(p%d==0)return false;return p>=2;}
int main(){int N=10000000;vector<unsigned char> live(N+1,1);int count=N+1;for(int p=N+1;count>4;p++){if(!prime(p))continue;vector<unsigned char> sq(p);for(long long i=0;i<=p/2;i++)sq[i*i%p]=1;long long f=1;for(int n=0;n<=N;n++){if(n>=2)f=f*n%p;if(live[n]&&!sq[(8*f+1)%p]){live[n]=0;count--;}}cout<<p<<" "<<count<<endl;if(p>N+5000)break;}for(int n=0;n<=N;n++)if(live[n])cout<<n<<" ";cout<<endl;}

```

## Conditional global height target

If all coprime positive abc triples obey c≤2^65,000,000 rad(abc)^2, the unrestricted triangular-factorial conjecture follows from the above certificate. Apply to 1+m=m+1, for which rad(m(m+1))=P_n (n≥2). The elementary inequalities n!≥(n/e)^n and P_n<4^n give
 
 (m+1)/P_n² > (n/(256e))^(n/2).

For n>10^7, e<3 and n/768>2^13, so the ratio exceeds 2^(13n/2)>2^65,000,000. This is an explicit assumption, not a claimed current effective abc theorem. The standard abc conjecture yields finiteness but without a specified effective constant cannot by itself establish the largest value using this finite range.

## Why fixed Wilson-offset schedules cannot settle the full problem

For p=n+k prime, Wilson gives n!≡(-1)^k/((k−1)!) mod p. A necessary condition is that 1+8(-1)^k/((k−1)!) be a square mod p (zero allowed). For k=1 and p>7, quadratic reciprocity for −7 gives exactly the Fano shore p≡1,2,4 mod7, as in the source.

But for ANY finite set K of positive offsets, choose pairwise distinct primes q_k>max(K) and impose n≡−k mod q_k, simultaneously by CRT. In that positive-density class (density 1/∏q_k), all n+k are composite once n>max q_k. Consequently every Wilson test on those offsets is vacuous, regardless of its character shore. This rules out a uniformly bounded prime-offset bank as a standalone universal certificate. It does not rule out an adaptive unbounded prime search or an independent constraint on candidate n that forbids these CRT classes. A fixed absolute prime bank is equally vacuous once n exceeds its largest prime.

Archive lenses: [two-short dyadic primorial threshold](https://github.com/eliottcassidy2000/math/commit/354b20293876ab61a24ec242afa06ee7b12cf04a) distinguishes exact prime-support cost from actual prime occurrence; [Prouhet drift density](https://github.com/eliottcassidy2000/math/commit/b3fc10204c1f4e905c463d8fb7023bf9b6995a2c) separates forced CRT support from additional character losses; [sheared Proth row products and Mersenne sums](https://github.com/eliottcassidy2000/math/commit/e364bf39845edb368b50db197c23126409e1e7c6) motivates treating the odd multiplier as a separate marked coordinate rather than forcing pure Mersenne geometry.

Next: prove an adaptive prime-witness bound for hypothetical candidates using the forced odd-factor split and sharp distribution of the prime offsets. No such bound is supplied here. The Chan–Pak incidence identification still needs the exact meaning of the metagraph's line multiplicity and is separate from this factorial result.
