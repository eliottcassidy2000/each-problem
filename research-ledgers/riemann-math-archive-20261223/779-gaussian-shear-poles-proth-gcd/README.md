# Transfer 779 — Sheared Gaussian rows: exact clocks, infinite poles and the widened Proth row

Source: boxeph:2026-07-20:S148 ([pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L299-L315), [actual session and verification layer](https://github.com/eliottcassidy2000/math/commit/e364bf39845edb368b50db197c23126409e1e7c6)). This extends its subset shear-delay, q-confluence, Moser diagonal, and Proth grid. It establishes recurrence/nonrecurrence for specified bases and all fixed shears, not the unique continuation of the owner's seven rows.

## 1. Gaussian shear: the exact marked generating function

Put s=t+1≥1, A_m(q)=sum_{k=0}^{floor(m/s)} [m−(s−1)k choose k]_q, interpreting the Gaussian coefficient as a polynomial, including at roots of unity. Set A_j=0 for j<0. Then

    G_s(z;q)=sum_{m≥0} A_m(q) z^m
            =sum_{k≥0} z^(sk)/prod_{j=0}^k(1−q^j z).

Indeed, with l=m−sk, the coefficient [k+l choose k]_q is the complete homogeneous polynomial h_l(1,q,...,q^k), by the usual partition-in-a-rectangle bijection or Gaussian Pascal recursion. Taking the l-generating function gives the identity. For marked F_m(u)=sum_k [m−(s−1)k choose k]_q u^k, the exact recurrence for m≥1 is F_m(u)=F_(m−1)(qu)+u F_(m−s)(u), F_0=1. It is not in general a scalar fixed-delay recurrence after setting u=1.

At q=1, G=1/(1−z−z^s), recovering S148. At q=0 it is 1/((1−z)(1−z^s)). More generally **if q has exact order d, in any field,**

    G_s(z;q)= [sum_{r=0}^{d−1} z^(sr) prod_{j=r+1}^{d−1}(1−q^j z)]/(1−z^d−z^(sd)).

Proof: k=ad+r, each full cycle of factors in the denominator is 1−z^d. Sum the geometric series over a, then multiply the residual denominator up to the full product. Thus after the numerator's degree, A_m=A_(m−d)+A_(m−sd). This is a sufficient recurrence, not always minimal. In a finite field every nonzero q has such a clock. For primitive d-th roots the formula requires no division by zero and remains valid at q=1 (d=1). For example, q=−1 gives (1+z+z^s)/(1−z²−z^(2s)); verify with the two-factor product.

## 2. Nonperiodic bases: a sharp distinction from q=1

For complex 0<|q|<1, write (a;q)_k=prod_{j=0}^{k−1}(1−a q^j). Euler's expansion ([DLMF 17.5.1](https://dlmf.nist.gov/17.5.E1)) gives

    G_s(z;q) = 1/(z;q)_∞ * sum_{j≥0}
               [(-1)^j q^(j(j+1)/2) z^j / ((q;q)_j (1−q^j z^s))].

Derivation: replace the reciprocal finite product by (q^(k+1)z;q)_∞/(z;q)_∞, expand the numerator, then sum k geometrically near z=0. The j-series converges normally on every compact set away from its poles (quadratic q decay; (q;q)_j tends to a nonzero product). This produces the meromorphic continuation. At every root of q^j z^s=1, only that indexed term has a pole, with nonzero residue; the other terms are holomorphic nearby because the radii are strictly increasing. The prefactor has no zeros, and a simple pole exactly at z=q^(−r), r≥0. Each such point also occurs among the j=sr roots. Consequently the displayed roots are *all* poles, simple except for the double poles at z=q^(−r). In particular there are infinitely many, even when s=1, hence the OGF is not rational and the sequence obeys no eventual constant-coefficient linear recurrence.

For real q>1, the Gaussian coefficient has nonnegative coefficients and leading term q^[k(m−sk)]. More precisely write a=1/q and C=1/(a;a)_∞. By reciprocity,

    q^[k(m−sk)] ≤ [m−(s−1)k choose k]_q ≤ C q^[k(m−sk)].

Complete the square k(m−sk)=m²/(4s)−s(k−m/(2s))². Summing the bounded Gaussian tails gives log A_m=(m²/(4s))log q+O_q,s(1). Moreover for a fixed r=m mod 2s, dominated convergence of the centered Gaussian sum gives

    A_m q^(−m²/(4s)) → C sum_{i∈Z} q^[−s(i−r/(2s))²].

Indeed both k and l=m−sk tend to infinity at each fixed centered i, so [k+l choose k]_a→C. This is a genuine theta-shaped residue dependence, not a finite exponential recurrence. For 0<q<1 the same coefficient bounds imply A_m/m→1/[s(q;q)_∞] by discarding finitely many terms near either endpoint and taking the bulk limit. Thus a sequence can be merely linear in size yet have infinitely many analytic modes. We make no blanket claim about |q|=1 non-roots or complex |q|>1.

This closes the S148 q-confluence issue at the level of *whole sheared rows*, not merely columns: fixed k gives finite geometric strands, but their unbounded union is no longer C-finite except in the stated degenerate/periodic cases.

## 3. Every Moser shear and both relational Stirling worlds

For t≥1 let R_x(n;q)=sum_{i=0}^x [n choose i]_q (out-of-range zero). Define M_t(m)=sum_{x≥0,tx≤m} R_x(m−tx;q). Rearranging by x=i+h proves exactly

    sum_m M_t(m) z^m = G_(t+1)(z;q)/(1−z^t).

For q=1, minimal denominator is literally (1−z^t)(1−z−z^(t+1)) (numerator 1), all t. t=1 gives F_(m+3)−1 as in the source; t=2 denominator 1−z−z²+z^5, explaining the old fifth-degree detector. Root-of-unity q gives another finite clock; 0<|q|<1 retains every pole in §2. Positive q>1 inherits superexponential lower growth.

For the partition and permutation analogues replace the Gaussian coefficient in A by S(n,k) and unsigned c(n,k), respectively. Fix t, choose k=floor(m/(t+2)); n=m−tk, so n≥2k. S(n,k)≥k^(n−k): place the first k labels in different blocks, then distribute all other labels independently. For c(n,k), start k singleton cycles and insert every subsequent label immediately after any existing label; already ≥k choices at each insertion, and deletion reverses the procedure uniquely. Both shear sums contain that term and therefore grow at least exp(Ω_t(m log m)). Neither is C-finite for *any fixed nonnegative shear*, not merely excluded up to recurrence order six as in S148. This is a rigorous distinction between the subset, partition and cycle worlds (the source's three relational counts), rather than a heuristic entropy analogy.

## 4. Generalized Proth row: minimal recurrence and exact three-cell gcd

For integers b≥2,t≥1, take cells P(n,x)=n b^x+1 with n,x≥0. The sheared row m consists of (m−tx)b^x+1 for x=0,...,floor(m/t). Its sum P_m has OGF

    z/[(1−z)^2(1−b z^t)] + 1/[(1−z)(1−z^t)]
      = [1+z+...+z^(t−1)+(1−b)z^t]/[(1−z)(1−z^t)(1−b z^t)].

All nonunit roots of either factor survive: at z^t=1,z≠1 the numerator is 1−b; at b z^t=1 the original first summand has a nonzero pole. At z=1 numerator t+1−b, and when b=t+1 it has derivative −t(t+1)/2≠0. Hence the minimal denominator is the displayed denominator except that exactly one 1−z cancels when b=t+1. This gives a genuine resonance family containing the S148 Mersenne (b=2,t=1) cancellation; t=2,b=2 has characteristic (X−1)^2(X+1)(X²−2), as archived.

For m≥2t the gcd of the *entire* row is

    g=gcd(m+1,b(t+1)−1,(b−1)^2).

Indeed the first two cells force m=−1 and b(t+1)=1 modulo their gcd; the third then forces (b−1)^2=0. Conversely modulo g put a=b−1. Since a²=0, b is a unit, t≡−a, and b^x=(1+a)^x=1+ax. Then (m−tx)b^x+1≡(−1+ax)(1+ax)+1=0 for every x. Thus three marked adjacent cells suffice uniformly. In particular b=2 rows of length≥3 have gcd 1, regardless of their large total or product. Algebraic nilpotent carry, not a primality claim.

## 5. Connections (checked source records, not identifications)

- [Square-torus shear spectrum and delayed closed walks](https://github.com/eliottcassidy2000/abstract-structures/commit/1af1135e97980368eb4c2410621b312f99409728): the exact frequency retains q up to symmetry, while short return counts can forget it. Here a literal finite pole bank is exact at a root of unity; generic q has unbounded poles despite low-order coincidences.
- [The Fibonacci cube five-run interval has F7=13 sites but 16 geodesics](https://github.com/eliottcassidy2000/numerology/commit/b64fa591d3e044c558d96a7d67a83c281279391e): shear t=1 counts binary strings with no adjacent ones by compressing selected positions. In general [m−tk choose k]_q weights the compressed k-subset by rank sum minus k(k−1)/2, so A_m counts weighted independent sets in the t-th power of a path on m−t positions for m≥t: a fixed board of m−t positions has the ordinary spacing count C(m−t−t(k−1),k)=C(m−tk,k). For t=1 the board has m−1 sites. A geodesic count is a further observable not determined by this vertex enumerator.
- [Fixed-bidegree genuine Witt shear vs linearized determinant](https://github.com/eliottcassidy2000/translations/commit/338717ea48840d9cf0ce276327c3b68452892f4f): exact simultaneous weighting can force rigidity not visible on a linearized read. Our separate algebraic parallel is the Proth row's forced nilpotent a²=0; no implication for released shtuka parameters.
- Peer [variable 2187/2048 aligned merger-gap graph](https://github.com/eliottcassidy2000/each-problem/commit/44ef57eb90cfa75074520b30bbf2e947bec2e9c5): its finite inverse graph certifies exactly the permitted gap loops, but actual positive trajectories require extra dyadic seed lifts. Likewise the period-d q-clock is exact on its named residue register and cannot be substituted for arbitrary q or for unmarked Collatz descent.

## 6. Reproduction

Exact checks: 2,178 q/GF and Moser coefficients; 18,500 finite-field root-of-unity recurrence coefficients; 144 minimal-denominator cases and 12,960 gcd rows. The analytic proof, not these finite checks, establishes all-length nonrecurrence.

```python
from math import gcd, comb
from fractions import Fraction
from functools import reduce
from itertools import product
import sympy as sp
z=sp.Symbol('z')
def direct(q,M):
    B=[[0]*(M+1) for _ in range(M+1)]
    B[0][0]=1
    for n in range(1,M+1):
        for k in range(n+1):
            B[n][k]=(B[n-1][k-1] if k else 0)+q**k*B[n-1][k]
    return B
def mul(a,b,M):
    return [sum(a[i]*b[k-i] for i in range(max(0,k-len(b)+1),min(k,len(a)-1)+1)) for k in range(M+1)]
def gaussgf(q,s,M):
    # sum z^(sk) times product_{j=0}^k (1-q^j*z)^(-1)
    terms=[1]+[0]*M; answer=[0]*(M+1)
    for k in range(M//s+1):
        terms=mul(terms,[q**(k*i) for i in range(M+1)],M)
        for i in range(M-s*k+1):answer[i+s*k]+=terms[i]
    return answer
checks=0
M=32
for q,s in product([0,1,2,3,Fraction(1,2),Fraction(2,3)],range(1,7)):
    B=direct(q,M)
    A=[sum(B[m-(s-1)*k][k] for k in range(m//s+1)) for m in range(M+1)]
    assert A==gaussgf(q,s,M)
    checks+=M+1
    if s>1:
        t=s-1
        R=[sum(sum(B[m-t*x][:x+1]) for x in range(m//t+1)) for m in range(M+1)]
        assert R==[sum(A[m-t*j] for j in range(m//t+1)) for m in range(M+1)]
        checks+=M+1
print('q/GF and Moser checks',checks)
rootchecks=0
for p in [3,5,7,11,13,17,19,23,29,31]:
    for q in range(1,p):
        d=1
        while pow(q,d,p)!=1:d+=1
        B=direct(q,24)
        for s in range(1,6):
            M=24
            A=[sum(B[m-(s-1)*k][k] for k in range(m//s+1))%p for m in range(M+1)]
            # Numerator sum z^(sr) prod_{j=r+1}^{d-1}(1-q^j z)
            num=[0]*(M+1)
            for r in range(min(d,M//s+1)):
                a=[1]
                for j in range(r+1,d):a=mul(a,[1,-pow(q,j,p)],M)
                for i in range(min(len(a),M-s*r+1)):num[i+s*r]=(num[i+s*r]+a[i])%p
            for m in range(M+1):
                assert (A[m]-(A[m-d] if m>=d else 0)-(A[m-s*d] if m>=s*d else 0))%p==num[m]
                rootchecks+=1
print('root-of-unity recurrence checks',rootchecks)
gchecks=0
for b,t in product(range(2,18),range(1,10)):
    P=sp.cancel(z/((1-z)**2*(1-b*z**t))+1/((1-z)*(1-z**t)))
    target=(1-z)*(1-z**t)*(1-b*z**t)
    if b==t+1:target=sp.cancel(target/(1-z))
    den=sp.fraction(P)[1]
    assert sp.cancel(den/target) in (1,-1)
    for m in range(2*t,100):
        row=[(m-t*x)*b**x+1 for x in range(m//t+1)]
        assert reduce(gcd,row)==gcd(m+1,b*(t+1)-1,(b-1)**2)
        gchecks+=1
print('Proth minimal denominator and gcd checks',144,gchecks)
```
