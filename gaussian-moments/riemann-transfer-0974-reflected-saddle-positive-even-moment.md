# Transfer 974 — S222: reflected saddle pairs, exact finite trace bounds, and an effective signed-face Gaussian certificate

Archive stable ID boxeph:2026-07-21:S222, [original S222 commit](https://github.com/eliottcassidy2000/math/commit/3ecd34d411a75ff772399a102bdbd3bfe3736fbb), [pinned historical log, line 52](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-THROUGH-2026-07-21.md#L52). Read the complete original diff, including the script and sampled output. The source proposes a saddle-point bypass of DvdK but explicitly labels the general complex route unfinished. The [Wilson face-isolation proof and prime-power extension](https://github.com/eliottcassidy2000/each-problem/commit/e810a3fef9e940658a7517e2436865a6ff86f82b) already supply independently useful routes; do not claim that this is a novel proof of general GMC(2).

## 1. Aperiodicity is not sufficient for the proposed saddle nonvanishing

For a real Laurent polynomial
    f(z)=Σ_{j>0} a_j (z^j−z^(−j)),
with any finite nonzero coefficient vector, f(z⁻¹)=−f(z). Thus CT f^k=0 at every odd k; on the unit circle f(e^it)=i g(t) with real g=2Σ a_j sin(jt). Hence for every m≥1,
    (−1)^m CT f^(2m) = ∫ g(t)^(2m) dt/(2π) ≥ (2Σ a_j²)^m >0.
The inequality is Jensen applied to g² and the last identity is Fourier orthogonality. This works even at mixed coefficient signs. In particular f=z+z²−z⁻¹−z⁻² has exponents −2,−1,1,2 of difference gcd one, so the indefinitely missing odd moments are NOT arithmetic support periodicity. Moreover each a_j>0 forces r f'(r)=Σ j a_j(r^j+r^(−j))>0 on the positive real axis: the proposed mean-exponent-zero saddle does not exist there at all. The positive-real saddle argument implicitly requires positivity or a comparable phase restriction. A reflected pair can cancel precisely half the moments without any nontrivial rotation stabilizer of the support.

This example still has a perfectly clean saddle asymptotic on the even subsequence. Write
    x=(sqrt(33)−1)/8,
    ρ=2 sqrt(1−x²)(1+2x), κ=sqrt(33)/(1+2x).
The extrema of g(t)=2(sin t+sin 2t) have cos t=(-1±sqrt(33))/8; the positive root yields the strictly larger absolute value (substituting both roots gives squared values differing by 33sqrt(33)/16). There are precisely two global maxima of |g|, at ± arccos x, both with nonzero curvature. At the positive maximum −g''/g=κ. Ordinary Laplace expansion of log|g| in disjoint small neighborhoods, with an exponentially smaller compact complement, yields
    (−1)^m CT f^(2m) ~ ρ^(2m)/sqrt(π m κ).
Here ρ≈3.5203451861, κ≈2.6277186767. Ratios at m=25,50,100,200,400 are 0.99604699,0.99802257,0.99901106,0.99950548,0.99975272. These are numerical illustrations of the proved asymptotic, not evidence of a single saddle controlling odd moments.

More generally, a complex Laurent polynomial f having a phase-real circle, i.e. e^(−iφ) f(r e^it) real for every t for fixed r>0,φ∈R, satisfies
    e^(−2miφ) CT f^(2m) ≥ (Σ_j |c_j|² r^(2j))^m >0.
This includes signed non-antisymmetric and genuinely complex coefficients, with constant coefficient allowed, provided the exact conjugate-phase relations c_(-j)r^(-j)=e^(2iφ) overline(c_j)r^j hold at every j including zero. No stationary-point analysis is required. It gives a coefficient-independent exponent-two witness on this class.

## 2. Finite named open-boundary trace gives the same inequality

For the antisymmetric real f above, put T_N[i,j]=c_(j−i) for 1≤i,j≤N. This is a real skew-symmetric Toeplitz matrix, not a tournament adjacency except in special cases. For any k≥1, sum over step words w=(w_1,...,w_k) from supp f with Σw_i=0. Put R(w)=max_{0≤j≤k}Σ_{i≤j}w_i−min_{0≤j≤k}Σ_{i≤j}w_i. Then exactly
    tr(T_N^k)=Σ_w (N−R(w))_+ product_i c_(w_i).
Proof: admissible starting indices for a closed walk on the finite interval are precisely the integer translates of its full partial-sum range, a block of length (N−R(w))_+. If N>k max|w_i| the expression is N CT f^k−Σ_w R(w) product_i c_(w_i). This keeps the actual open boundary not wraparound. It is the marked finite Toeplitz analogue of the peer's [named odd trail support theorem](https://github.com/eliottcassidy2000/each-problem/commit/8165933190c0f9fcd19782a6bdfe0d98303a3c4a), which retains actual arc incidences rather than only a scalar trace.

Since iT_N is Hermitian with real eigenvalues, the odd traces vanish, and
    (−1)^m tr(T_N^(2m))/N ≥ [2Σ_{1≤j<N}(1−j/N)a_j²]^m.
Indeed the left side is the mean of the m-th powers of the squared eigenvalues, and the first moment is ||T_N||_F²/N. This is strictly positive as soon as at least one nonzero diagonal fits within N, independent of any cancellation among signed words. It gives an exact lower bound at finite N even before the trace stabilizes.

## 3. An explicit Gaussian witness on the phase-real lowest-face class

Let P(Z,W) have integer coefficients, total coefficient mass C≥1, support S⊂N², and G(Z^aW^b)=1[a=b]a!. Let a linear integral functional ℓ(a,b)=ca+db have s=c+d>0, λ=min_S ℓ≥0, and a lowest face meeting the diagonal, with nonzero face Laurent polynomial F(z)=Σ_{ℓ(a,b)=λ} P_ab z^(a−b). Suppose F lies in the phase-real-circle class from Section 1. This assumption is literal on the *face*, not on P itself.

Take q=2s and r=qλ/s=2λ, both integers; CT F^q is a nonzero integer and |CT F^q|≤C^q. Choose a prime p>max(s,C^q) with p≤2(max(s,C^q)+1) by Bertrand. Then
    G(P^(qp))/(rp)! ≡ CT F^q (mod p) ≠0.
Here is the elementary isolation proof. Expand the multinomial. Every balanced term has radial degree N≥rp by the lower-face inequality sN≥qpλ, so the factorial ratio is integral. For a multiplicity vector not all divisible by p, its multinomial is divisible by p, since (Σx)^qp≡(Σx^p)^q mod p. For an all-divisible vector off the lowest face, N is a multiple of p strictly larger than rp, so (N!)/(rp)! contains a multiple of p. The remaining terms all lie on the face; their normalized contribution is CT F^(qp)≡CT F^q mod p. Thus some Gaussian moment is nonzero at m=qp≤4s(max(s,C^(2s))+1). This is an explicit effective DvdK-free bound on a genuinely signed resonant class, including the aperiodic antisymmetric example; it is not merely the positive-coefficient or two-monomial case. The integer hypothesis is stated to avoid silently assuming an effective coefficient field norm height. The [previous prime-power isolation](https://github.com/eliottcassidy2000/each-problem/commit/e810a3fef9e940658a7517e2436865a6ff86f82b) gives stronger valuations once a prime is selected. Arbitrary complex faces without phase-real symmetry require a different argument.

## 4. Replay

1,488 exact signed Laurent moments; 4,340 finite-matrix moment checks; 245 direct named-word trace checks. Total 6,073. Script also prints the asymptotic ratio separately.

```python
from itertools import product
from collections import defaultdict
import math

def ct_moments(f,M):
    q={0:1}; out=[1]
    for _ in range(M):
        r=defaultdict(int)
        for i,a in q.items():
            for j,b in f.items(): r[i+j]+=a*b
        q=r; out.append(q.get(0,0))
    return out

def matmul(A,B): 
    n=len(A); return [[sum(A[i][k]*B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]

def traces(f,N,M):
    A=[[f.get(j-i,0) for j in range(N)] for i in range(N)]
    Q=[[int(i==j) for j in range(N)] for i in range(N)]
    out=[N]
    for _ in range(M):
        Q=matmul(Q,A); out.append(sum(Q[i][i] for i in range(N)))
    return out

def wordtrace(f,N,m):
    ans=0
    for w in product(f,repeat=m):
        if sum(w): continue
        s=lo=hi=0; wt=1
        for k in w:
            s+=k; lo=min(lo,s); hi=max(hi,s); wt*=f[k]
        ans+=max(0,N-(hi-lo))*wt
    return ans
n1=n2=n3=0
for a,b,c in product(range(-2,3),repeat=3):
    if not (a or b or c): continue
    f={j:v for k,x in enumerate((a,b,c),1) for j,v in ((k,x),(-k,-x)) if v}
    mom=ct_moments(f,24)
    for m in range(1,13):
        assert mom[2*m-1]==0 and (-1)**m*mom[2*m]>=(2*(a*a+b*b+c*c))**m
        n1+=1
    for N in range(2,9):
        tr=traces(f,N,10)
        energy=sum((N-abs(j))*v*v for j,v in f.items() if abs(j)<N)
        for m in range(1,6):
            assert tr[2*m-1]==0 and (-1)**m*tr[2*m]*N**(m-1)>=energy**m
            n2+=1
        if a in (0,1) and b in (0,1) and c in (0,1):
            for m in range(1,6):
                assert tr[m]==wordtrace(f,N,m)
                n3+=1
f={1:1,2:1,-1:-1,-2:-1}
v=ct_moments(f,800)
x=(-1+math.sqrt(33))/8
rho=2*math.sqrt(1-x*x)*(1+2*x)
kappa=math.sqrt(33)/(1+2*x)
print('checks',n1,n2,n3,'rho',rho,'kappa',kappa)
for m in (25,50,100,200,400):
    print(m, math.exp(math.log(abs(v[2*m]))-2*m*math.log(rho)+.5*math.log(math.pi*m*kappa)))

```

## 5. Archive lenses (not claimed as proofs of the older analogies)

- [S67h parity-resolved Fourier spectrum](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): odd and even modes have different asymptotics. Here a reflection, not frequency-support gcd, selects the exact surviving subsequence.
- [S90by separate Lucas/Mersenne chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): symmetric powers and antisymmetric partners must not be identified. Our even-moment floor uses this exact distinction in a circle integral.
- [S90y Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): a real-to-imaginary coordinate change is a useful diagnostic, not an identity between tournaments and physical relativity. On this exact phase-real circle iT_N converts a skew observable into a Hermitian one, with no cancellation among even spectral moments.

The original S222's general claim of eventual nonvanishing even on aperiodic support cannot be repaired purely by support period. This gives a concrete replacement on the reflection class and a quantitative finite witness, while keeping the existing credited Wilson route separate.
