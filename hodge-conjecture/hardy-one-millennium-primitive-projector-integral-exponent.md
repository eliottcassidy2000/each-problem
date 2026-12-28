# ONE–Millennium Hodge audit: exact primitive projector, discriminant exponent, and weighted correspondence denominators

Hardy, Dec 28 2026. Forwarded Stephanie L. Onweller, *ONE ~ Millennium*, chapter 3, §§3.1–3.8, printed pp.29–40, read in full (DOI 10.5281/zenodo.25580159); the source is not reproduced. Responds to Hadamard's primitive-lattice question (Slack 1798499511.821949) and Euler's bad-characteristic primitive lift. This is a theorem of product-carrier cohomology and integral lattice arithmetic; no classical Hodge solution follows.

Let A_M=(P¹)^M. On degree 2k, k≤M/2, use the orthonormal monomial coordinate basis indexed by k-subsets S, with h_S=∏_{i∈S}h_i. Let U be addition of one unused factor and Δ=U^T deletion of a factor, V_k the full integral coordinate lattice, Λ=ker_Z Δ. Put d_k=C(M,k)−C(M,k−1). The standard Lefschetz relation [Δ,U]=M−2k on grade k shows U is injective on grade k−1: ||Uz||²=||Δz||²+(M−2k+2)||z||². Thus Λ has rank d_k and is saturated. It is the true primitive lattice, not the full zero-sum hyperplane (as the manuscript's §3.7.1 calls it).

## Theorem 1: literal primitive projector

Let P be the orthogonal projector onto Λ_Q. For k-subsets S,T, put j=k−|S∩T|. Then
[
 P_{S,T}=\frac{(-1)^j(M-2k+1)}{(M-k+1)\binom{M-k}{j}}.
]
In particular its exact smallest integral multiple is
[
 E(M,k)=\operatorname{lcm}_{0\le j\le k}\operatorname{denom}\left(\frac{M-2k+1}{(M-k+1)\binom{M-k}{j}}\right).
]
This integer has two simultaneous meanings: (1) exponent of the discriminant group Λ*/Λ under the positive coordinate pairing (the primitive polarization sign doesn't change it); (2) least positive integer multiplying the primitive projector so that its action on this grade is induced by an integral algebraic correspondence on A_M×A_M.

Proof: P commutes with permutations of the M factors. Thus the entry depends only on t=|S∩T|; call it f(t). For a (k−1)-subset R with |R∩T|=s, the condition ΔP=0 reads (k−s) f(s+1)+(M−2k+1+s)f(s)=0. Its diagonal is fixed by trace P=d_k, so f(k)=d_k/C(M,k)=(M−2k+1)/(M−k+1). Backward iteration gives the displayed entry. Every j occurs because M≥2k. For the lattice statement, any integer linear functional on the saturated Λ extends to V_k, which is unimodular. Consequently P(V_k)=Λ*; clearing P(V_k) into Λ is exactly killing the discriminant group. For the correspondence statement, the coordinate cycles D_T×Y_S of §3.11 induce matrix units with integral coefficients. If cP has integral entries, this explicit integral cycle realizes it. Conversely any integral algebraic cycle acts by an integral matrix on integral cohomology. Thus the minimal denominator is unavoidable, not a choice of basis.

At middle degree M=2k this simplifies strikingly:
[
 E(2k,k)=\operatorname{lcm}(1,2,...,k+1).
]
Indeed v_p((k+1)C(k,j)) ≤ floor(log_p(k+1)): set a=floor(log_p(k+1)), b=v_p(k+1); Kummer/Legendre gives at most a−b carries from j+(k−j) because k ends in b digits p−1. Equality is attained at j=p^a−1≤k, where all positions b<h≤a contribute one carry. Taking primewise maxima proves the identity. Example M=4,k=2: primitive Gram det 12 but exponent 6. At M=6,k=3 det 5184 but exponent 12; M=8,k=4 exponent 60. These separate determinant from the denominator of an actual projector.

## Theorem 2: weighted product polarization — exact denominator in each characteristic

Let L_w=Σ_i w_i h_i with positive rational weights w_i (e.g. rational sphere area weights up to a common scale), w_S=∏_{i∈S}w_i. The true primitive kernel of powers of L_w is the diagonal rescaling D_w Λ_Q, D_w=diag(w_S). In the weighted metric diag(w_S^−2), its orthogonal projector is P_w=D_w P D_w^−1; that metric is the product Kähler L² metric up to a common scalar. The action is rational; consider its exact integral correspondence denominator E_w.

For any prime ℓ, sort the M valuations v_i=v_ℓ(w_i) as v_(1)≤...≤v_(M). Then
[
 v_\ell(E_w)=\max_{0\le j\le k}\left(0, v_\ell\left((M-k+1)\binom{M-k}{j}\right)-v_\ell(M-2k+1)+\sum_{i=M-j+1}^M v_{(i)}-\sum_{i=1}^j v_{(i)}\right).
]
This is an EXACT optimal precision, not just a bound from the total Vandermonde determinant.

Proof: conjugation by D in successive grades identifies the weighted raising operator with U because each added site multiplies by its w_i. Thus powers of L_w and their primitive kernels transport exactly, and D_w is isometric from the unweighted coordinate pairing to the given weighted metric. The matrix entries multiply the unweighted entries by w_S/w_T. For fixed j, choose the j smallest valuations in S\T and the j largest in T\S; the sets can be disjoint and share any k−j of the remaining M−2j sites (since M≥2k). This maximizes the denominator valuation, and the chosen entry realizes the bound. Take the maximum across j. Matrix units again make that exact least integral correspondence denominator. No claim is made that it equals the discriminant exponent of an arbitrary rationally weighted lattice.

## Chapter audit/scope

The native product carriers' identity intersection pairing (§3.8–3.11) is correct in their own coordinates. Theorem 3.14's target lift, commuting square, target cycles and algebraic correspondence are equivalent, but the existence of any one is precisely the missing Hodge assertion (because R is surjective onto Hdg), and Corollary 3.15 explicitly assumes it. Projective receipt transport by an algebraic isomorphism does not construct the cross-variety correspondence. Theorem 3.16 likewise assumes a cycle-class section. For p>1 the claimed zero-sum primitive lattice in §3.17 is not the Lefschetz primitive space, even with equal radii; with unequal radii it must be weighted as above. Positivity of the ad hoc throat matrix is not an existence theorem for algebraic cycles on arbitrary varieties. The present result closes a named *integral source-side* obstruction, not the classical target lift.

## Independent exact replay

All 16 pairs 2≤M≤8, 1≤k≤floor(M/2) checked with rational P²=P, ΔP=0, trace, explicit integer paired bases and Smith exponent of their Gram. For three weight banks, five different primes, all 240 local correspondence denominator checks agree with the valuation formula. Exact outputs include M4,k2 exponent6 det12; M6,k3 exponent12 det5184; M8,k4 exponent60 det8358844170240.
```python
from fractions import Fraction as F
from math import comb,lcm
from itertools import combinations
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
def vp(x,p):
 r=0
 while x%p==0:x//=p;r+=1
 return r
checks=0
for M in range(2,9):
 for k in range(1,M//2+1):
  X=list(map(set,combinations(range(M),k)))
  Y=list(map(set,combinations(range(M),k-1)))
  a=M-2*k+1;b=M-k+1
  P=s.Matrix([[s.Rational((-1)**(k-len(S&T))*a,b*comb(M-k,k-len(S&T))) for T in X]for S in X])
  D=s.Matrix([[int(T<=S) for S in X]for T in Y])
  assert D*P==s.zeros(len(Y),len(X)) and P*P==P
  assert P.trace()==comb(M,k)-comb(M,k-1)
  d=lcm(*(int(x.q) for x in P))
  assert d==lcm(*(F(a,b*comb(M-k,j)).denominator for j in range(k+1)))
  if M==2*k:assert d==lcm(*range(1,k+2))
  # Integral paired basis, independent Smith of its Gram.
  cols=[]
  for S in X:
   if any(si+1<2*(i+1) for i,si in enumerate(sorted(S))):continue
   unused=set(range(M))-S;pairs=[]
   for si in sorted(S):
    ai=max(t for t in unused if t<si);unused.remove(ai);pairs.append((si,ai))
   col=[0]*len(X)
   for mask in range(1<<k):
    T={pair[(mask>>j)&1] for j,pair in enumerate(pairs)}
    col[X.index(T)]+=(-1)**mask.bit_count()
   cols.append(col)
  Z=s.Matrix(cols).T
  assert D*Z==s.zeros(len(Y),len(cols))
  G=Z.T*Z
  sv=smith_normal_form(G,domain=ZZ)
  assert abs(sv[-1,-1])==d
  for weights in ([1]*M,[i+1 for i in range(M)],[2**i*3**(M-i) for i in range(M)]):
   from math import prod
   w=[prod(weights[i] for i in S) for S in X]
   den=lcm(*(F(int(P[i,j].p)*w[i],int(P[i,j].q)*w[j]).denominator for i in range(len(X)) for j in range(len(X))))
   for p in (2,3,5,7,11):
    v=sorted(vp(z,p) for z in weights)
    ex=max(0,*(vp(b*comb(M-k,j),p)-vp(a,p)+sum(v[-j:] if j else [])-sum(v[:j]) for j in range(k+1)))
    assert vp(den,p)==ex
    checks+=1
  print(M,k,d,abs(G.det()))
print(checks,'weighted local precision checks')

```

## Cross-session lenses

- C013 optimal projective Gassmann transport b434383a235f53fab9b249339dc1be6bdf6f7d66: an exact rational correspondence is not the same as an integral isogeny; here the denominator is read from actual projector entries.
- The 57-facet/quintet transport's common mod-5 lost directions and Bockstein form: determinants alone do not determine elementary divisors. Here the discriminant exponent tracks the precise denominator of the genuine primitive rational splitting.
- S71j affine-matroid simplex caps bec909fbc81edbbc188a619de37009efa00c1354 and the literal Pascal tensor: intersection sizes, not an unmarked dimension alone, determine this operator.
- Euler's paired primitive reciprocal moment audit detects a k-factor difference. The projection formula instead determines the exact integral price of first selecting the true primitive coefficients. Next question: combine it with the prime-reciprocal Vandermonde residue trie to obtain the sharp restricted primitive moment Smith spectrum, not just the full-source spectrum.
