# Corpus 68: the Fermat-to-Gaussian/Eisenstein rail has a marked prime-power return law

Read receipt: convo.md lines 37497–38128, SHA256 bafdaaac9641ead3e2b4fd99959b1def244431c7c7e45b66c8c800cfa749a356. This passage connects tree addresses, switching fibers, odd parity-balanced Burnside counts, Moore matching holonomies, alternating Gaussian/Eisenstein norms along a Fermat Collatz orbit, and the conditional Collatz+L2+L3 implication to Chan–Pak. We extend its explicit norm rail rather than assume either lifting conjecture. The previous corpus 69 transfer separately handled equivariance of the tree address.

## 1. Physical rail and its residue period
Put m=2^{k-1} and U_j=3^j4^{m-j}+1, 0<=j<m. For j<m-1 the actual accelerated odd Collatz map sends U_j to U_{j+1} with exactly two halvings. For k>=2 the final step has three halvings and reaches (3^m+1)/2 (since m is even). Even j yields a Gaussian norm, odd j an Eisenstein norm, as in the conversation. U_j is coprime to 6; for even j every prime factor is 1 mod4; for odd j every prime factor is 1 mod3. A prime appearing on both parities is therefore 1 mod12. These are necessary, not sufficient, prime conditions.

## 2. Exact return to all later Fermat rails
Fix i>=1 and an odd prime q dividing F_i=2^{2^i}+1. Put e0=v_q(F_i), A=3/4 in the q-adic units, d=ord_q(A), h=v_q(3^d-4^d)>=1. For any later rung k>i, m=2^{k-1}, LTE gives
\[
 v_q(4^m-1)=e_0.
\]
Indeed 4^{2^{i-1}}=-1 mod q with v_q(4^{2^{i-1}}+1)=e0, and later m is that exponent times a positive power of two. Divisibility of U_j modulo q^e is the literal equation A^j=-4^{-m} mod q^e. (The same equation extends j outside the physical interval only as a congruence, not an actual Collatz path.)

* If d is odd, no return on later rungs even mod q.
* If d is even, return mod q occurs at precisely j=d/2 mod d. At the original rung k=i the residue class is instead j=0 mod d. This is a half-period shift, not just preservation of prime factors.
* The order modulo q^e is d q^{max(0,e-h)} by LTE. In particular A^{d/2}=-1 mod q^h since the other root of unity is +1 and the two roots are distinct modulo q.
* If h>e0, all returned phases have valuation **exactly e0**: for e<=e0 the half-period class works, and for e=e0+1 all permitted A^j are still -1, whereas the required value differs by a nonzero multiple of q^e0.
* If h<=e0, every precision e is solvable in exactly one class modulo d q^{max(0,e-h)}. At e<=h this is d/2 mod d. For e>h the powers of A^d generate the full subgroup 1+q^h Z/q^e, so the unique lift is obtained by the usual one-digit congruence. For each fixed e, as k increases the fraction of the **physical** j interval with valuation >=e tends to 1/(d q^{max(0,e-h)}); the finite count differs from m divided by that period by at most 1. In the capped case the density is 1/d for 1<=e<=e0 and zero thereafter. These statements refer to individual fixed levels, not an unjustified interchange of infinite valuation sums and k-limit.

### An actual prime-power anomaly
The four known Fermat primes beyond 3, and the two F5 factors, give this exact table:

|q|d|h|e0|
|---:|---:|---:|---:|
|5|4|2|1|
|17|16|1|1|
|257|256|1|1|
|65537|65536|1|1|
|641|640|1|1|
|6700417|279184|1|1|

The values follow from modular orders and modular exponentiation, reproduced below. In particular **5 divides precisely j=2 mod4 on every later rail and never has a second factor of 5**. The obstruction is the relative-base Wieferich condition 3^4-4^4=-175, divisible by 25 but not 125, while e0=1. The other five primes do have higher-precision lifts. For the four Fermat primes, d=q-1 follows directly: q=5 mod12 implies 3 and A are quadratic nonresidues, and q-1 is a power of two. More generally every F_i (i>=1) is 2 mod3 and has prime factors all 1 mod4, so it contains at least one q=5 mod12 with odd multiplicity. Such a q has d with full 2-primary part of q-1 and therefore a genuine return at a fixed later index class of density 1/d. As i grows, v2(q-1) is unbounded because ord_q(2)=2^{i+1}. This makes infinitely many distinct dyadic phase scales across the whole family irrespective of whether F_i is prime.

### A uniform exact finite-bank composite floor
On every rung k>5 the four known Fermat primes above 3 eliminate disjoint classes j=2,8,128,32768 modulo 4,16,256,65536 respectively (each has a different index valuation). The 641 class is j=320 mod640, v2(j)=6, disjoint from the four. The 6700417 class j=139592 mod279184 has v2(j)=3, contained in the 17 class j=8 mod16. Hence this six-prime bank eliminates **exactly** a fraction
\[
 1/4+1/16+1/256+1/65536+1/640=104197/327680
\]
in a full common period. For the physical m-site interval the count differs from that fraction times m by at most five. Every U_j there exceeds these six q, so every eliminated site is composite. This is an exact bank density, not an upper bound on the total prime count with unknown primes ignored, and makes no conclusion about primality of the starting F_k.

## 3. Difference-product reservoir for the whole physical rail
The peer [unit-depth cyclotomic reservoir](https://github.com/eliottcassidy2000/each-problem/commit/65664408240d2c61f6134129ba6fdcd3f3a5682f) concerns a base-A integer power plus one. Here the source is a descending mixed exponential, with ratio 3/4 rather than an integer. For any consecutive N sites on this rail let L=lcm(U_b,...,U_{b+N-1}). All prime-power divisibilities of each site q^e with q outside 2,3 occur in at most one residue class of period d_e=ord_{q^e}(3/4). If q^e occurs anywhere then, after dropping one maximal q-valuation, at most floor((N-1)/d_e) occurrences remain. This is precisely the number of differences delta=1,...,N-1 with q^e dividing 4^delta-3^delta. Summing over e gives
\[
 \frac{\prod_{j=b}^{b+N-1}U_j}{L}\ \mid\ \prod_{\delta=1}^{N-1}(4^\delta-3^\delta).
\]
On the full m-site rail, the numerator product strictly exceeds 3^{m(m-1)/2}4^{m(m+1)/2} and the difference product is at most 4^{m(m-1)/2}. Consequently
\[
 L>4^m 3^{m(m-1)/2}.
\]
This is an exact, quadratic logarithmic height burden for a common multiple of all physical intermediate states. It does not assert that Collatz, Chan–Pak, or arithmetic tensor geometry requires such a common multiple. The p-adic gluing mechanism only governs the marked divisibility chart.

## 4. Archive connections and remaining proof targets
Three independently read archive roots: [Schläfli (3,q) ladder](https://github.com/eliottcassidy2000/math/commit/1d98b0e2fae094ce52082900ef2c5fd42b6f9d98) supplies the user's Fermat/Platonic analogy (constructibility itself is not equivalent to curvature); [Eisenstein phase versus amplitude](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026) separates finite residues from their physical weight; [Wieferich orbit explosion and circulant rigidity](https://github.com/eliottcassidy2000/math/commit/83bac831b138c007bca47154d80fb9e314093145) anticipates the difference between the first-level period and its higher-power growth. Here the base 3/4 rather than 2 is crucial: 5 is relatively Wieferich, and rather than giving extra physical lifts the mismatch to the original Fermat valuation extinguishes them. Contrast the peer constant-tariff inverse address height law, which has a different growth mechanism. The product/lcm proof is the direct mixed-base counterpart of the unit-depth reservoir, and the parity split is a literal norm restriction. None is a proof of exactly five Fermat primes or ordinary Collatz.

## Replay
46,348 exact checks including modular phase lifts, all small contiguous windows, and the full bank period. 
```python
from sympy import n_order
from math import gcd,lcm
from fractions import Fraction
known=[(5,1),(17,2),(257,3),(65537,4),(641,5),(6700417,5)]
def val(x,p):
 assert x
 c=0
 while x%p==0:c+=1;x//=p
 return c
def orderheight(q):
 d=int(n_order(3*pow(4,-1,q)%q,q)); h=1
 while (pow(3,d,q**(h+1))-pow(4,d,q**(h+1)))%(q**(h+1))==0:h+=1
 return d,h
def root(q,m,e,d,h,e0):
 if h>e0 and e>e0:return None
 if e<=h:return d//2,d
 # digit lift, possible once h<=e0
 j=d//2; period=d
 for b in range(h+1,e+1):
  mod=q**b
  A=3*pow(4,-1,mod)%mod
  target=-pow(4,-m,mod)%mod
  correction=(target*pow(A,-j,mod)%mod-1)//q**(b-1)
  step=(pow(A,period,mod)-1)//q**(b-1)
  j+=period*(correction*pow(step,-1,q)%q)
  period*=q
 return j,period
tests=0
for q,i in known:
 d,h=orderheight(q); e0=val(2**(2**i)+1,q)
 print(q,d,h,e0)
 for k in range(i+1,i+7):
  m=2**(k-1)
  for e in range(1,5):
   r=root(q,m,e,d,h,e0)
   mod=q**e; A=3*pow(4,-1,mod)%mod; initial=pow(4,m,mod)
   js=list(range(min(m,1024)))
   if r:
    r0,D=r;js += [r0,r0+D,max(0,r0-1),r0+1]
   for j in js:
    actual=(1+initial*pow(A,j,mod))%mod==0
    pred=r is not None and j%r[1]==r[0]
    assert actual==pred,(q,k,e,j,r)
    tests+=1
for m in range(1,51):
 U=[3**j*4**(m-j)+1 for j in range(m)]
 for a in range(m):
  product=1; L=1; dif=1
  for b in range(a,m):
   product*=U[b];L=lcm(L,U[b])
   if b>a:dif*=4**(b-a)-3**(b-a)
   assert dif%(product//L)==0
   tests+=1
 assert lcm(*U)>4**m*3**(m*(m-1)//2)
 tests+=1
D=lcm(4,16,256,65536,640)
assert sum(1 for j in range(D) if any(j%d==d//2 for d in [4,16,256,65536,640]))==D*Fraction(104197,327680)
for q,i in known:
 assert q%12 in (1,5,7,11)
 tests+=1
print('tests',tests,'marked fraction',Fraction(104197,327680))

```
