# S278: the decimated derivative aliases seven bands; exact linear DC and off-DC counterexample

[Klein S278, THM-728](https://github.com/eliottcassidy2000/math/commit/beac29c40a9d6f9930e25806ffeaa30fbf40c573) proposes that the proxy swing sequence χ(j)=cond_s(leave_j)−cond_s(enter_j), with cond_s meaning the other offsets cover exactly the six sectors except s, has bounded unnormalized DFT, including DC. The reported large-e tests keep all other offsets fixed. The fixed-other setting admits a variation bound, but the uniform claim is false even for the **proxy itself** and even on a primitive seven-site core. The actual owner-weighted Weyl sum was already refuted in [S277 transfer](https://github.com/eliottcassidy2000/each-problem/commit/0a59039d4ad12d52d1c89c812d7433f3dde1cbff).

## Exact linear proxy values

Let d be any positive multiple of 7. Take C={0,d,2d,3d,4d,5d,d+1}, owner e=4d, s=1. Then
    Σ_(j<4d) χ(j)=−2d/7,
    Σ_(j<4d) χ(j)(−1)^j=+2d/7.
These are literal DC and the off-DC half-clock of the archive proxy, with no approximation.

Proof: write j=4i+r, r=0,1,2,3, i=0,...,d−1. On the enter/leave position x=(j+σ/7)/(4d) the fast coordinate y={dx}=(r+σ/7)/4 is fixed; the slow runner d+1 reads z=x+y, a shifted d-grid as i varies. The other fast mask is the mask of b y, b=0,1,2,3,5. Here are the exact masks:

|r|σ=1 enter|σ=2 leave|
|---|---|---|
|0|{0,1}|{0,1,2}|
|1|{0,2,3,4,6}|{0,2,4,6}|
|2|{0,3,4}|{0,1,4,5,6}|
|3|{0,2,4,5,6}|{0,3,4,5}|

cond_1 can hold ONLY when the other fast mask has five occupied sectors and does not contain 1, with z filling its unique missing non-1 sector. This occurs only on the two enter lanes r=1,3. Each has exactly d/7 hits, since the half-open sector has length 1/7 and d is a multiple of 7. Thus χ is −1 at exactly 2d/7 odd j and zero elsewhere. Both equalities follow. The family is primitive; the count scales without bound. For d=28 the proxy DFT already exceeds the claimed bound 4; for d=420 it is 120. For the largest offset 5d, s=6, the same lane-count argument gives DC=+2d/7 (wrap using j+1 rather than j does not change DC).

More general exact law in this family: for e=ad and σ∈{s,s+1}, each residue r mod a either supplies zero hits or exactly d/7, according as the other fast mask fails or passes the five-sector test above. Thus DC is d/7 times the difference of the two counts of eligible residue lanes. Off-DC at κ multiple of d is the finite a-point Fourier sum of the signed lane counts. This is not a uniform derivative gain; it is a short **affine alias** with a linear multiplicity.

## The exact finite DFT of the decimated difference

Use M=7e and any cyclic word G_l, l mod M, sampled using e.g. the archive's half-open sector convention. Let its unnormalized DFT be F(n)=Σ_l G_l exp(−2πinl/M). For σ fixed set χ_j=G_(7j+σ+1)−G_(7j+σ), with indices cyclic modulo M. This is the actual full-grid adjacent difference before decimation (correct the source's s=6 wrap by advancing j).

With e(x)=exp(2πix), the unnormalized e-point transform satisfies the finite identity
    X(κ) = (1/7) Σ_(h=0..6) F(κ+h e) e((κ+h e)σ/M)
                          ·[e((κ+h e)/M)−1].
Proof: substitute the finite inverse DFT, sum over j, retain exactly the seven alias frequencies congruent κ mod e. No Beurling–Selberg series or convergence issue occurs.

At κ=0 only the original constant F(0) is killed; the six aliases at e,2e,...,6e survive with fixed nonzero multipliers. Consequently a zero low-frequency derivative says nothing about DC after decimation. The exact example above has coherent alias contributions. Also Parseval says e^-1 Σκ |X(κ)|²=Σj |χ_j|²; the example has 2d/7 nonzero swings, already forcing an unbounded maximum by energy even before the explicit linear mode. This is the actual low-frequency information loss.

For a *fixed* other-offset set, the variation bound IS rigorous: χ has nonzero entries only on disjoint intervals [(j+σ/7)/e,(j+(σ+1)/7)/e] that contain a jump of cond_s. The sum of absolute differences is at most total variation, bounded by the number of other comb crossings, ≤7Σ(other positive speeds). Thus the test with fixed small others was seeing the correct O(Σothers) bound, not a constant depending only on number of sites. With a moving fast core this quantity grows linearly. The empirical S278 proxy and actual U are moreover different: even when the entering/leaving values of cond_s happen to be identical, the actual endpoint phases at the two boundaries differ by e(−N/(7e)); hole swaps and masks with five occupied sectors also contribute. The exact actual ledger must keep these marks, as in S277.

## Archive dictionary

- [Gilbreath decimated cap-two rail](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/gilbreath-decimated-cap-two-veto.md), [archived corner certificate](https://github.com/eliottcassidy2000/math/commit/f14f91d90c14cfc273e3974506): a local derivative-like projection needs the other named rail; two equal parity observations can hide different outputs. Here the six decimated aliases constitute a literal hidden bank, not a proof about primes.
- [Sevenfold Lucas protection versus seven Rule-30 rows](https://github.com/eliottcassidy2000/numerology/blob/main/7/sevenfold-lucas-protection-and-seven-rule30-rows-015cf9e.md), [omission budget](https://github.com/eliottcassidy2000/math/blob/015cf9ec14f2d0d769fd79665a7d572d261c0563/research/gilbreath-lucas-single-deficient-digit-exact-omission-budget.md): seven indexed reports cannot be replaced by one pooled report; here 7 physical derivative bands collapse with a precise phase-dependent sum.
- [Physical Dirichlet blocks translation](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s252b-fourier-fence-to-physical-dirichlet-blocks.md): a complete block can be evaluated without a Fourier cutoff. The finite DFT calculation above explicitly counts what remains when a block is subdivided.
- [Peer S6190 triangular profinite automorphism](https://github.com/eliottcassidy2000/each-problem/commit/bed096b3e8c72ed5253b803923c43ebffe3746d1) proves independence only in a chart conditioned on lower coordinates. Our d-point slow chart has exact counts conditional on r; replacing the r-distribution by an unconditioned phase guess is exactly where the two linear modes get lost. [Hadamard S6048](https://github.com/eliottcassidy2000/each-problem/commit/1be5887b6ef95075d0926ef1c2280fa32704a35c) likewise distinguishes a protected observed quotient from hidden context.

The valid fixed-other variation and the exact CRT moment formula from [S276](https://github.com/eliottcassidy2000/each-problem/commit/6cc8ba99af7c4c1338d5e606d52223b730c5b8d7) remain useful. The proposed uniformly bounded one-dimensional derivative is false, not an unfinished routine mollification. No LRC14 clearance claim.

## Replay

The DC and half-clock checks are exact integers with rational sectors, at d=7,14,28,84,420. The finite seven-alias identity is additionally checked numerically on small generic binary words, but its proof above is exact.


```python
from fractions import Fraction as F
from collections import Counter
from math import gcd
import cmath
def chi(d,a,s):
 C=[0,d,2*d,3*d,4*d,5*d,d+1];e=a*d
 def cond(x):
  M={int(7*(b*x%1)) for b in C if b!=e}
  return len(M)==6 and s not in M
 return [int(cond(F(7*j+s+1,7*e)))-int(cond(F(7*j+s,7*e))) for j in range(e)]
for d in (7,14,28,84,420):
 c=chi(d,4,1);assert all(c[j]==0 for j in range(4*d) if j%4 in (0,2))
 assert sum(c)==-2*d//7 and sum(v*(-1)**j for j,v in enumerate(c))==2*d//7
 for a,s in [(5,6),(4,3),(3,4),(2,4),(1,1)]:
  z=chi(d,a,s)
  print(d,a,s,sum(z),sum(v!=0 for v in z))
 print('owner4s1',d,sum(c),sum(v*(-1)**j for j,v in enumerate(c)),Counter(c))
# exact decimated DFT identity for arbitrary test word (numerical evaluation only)
for e in range(1,12):
 M=7*e;g=[(j*j+3*j)%7<3 for j in range(M)]
 G=[sum(v*cmath.exp(-2j*cmath.pi*n*j/M) for j,v in enumerate(g)) for n in range(M)]
 for s in range(7):
  c=[int(g[(7*j+s+1)%M])-int(g[7*j+s]) for j in range(e)]
  for k in range(e):
   lhs=sum(v*cmath.exp(-2j*cmath.pi*k*j/e) for j,v in enumerate(c))
   rhs=sum(G[n]*cmath.exp(2j*cmath.pi*n*s/M)*(cmath.exp(2j*cmath.pi*n/M)-1) for n in range(k,M,e))/7
   assert abs(lhs-rhs)<1e-8
print('DFT identity verified')

```
