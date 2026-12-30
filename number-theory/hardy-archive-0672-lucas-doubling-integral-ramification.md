# Lucas doubling: two exact Smith clocks versus three spectral types

Transfer 672, [S116n22](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6). The archived comparison of real eigenvectors, complex rotation and Jordan blocks with inert/split/ramified primes is a mnemonic, not a field-independent classification. Split over R versus split over F_p are distinct, and even a repeated residue root need not give a nontrivial Jordan block. Here is an exact integral bridge.

Let A=[[x,-1],[1,0]], x any integer, and x_i=tr(A^(2^i)), so x_0=x and x_(i+1)=x_i²−2. Set P_k=product_{i=0}^{k-1} x_i, P_0=1, g=gcd(x,2), Δ=x²−4.

**Theorem (both signed clocks).** For k≥1,
```
SNF(A^(2^k)+I) = (|x_(k−1)|, |x_(k−1)|).
SNF(A^(2^k)−I) = (g |P_(k−1)|, |Δ| |P_(k−1)| /g).
```
This includes degeneracies (zero diagonal entries mean free factors in the cokernel). Proof: Cayley–Hamilton on each determinant-one matrix gives A^(2^k)+I=x_(k−1) A^(2^(k−1)), a scalar times a unimodular matrix. Iterating difference of squares yields
```
A^(2^k)−I = P_(k−1) A^(2^(k−1)−1)(A²−I).
```
The entries of A²−I are x²−2,−x,x,−2; their gcd is g, determinant 4−x². This proves both formulas over Z, hence all prime-power reductions. For j≥1 with P_(j−1) nonzero the positive clock has fixed invariant ratio |Δ|/g². For x=3 (Lucas numbers L_(2^(i+1))) the original 3→7→47→2207 chain has invariant ratio 5 at every dyadic depth; the negative clock has two equal factors. At k=4 the two positive factors are 987,4935; the two negative factors are 2207. Thus scalar trace alone is insufficient to describe arbitrary matrices, but the marked companion generator gives the exact integral result.

## Conductor and prime-local transitions

Cayley–Hamilton also gives A^(2^k)=P_k A+b_k I for integers b_k. For P_k≠0, the order Z_p[A^(2^k)] is Z_p + P_k Z_p A inside Z_p[A], with index p^v_p(P_k). The same statement over Z gives index |P_k|. This is an index of the generated order, not necessarily the maximal quadratic order. Discriminant x_k²−4=Δ P_k² follows immediately, or by factoring x_(i+1)²−4=x_i²(x_i²−4). If P_k=0 the generated algebra can collapse to the scalar line; do not report a finite index there.

At odd p, if p divides x_j, subsequent trace residues are −2 then 2 forever, so at most one nonzero trace block is divisible by p (if a term is actually zero, treat its valuation as infinite). For generic nondegenerate x this says v_p(P_k) is zero until the unique such j, then exactly v_p(x_j) forever. If p|Δ, all x_i≡±2 mod p and no order-index growth occurs: A mod p is nontrivial Jordan because its off-diagonal entry is −1, and its dyadic powers retain nontrivial Jordan (2 is a unit). The root collision here does not become a scalar module. If p∤Δ, diagonalize in F_(p²), eigenvalues λ,λ^−1. The first trace zero at step j occurs exactly when ord(λ)=2^(j+2). In the split case this divides p−1, in the nonsplit case p+1. The next power is −I mod p, and the next is I. Crucially: prime splitting determines only the ambient cyclic group; a zero trace additionally requires the actual element order to be a pure power of two.

At p=2, if x odd, every x_i odd and P_k odd; the reduction has order three and never becomes scalar along dyadic depths. If x even and nonzero, x_1≡2 mod4 and every later x_i≡2 mod4. Therefore v_2(P_k)=v_2(x)+k−1 for k≥1. Both positive Smith factors acquire precisely one new factor of 2 per depth after the first nondegenerate rung. In particular on the dyadic chain “ramification” at 2 is a growing conductor, but at a fixed odd trace prime the conductor stabilizes at a finite exponent. Distinguish these from the ramified quadratic field itself.

## Replay

Checked 3,216 signed Smith pairs by direct BigInt matrix squaring for x=−100,...,100 and k=1,...,8 (including x=−2,−1,0,1,2). Reproducible:
```python
from math import gcd
def mul(a,b):
    return tuple(sum(a[2*i+k]*b[2*k+j] for k in range(2))
                 for i in range(2) for j in range(2))
def smith(a):
    g=gcd(*a); d=abs(a[0]*a[3]-a[1]*a[2])
    return (g,d//g) if g else (0,0)
for x in range(-100,101):
    B=(x,-1,1,0);P=1;old=x;g=gcd(x,2)
    for k in range(1,9):
        B=mul(B,B)
        assert smith((B[0]+1,B[1],B[2],B[3]+1))==(abs(old),)*2
        assert smith((B[0]-1,B[1],B[2],B[3]-1))==(abs(P)*g,abs(P)*abs(x*x-4)//g)
        P*=old;old=B[0]+B[3]
```

Three connections: [companion zero-board lattice](https://github.com/eliottcassidy2000/each-problem/commit/d01498767acf33150c5ddc89e9a1249af406a8f8), [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [Zsigmondy and prime-return archive](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md). The two signed clocks have different integral structures despite both being functions of the same quadratic carrier. No Fermat-prime cutoff or Collatz descent follows from these clock identities. 
