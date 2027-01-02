# Transfer 1112 — full three-mode phase budget spectrum, S48

Actual pinned [S48 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/SYNTHESIS.md) and [affine phase-code theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/linear-phase-codes/AFFINE_PHASE_CODES.md) personally read. Its selected graph has a normalized gap bounded away from zero, but excludes many same-mode edges of the full budget graph. Here the FULL graph has an exact spectral formula at every budget, and at the first mode-connecting budget its normalized gap tends to ZERO exponentially.

## Full budget spectrum

Use the source's actual native fixed-key affine phase carrier b_i-a_i=m in F3, i=1,...,L, with all three m phases and fixed distinct normalized resources. Parameter group is F3^(L+1), elements (a,m). The slot cost of a difference with m=0 is twice the support of a; for m=δ!=0 it is L+1 plus the number of coordinates a_i=δ, because a_i=0 or -δ changes exactly one slot in that pair, and a_i=δ changes both. Hence let B≥0 be the budget, t=min(L,floor(B/2)), r=min(L,B-L-1); sums up to negative r are zero.

Define
D=Σ_(j=1)^t binom(L,j)2^j,
R=Σ_(j=0)^r binom(L,j)2^(L-j),
K_s=Σ_(j=1)^t [z^j](1+2z)^(L-s)(1-z)^s,
C_s=Σ_(j=0)^r [z^j](2+z)^(L-s)(z-1)^s.

For a character χ(a,m)=ω^(h·a+u m), let s=wt(h), v=u+Σ h_i mod3. The full graph degree is D+2R, and its Laplacian eigenvalue is exactly

    λ(s,v)=D+2R−K_s−(2 if v=0 else −1) C_s.

For each s, multiplicity binom(L,s)2^s for the v=0 branch and twice that in the v≠0 branch (sum coincident eigenvalues if necessary).

Proof: with δ=0 the support-j character sum is Krawtchouk coefficient of the first polynomial. With δ=1, each zero h_i gives 2+z (two single-cost choices and the one extra cost). Each nonzero h_i gives 1+ω^(-h_i)+zω^(h_i)=ω^(h_i)(z−1). Multiplication over coordinates produces ω^(Σh) C_s. The δ=2 sector is its conjugate, together with ω^u yielding the displayed real coefficient. This character sum is exactly the adjacency eigenvalue of the full Cayley graph; subtract from degree. It does not treat source/target class spectra as these phase-configuration spectra.

## First connecting budget B=L+1

Then r=0, R=2^L, C_s=(-1)^s 2^(L-s), and t=floor((L+1)/2). Write A=Σ_(j=0)^(t-1) binom(L-1,j)2^j. The exact full gap is

    min(3·2^L, 3(A+2^(L−1))).

Indeed the s=0 nontrivial helper characters have eigenvalue 3·2^L. For s≥1, the maximal same-mode character sum is achieved at s=1: K_s+1=[z^t](1+2z)^(L-s)(1-z)^(s-1), which is at most binom(L-1,t)2^t by termwise absolute coefficient bounds; equality at s=1. The same-mode spectral gap there is 3A (count moves changing the marked coordinate). The maximum bridge adjacency contribution over nonconstant h is 2^(L−1), attained at s=1 and v≠0. Hence the stated min, achieved by actual characters.

This gives gap 6,9,24,45,96,192,384,768 for L=1,...,8. In fact for L≥5 it is always 3·2^L, also for L=1,3; L=2,4 the exceptions. A(L+2)≥5A(L) by including the old choices and choosing either one of the two added coordinates (two nonzero values), while the threshold 2^(L−1) grows by only four. The base cases L=3 and6 prove all L≥5. In those large L the slow modes really are the two nontrivial helper-only characters, not a scalar prediction based on the selected graph.

The full graph degree D+2^(L+1) is Θ((2√2)^L/√L), because the final term binom(L,t)2^t dominates the earlier terms, whose successive backward ratios are at most 1/2. Stirling gives the estimate; the bridge degree is exponentially smaller. Therefore its normalized gap is Θ(√L·2^(-L/2)), tending to ZERO. The source's selected minimal-bridge/single-pair graph has a normalized gap bounded away from zero; adding all the valid same-mode edges increases total degree much faster than actual inter-mode transport. There is no contradiction and no all-order fixed-locality mixing assertion.

## Replay and archive references

1,704 exact character-budget comparisons, all L=1,...,8, B=0,...,2L+1, by literal enumeration of every phase difference and counting generator character !=1, never floating eigensolvers. This checks the actual full graph, with L=2 matching the source's spectrum 0^1,9^8,12^6,15^12. The full-budget maximal r gives the expected complete graph.

Recent [Weil two-shore Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/c10ddd700fe8aaa1fad99476ed62d19245c6b83a) likewise retains the actual constrained support rather than an iid alphabet. Three archived lenses read: [finite spectral-to-Ω profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [separate zero mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [apex spectrum correction](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c). Each underlines that an observer can lose a marked mode even if a related scalar spectrum is flat. No claim of harmonic transport to a different carrier, global observer realization, or independent full native atlas authentication.

```python
from itertools import product
from math import comb
def poly(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def pw(a,n):
 z=[1]
 for i in range(n):z=poly(z,a)
 return z
tests=0
for L in range(1,9):
 v=list(product(range(3),repeat=L+1));v=[(x, sum((z!=0)+((z+x[-1])%3!=0) for z in x[:-1])+(x[-1]!=0)) for x in v if any(x)]
 for s in range(L+1):
  h=[1]*s+[0]*(L-s)
  K=poly(pw([1,2],L-s),pw([1,-1],s))
  Bp=poly(pw([2,1],L-s),pw([-1,1],s))
  for u in range(3):
   hist=[0]*(2*L+2)
   for x,w in v:
    y=(sum(z*t for z,t in zip(x[:-1],h))+u*x[-1])%3
    hist[w]+=y!=0
   for B in range(2*L+2):
    t=min(L,B//2);r=min(L,B-L-1)
    D=sum(comb(L,j)*2**j for j in range(1,t+1))
    R=sum(comb(L,j)*2**(L-j) for j in range(r+1)) if r>=0 else 0
    S=sum(K[1:t+1]);C=sum(Bp[:r+1]) if r>=0 else 0
    expect=D+2*R-S-(2 if (u+s)%3==0 else -1)*C
    assert 2*expect==3*sum(hist[:B+1]), (L,s,u,B,expect,hist)
    tests+=1
 t=(L+1)//2;A=sum(comb(L-1,j)*2**j for j in range(t))
 gap=min(3*2**L,3*(A+2**(L-1)))
 assert gap==(9 if L==2 else 45 if L==4 else 3*2**L)
 print(L,len(v)+1,gap,sum(comb(L,j)*2**j for j in range(1,t+1))+2**(L+1))
print('exact character budget comparisons',tests)

```
