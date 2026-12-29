# Conversation pass 58 (passage 52) — the odd Burnside tower has an exact finite-precision core

Source: convo.md passage 52, lines 28382–28932, SHA-256 9fa2a6181b091fecac697b2b450e794af7d3fd99b1ad29ed8509973b5b7545f3. The passage connects normalized odd tournament counts, triangular activation bits, factorial/Poisson weighting, the paired square-shell sieve, and Legendre. The new theorem recovers additional bits of *every* odd-cycle sector, rather than only the activation bit. It also gives a precise boundary between the two sieves.

## Setup
For n odd, U_n=A000568(n)/2^((n−1)/2). Burnside gives its k-cycle sector (odd k=2s+1≤n) as
C_k(n)=2^(2s²) Σ_{λ} 2^Γ(λ)/z_λ,
where λ runs over unordered partitions of n into k odd parts; Γ=Σ_{i<j}(gcd(a_i,a_j)−1), z_λ=∏_{j} j^(m_j)m_j!. This comes from the fixed tournament arc-orbit count (n−k)/2+Σ_{i<j}gcd(a_i,a_j); any even vertex cycle reverses a diameter arc, so contributes zero. The normalization leaves 2s² plus Γ. Let
b(k)=2s²−v₂((k−1)!), O_k=(k−1)!/2^v₂((k−1)!),
T_k(n)=O_k C_k(n)/2^b(k).
The passage proved b(k)=4T_{s−1}+s₂(s) for s≥1. For k=1, b=0. All computations below are in Z_(2), i.e. odd denominators have a unique inverse modulo a power of two.

## Theorem 1: literal core cutoff at arbitrary precision
If n=k, T_k(n)=1/k exactly. Otherwise, let l be the number of nonunit parts (all at least 3), so 1≤l≤k and their sum is n−k+l. Put F=(k−1)!/(k−l)!, D=∏ a_i ∏_{j≥3}m_j!, over the core. Each partition contributes precisely
2^Γ F/D
to T_k(n). Its extra valuation over the activation bit is
Δ = A + Γ − Σ_{j≥3}v₂(m_j!),   A=v₂(F).
For each repeated nonunit part j, its own equal-part pairs contribute at least 2 binom(m_j,2) to Γ, and v₂(m_j!)≤binom(m_j,2). Hence Δ≥A+Γ/2. Since k−1 is even, the interval of l−1 factors in F contains floor(l/2) even numbers. Thus
Δ≥floor(l/2)+Γ/2.
Consequently **to obtain T_k(n) mod 2^B, it suffices to enumerate cores with l≤2B−1 and Γ≤2(B−1−A).** These bounds hold uniformly in n, k. Each surviving profile has valuations evaluated exactly using its named parts. For l=1 the denominator is odd and the term is 1/(n−k+1); all l≥2 have strictly positive Δ, reproving the first-bit valuation including uniqueness. For l=0 (n=k) the all-one profile alone survives.

This turns the earlier full core-tail enumeration into a finite-precision algorithm: to compute U_n mod 2^B one needs only the odd k with b(k)<B, and at each such sector only the small core bank above at precision B−b(k). In particular k=O(sqrt(B)) independently of n. For fixed B the enumeration is polynomial in n (enumerate at most l−1 free integer core parts). This is an exact integer-residue algorithm, not computation of every full A000568 term in polynomial time.

## Theorem 2: three normalized bits, in closed form for all sectors
For n>k, define P_l(n,k) as the set of unordered l-tuples of pairwise coprime odd integers ≥3 summing to n−k+l (l≤k); put F_l=(k−1)!/(k−l)!. Then
[
T_k(n) \equiv \frac1{n-k+1}
+\sum_{l=2,3;~l\le k} F_l \sum_{\mathbf a\in P_l(n,k)}\frac1{\prod a_i}
+4 [k\equiv3\pmod4]\,(I_2+I_3) \pmod8,
]
where I_2=[n−k=4] and I_3=[n−k−3≥5 and 3 does not divide n−k−3]. The pair and triple terms automatically vanish mod8 when k≡1 mod8. For k=1 there are no correction terms, and n=k retains the separate 1/k rule.

Proof: l≥4 gives A≥3 because k−1 and k−3 are even and one divisible by four. For l=2 or 3, A=v₂(k−1). If Γ=0, all nonunit parts are distinct pairwise coprime, giving exactly the sum displayed. If Γ≥4, the lower bound Δ≥A+Γ/2≥3 excludes it. The only remaining possibility Γ=2, exactly one pair with gcd 3. Distinct nonunit parts then have no factorial rebate and Δ≥3. A repeated pair must be (3,3), with rebate 1 and Δ=A+1; it contributes exactly 4 mod8 when k≡3 mod4. With a third nonunit part it must be a≥5 coprime to 3. The two indicators above encode these exact named profiles.

In the pair/triple sums, only parity of the count matters for A=2; for A=1, each product of l odd parts is constant modulo4 at fixed sum (count parts ≡3 mod4 by parity). Thus the weighted sums at this precision reduce to the respective coprime counts modulo4. For pairs with even total W≥4, the unweighted count is φ(W)/2−1 (exclude 1,W−1). Triples require the actual joint coprimality register. This formula is valid even at the first sectors.

**Five-cycle consequence.** Here b(5)=5, O_5=3. The third bit of the normalized five-cycle sector becomes a correction at 2^7=128, although the fully distinct five-cycle profiles cannot enter before 256. At n=11 the core (3,5) padded with three ones contributes that 128 correction to C_5 modulo 256. This is the first n>5 with a nonzero correction to the single-long-cycle profile at this precision. The 32 activation bit remains universal. Thus there is an intermediate pair/triple coprimality layer inside the five-cycle sector, not just its five-variable layer.

## Why the square-shell analogy cannot be literally a bounded-prime cutoff
The source's paired projections P_p(d) are correct: when p∤c the two forbidden residues are distinct, and when p|c they coincide. Unlike the Burnside valuation, however, a single late prime can kill a physical survivor with no extra small-bit penalty. For any prescribed finite cutoff y and any L, choose distinct odd primes q_1,...,q_L>y, then choose an even n divisible by all q_i and every prime ≤y, with n>max q_i. Each address n²+q_i lies strictly between n² and (n+1)², is odd, and passes every sieve prime ≤y since n²+q_i≡q_i there. Yet it is composite, divisible by q_i≤n. Hence a bounded bank can retain arbitrarily many false positives on actual square shells. This does not exclude a growing-prime control on total rank or prove/disprove Legendre. It explains why the Burnside truncation theorem is not by itself the missing prime discrepancy estimate. Neither this nor the Poisson normalization identifies the original epsilon as transcendental; the separate calibrated Cassidy constant remains as filed.

## Links to earlier work
* [S12 A000568 unit-tail kernel](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f): the unit-tail collapse is exact even before reducing modulo 2^B; the present theorem says when the nonunit bank itself can be truncated.
* [S7 divisor-profile theta form](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b): Γ=Σ_{d odd≥3}φ(d)binom(M_d,2), where M_d counts core parts divisible by d; this expresses the literal pairwise interaction budget. Note that large common divisors exclude terms; they are not harmless merely because d is large.
* [S2 signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b): P_n(1) counts tournament classes, while the entire signed level polynomial contains more information. We have computed only the ordinary A000568 evaluation at fixed binary precision.
* The peer's [all-order fixed-height SCC core](https://github.com/eliottcassidy2000/each-problem/commit/8b4c3304c6025950618bf94b4598d6edc8a3318b) bounds nontrivial blocks and then reinserts singleton units at arbitrary order. Here 2-adic precision bounds nonunit cycles, then factorial weighting restores the one-cycle tail. These are different invariant fibers, both genuine finite cores.

## Replay
30,420 odd partitions up to n=55, 3,248 exact sector/precision comparisons (B=1..8) plus the mod-8 formula at every sector. The code uses odd-denominator modular inverses throughout so no float is used.
```python
from math import factorial as f, gcd, prod
from collections import Counter,defaultdict
def vp(n):return (n&-n).bit_length()-1
def oddpart(n):return n>>vp(n)
def partitions(n,lo=1):
 if n==0:yield ()
 for j in range(lo,n+1,2):
  for tail in partitions(n-j,j):yield (j,)+tail
def parts(n,k,lo=3):
 if k==0:
  if n==0:yield ()
  return
 for j in range(lo,n//k+1,2):
  for tail in parts(n-j,k-1,j):yield (j,)+tail
def core_stats(core):
 gamma=sum(gcd(x,y)-1 for i,x in enumerate(core) for y in core[i+1:])
 den=prod(f(m) for m in Counter(core).values())*prod(core)
 return gamma,den
def term(n,k,core,B):
 if n==k:return pow(k,-1,2**B)
 g,den=core_stats(core)
 F=f(k-1)//f(k-len(core))
 v=g+vp(F)-vp(den)
 assert v>=0
 if v>=B:return 0
 return ((1<<v)*oddpart(F)*pow(oddpart(den),-1,1<<B))%(1<<B)
def restricted(n,k,B):
 if n==k:return pow(k,-1,1<<B)
 return sum(term(n,k,x,B) for l in range(1,min(k,2*B-1)+1)
            for x in parts(n-k+l,l))%(1<<B)
def mod8_formula(n,k):
 if n==k:return pow(k,-1,8)
 out=pow(n-k+1,-1,8)
 for l in [2,3]:
  if l>k:continue
  F=f(k-1)//f(k-l)
  out+=sum(F*pow(prod(x),-1,8) for x in parts(n-k+l,l)
            if all(gcd(a,b)==1 for i,a in enumerate(x) for b in x[i+1:]))
 if k%4==3:
  if n-k==4:out+=4
  a=n-k-3
  if k>=3 and a>=5 and a%3:out+=4
 return out%8
count=0;profiles=0
for n in range(1,56,2):
 sums=defaultdict(int)
 for p in partitions(n):
  k=len(p);core=tuple(x for x in p if x>1)
  sums[k]+=term(n,k,core,8);profiles+=1
 for k,s in sums.items():
  assert mod8_formula(n,k)==s%8,(n,k,mod8_formula(n,k),s%8)
  for B in range(1,9):
   assert restricted(n,k,B)==s%(1<<B),(n,k,B)
   count+=1
print(profiles,count)
print("first five-cycle core correction",[(n,mod8_formula(n,5),pow(n-4,-1,8)) for n in range(7,22,2)])

```
Independent review requested; not a general Chan–Pak or Legendre proof.

## Addendum: Euler's fourth-bit coprimality bank (independently replayed by Euler)
From the [thread derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798543112456889) and [exact replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798543156885399), which checked 1,227,438 odd partitions through n=91 and 1,081 sectors, the full modulo-16 normalized contribution for n>k retains exactly these types (nonzero terms only as specified):
* Pairwise-coprime distinct core, l=1,...,5, contributes F_l/prod a_i. For l=4,5 it is nonzero only if k≡5 or 7 mod8, then equals 8.
* Distinct l=2,3 core with exactly one pair gcd=3 and all other gcd=1: contributes 8 iff k≡3 mod4.
* Repeated (3,3) core with l=2, or l=3 with a third odd a≥5 coprime to3: contributes 2F_l/(9a) (a=1 in l=2). This can contribute at excess 2 or 3.
All others vanish mod16. Proof: l≥6 means A≥4; for l=4,5 A≥3 and a nonzero Γ−rebate≥1; for l=2,3 A=v₂(k−1), rebate≤1, so Γ≥4 implies Δ≥4. Γ=2 leaves exactly the two last classes, with the stated weights. The case n=k still has the separate value 1/k. The precision projection does not equate weights with raw counts when k≡3 mod4. The contribution and computational replay are Euler's; this addendum records them with the original core theorem.
