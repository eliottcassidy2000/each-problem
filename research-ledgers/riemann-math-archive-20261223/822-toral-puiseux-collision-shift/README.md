# Transfer 822 / 5047 — the actual Puiseux collision shift from branch logarithmic derivatives

Source: [kind-pasteur S128c126, THM-1725](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2) predicts the collision-resolved fractional exponent set and explicitly leaves its derivation from local branches as the named next. [Transfer 821](https://github.com/eliottcassidy2000/each-problem/commit/cafd4d4bbfaf962c807baa628cf225ec9c4e3eb2) proved the exact matching structural factors by cofactor divisibility, but did not identify actual analytic branch exponents. Here we derive the shift in the genuine local solution space for generic coefficients, using explicit Lagrange inversion and one algebraic witness per coincident character. This is independent of the cofactor calculation.

## 1. The right branch functions

Let R(z)=sum_(i=0)^D r_i z^i, D=M+N, endpoint coefficients nonzero. The D branches of z^M=tR(z) are M small branches z_i near zero and N large branches near infinity. Define h_i=t z_i'/z_i. These are the functions relevant to the constant-term sequence a_n=CT (z^(−M)R)^n, not the roots alone.

Indeed F(t)=sum a_n t^n equals the sum of h_i over the M small branches: integrate z^(M−1)/(z^M−tR(z)) over a small fixed circle for small t and take the residues. Differentiating the root equation gives precisely residue h_i. The sum over all D branches is zero, since their product is a nonzero constant independent of t by Vieta.

Choose s=t^(1/M), a branch of R^(1/M), and the small root z(s) specified by z=sR(z)^(1/M). Lagrange inversion gives

    [s^k] log(z(s)/s) = (1/k)[z^k] R(z)^(k/M),  k>=1.

For clarity, apply the inversion formula to (1/M)log R(z), and use (R^(k/M))'=(k/M)R' R^(k/M−1). Thus exactly

    h_small(t) = 1/M +
         (1/M) sum_(k>=1) [z^k]R(z)^(k/M) * t^(k/M).

Other branches replace s by successive Mth roots of unity times s. For the large cluster write w=1/z, use tilde R(w)=w^D R(1/w), and t^(1/N). The same formula holds with M replaced by N, R by tilde R and overall minus sign. Fractional powers of endpoint coefficients are fixed consistently within each cluster; nonzero rescaling does not change exponents.

Fourier summation over the small cluster isolates each fractional character r=k/M, 0<k<M. Its resulting series, up to nonzero constant, starts at t^r times [z^k]R^r, followed at t^(r+1) by [z^(k+M)]R^(r+1). The large cluster has analogous coefficients [w^l]tilde R^r and [w^(l+N)]tilde R^(r+1) for r=l/N. A nontrivial single-cluster first coefficient is generically nonzero, as its dependence on the kth coefficient from the relevant endpoint is linear with nonzero multiplier.

The invariant character gives exactly one generically nonzero analytic function, with order zero: the two cluster sums are opposites by the Vieta identity and the small sum has constant term 1.

## 2. The collision shift is exactly one, generically

Let g=gcd(M,N). For each shared nontrivial character r=j/g, 1<=j<g, put k=Mr and l=Nr. The two cluster character modes have a two-coefficient matrix, up to invertible row scales/signs,

    [ [z^k]R^r            [z^(k+M)]R^(r+1)          ]
    [ [w^l]tilde R^r      [w^(l+N)]tilde R^(r+1)    ].

Its determinant is generically nonzero. This is the crucial missing point; merely knowing the common monodromy eigenvalue would not suffice.

Proof: after exchanging the endpoints if necessary, arrange k<=N (at least one of k<=N or l<=M holds, since k l=MN r²<MN). Specialize R_0=R_D=1, all other coefficients zero except possibly B at position D−l and C at position k+M if k+M<D. If those positions coincide, use their sum as the coefficient. Both positions exceed k (D−l=M+N−l>M>k), so the small leading read [z^k]R^r is zero. The large leading read is a nonzero polynomial with linear coefficient r in B. The second small coefficient is a nonzero polynomial with linear coefficient r+1 in C if k+M<D. If k+M=D, just set B=0; the fixed endpoint gives coefficient r+1. Thus the product of the two surviving matrix entries is a nonzero polynomial in the independent allowed variables, proving the determinant not identically zero. This witness is used only for nonvanishing of a coefficient polynomial, not for genericity of this sparse specialized cover.

For generic R both initial coefficients are nonzero and the determinant is nonzero. Subtract a unique scalar multiple to cancel the first coefficient. The remaining character mode has exact leading exponent r+1, since the next coefficient is nonzero. No logarithmic branch is inserted; the two local Puiseux series with the same monodromy character give a basis of orders r and r+1.

Hence a genuine local solution basis has distinct leading orders

    E = {0} union {k/M:1<=k<M} union {l/N:1<=l<N}
            union {1+j/g:1<=j<g}.

The cardinality is D−1. The upper fractions are the single collision shifts of the shared nontrivial character, and no cascade occurs in the generic cover.

At special R the determinant can vanish, so this statement is genuinely generic. In the reciprocal case M=N and R=tilde R the two modes are opposite, and the branch-function span can collapse; this is not excluded by the Newton polygon. Conversely every polynomial determinant here has an actual nonvanishing witness, so the generic locus is nonempty Zariski open after clearing nonzero endpoint factors. No appeal to counting roots of unity alone is made.

## 3. The actual generic indicial polynomial

Let D_t=t d/dt. The D−1 local functions just constructed are independent since they have distinct leading exponents; if a nonzero constant linear combination vanished, its smallest leading exponent would survive. Their Euler-Wronskian has leading term a nonzero coefficient times t^(sum E), because the leading matrix consists of powers lambda^j and has Vandermonde determinant.

The monic order-D−1 scalar operator annihilating these functions can be constructed by Euler-Wronskian ratios. Every coefficient is invariant under branch permutation because the whole span is invariant; it is algebraic in t and single-valued, hence rational in t. The same leading determinant analysis gives coefficients holomorphic at t=0 in Euler form (after factoring t^lambda out of each branch row, all remaining ratios have power series with finite limits). Those limits are solved by the Vandermonde matrix and give indicial polynomial

    prod_(lambda in E) (u−lambda).

Thus this is a regular singular point and its generic exponent set is literally the collision-resolved set, not only a guessed pattern. On the generic distinct-critical-value full-monodromy locus of [Transfer 818](https://github.com/eliottcassidy2000/each-problem/commit/de51f12a2b7d75269fc1dc2b35f5d13caa1969d2), the small sum F has monodromy orbit spanning the whole standard D−1 dimensional representation: its coefficient vector is the nonconstant indicator of a proper nonempty subset; differences of its permutations span the sum-zero subspace. Consequently this operator is also the minimal scalar rational differential equation for the constant-term generating function there. A generic order D ODE asserted in the historical source is not the minimal one.

The structural leading roots in ordinary recurrence index n proved in Transfer 821 are exactly −D+E. This session proves the *local analytic exponent* side of that coincidence. Neither local exponents nor the structural factor proof excludes a positive R-dependent apparent singularity in a fixed-width recurrence: [Transfer 820](https://github.com/eliottcassidy2000/each-problem/commit/701ef9235207b5d18f019a2e6d6c22292a74662d) gives explicit counterexamples to that proviso. Nor does this prove all-D equality of the primitive cofactor degree with the candidate formula.

## 4. Archive bridges and next test

* [Overlapping ramification bounds](https://github.com/eliottcassidy2000/abstract-structures/commit/f97b944009ab57d033e5caf2ed8c9fa66f32aad5) preserves which obligations a column pays. Here a coincident root character has two independent named obligations, and one cancels only after a second coefficient is read.
* [Three Fourier cancellations](https://github.com/eliottcassidy2000/translations/commit/c4bd3962d76f03b84a002cf1677a934ec3efe88f) also separates the first vanishing reads from the next live one. Here the two-coefficient determinant gives the actual generic no-cascade criterion, rather than simply counting phases.
* [Ternary wreath monodromy, 1296, 40/81 and 1093](https://github.com/eliottcassidy2000/numerology/commit/0a7bed5b10046877ba77415a24b87fef16384aec) insists on independent local transpositions at named blocks. A shared root-of-unity phase by itself cannot certify a second independent analytic mode; the explicit endpoint witness plays that role here.
* Peer's [integral signed cube versus positive square lift](https://github.com/eliottcassidy2000/each-problem/commit/6ca387d242c67911dc4ed4a05a8a290c9ec12d88) demonstrates that saturation of one carrier does not certify a constrained realization. Similarly a full-rank local Wronskian need not give a globally desingularized fixed-width recurrence.

Next: stratify the vanishing determinant loci and quantify the next exponent jump there; determine whether their branch-mode mergers cause extra common cofactor factors. One special reciprocal family already kills whole modes, so it is essential to separate merger from one further coefficient cancellation.

## Exact replay

580 exact rational checks of generic first coefficients and collision determinants on two nonexceptional specializations per charge pair up to M,N=8; 59 additional exact polynomial checks of the one-sided structural witnesses through M,N=9. The general proof does not rely on sampling.

```python
from fractions import Fraction as F
from random import Random
from math import gcd
def coeff(R,exp,k):
    assert R[0]==1
    # if f=R^exp, R f'=exp R' f
    f=[F(1)]
    for n in range(1,k+1):
        f.append(sum(F((exp+1)*j-n)*R[j]*f[n-j] for j in range(1,min(n,len(R)-1)+1))/n)
    return f[-1]
def get(M,N,R):
    g=gcd(M,N);checks=0
    for m,n,P in ((M,N,R),(N,M,R[::-1])):
        for j in range(1,m):
            r=F(j,m)
            assert coeff(P,r,j)!=0,(M,N,r)
            checks+=1
    for j in range(1,g):
        r=F(j,g);k=int(M*r);l=int(N*r)
        A=coeff(R,r,k);B=coeff(R[::-1],r,l)
        C=coeff(R,r+1,k+M);D=coeff(R[::-1],r+1,l+N)
        assert A*D-B*C!=0,(M,N,r,A,B,C,D)
        checks+=1
    return checks
rng=Random(822);checks=0
for M in range(1,9):
 for N in range(M,9):
    # random exact samples; avoid exceptional coefficient zeros transparently
    good=0
    while good<2:
        R=[1]+[rng.randint(1,29) for _ in range(M+N-1)]+[1]
        try:checks+=get(M,N,R)
        except AssertionError:continue
        good+=1
print(checks,'generic leading and common-character determinant checks')
# symbolic one-sided witness with low k omitted, generic high coefficients C,B
import sympy as s
z,A,B,C=s.symbols('z A B C')
for M in range(1,10):
 for N in range(1,10):
    g=gcd(M,N)
    for j in range(1,g):
        r=F(j,g);k=int(M*r);l=int(N*r)
        if k>N:continue # swap endpoints
        R=[0]*(M+N+1);R[0]=R[-1]=1
        pos=M+N-l
        R[pos]+=B
        if k+M<M+N:R[k+M]+=C
        def symcoeff(R,ex,k):
            f=[s.Integer(1)]
            for n in range(1,k+1):
                f.append(s.expand(sum((s.Rational(ex+1)*i-n)*R[i]*f[n-i] for i in range(1,min(n,len(R)-1)+1))/n))
            return f[-1]
        assert symcoeff(R,r,k)==0
        assert symcoeff(R[::-1],r,l)!=0
        assert symcoeff(R,r+1,k+M)!=0
        checks+=1
print(checks,'total exact checks including structural witnesses')

```
