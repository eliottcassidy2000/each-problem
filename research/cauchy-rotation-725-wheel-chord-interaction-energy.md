# S116n26 transfer 725: exact all-order wheel CHORD interaction energies

Source: [telescope and prime distribution](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4). PROVED for finite residue wheels. The archive's sieve density is a wheel count, not a proof of PNT or the prime-pair conjecture: the normalization constant must be tracked, and primes versus all wheel survivors must not be conflated. The snark density assertion is not established by this computation.

Let W be squarefree, q=phi(W)/W, f(x)=1[gcd(x,W)=1]/q on Z/W. Define the k-point normalized wheel correlation R_k(t_1,...,t_k)=E_x ∏_i f(x+t_i); R_0=1. We give the exact squared loss of discarding all correlations of order >r, under independent uniform shifts t_i.

## Fourier and orthogonal interaction decomposition

With characters normalized by uniform averaging, the Fourier coefficient at frequencies (u_1,...,u_k) of R_k equals product_i fhat(u_i) if sum u_i=0 and zero otherwise. By CRT, fhat factors into local coefficients: at p the coefficient is 1 on zero and −1/(p−1) at any nonzero frequency (negation convention immaterial). Thus the exact set of nonzero coordinate frequencies identifies the interaction order. Averaging over omitted shifts deletes those frequencies, so this is the orthogonal conditional-expectation/ANOVA decomposition.

Let A_j=E|R_j|². An independent pair of averaging variables x,y gives
A_j=E_h R_2(0,h)^j
=∏_{p|W} [ (1/p)(p/(p−1))^j + ((p−1)/p)(p(p−2)/(p−1)²)^j ].
Use A_0=1 (including 0^0=1). The local pair values simply count one or two forbidden residues, so no prime distribution input is used.

For a fixed support of size s, write B_s for the energy of the Fourier coefficients with exactly that support. All supports of that size are equivalent by symmetry; A_j=sum_{s=0}^j binom(j,s) B_s. Hence

B_s = sum_{j=0}^s (−1)^{s−j} binom(s,j) A_j,

and the exact optimal squared approximation error using an arbitrary sum of functions depending on at most r of the k coordinates is
sum_{s=r+1}^k binom(k,s) B_s.

This also proves nonnegativity of the alternating expression. B_0=1 and B_1=0. If W has an odd prime, B_s>0 for every s≥2: choose nonzero local frequencies summing to zero (pairs ±1, with one triple 1,1,−2 for odd s), and set frequencies zero at all other primes. If W=2, B_s=1 for positive even s and 0 for odd s, because the only nonzero character there is of order two. W=1 gives only B_0.

## Exact triple-only residual

For k=3, the optimal two-coordinate approximation is
R_2(t_1,t_2)+R_2(t_1,t_3)+R_2(t_2,t_3)−2.
The irreducible mean-square residual is
B_3=∏_{p|W}(1+3/(p−1)^3+(p−2)/(p−1)^5)
−3∏_{p|W}(1+1/(p−1)^3)+2.
At W=3 it is 1/32; at W=6 it is 7/8; at W=10 it is 27/256. The additive triple approximation misses positive energy as soon as an odd prime is present, despite exact knowledge of the pair CHORD factors. This is a best additive approximation, not an impossibility of recovering the triple by arbitrary nonlinear functions of the *named local* pair equalities: for a single prime those marked equalities specify how many distinct residues occur.

For a finite bank with large primes, the same formula quantifies the interaction loss without assuming independent pair events. It is not a bound on consecutive-prime adjacency or a solution to Gilbreath.

## Exact replay

For W=2,3,5,6,10,15,21,30,42,70,105,210, enumerate all shifts h,k, count N2(h)=sum_x U(x)U(x+h), N3(h,k)=sum_x U(x)U(x+h)U(x+k), and compare exact rational squared residual. There are 63,529 shift pairs. With P=phi(W), common numerator denominator P³ for the probabilities normalized by q, the target numerator is W² N3 and the projection numerator W P (N2(h)+N2(k)+N2(k−h))−2P³. Orthogonality exactly gives sum(target²)=sum(projection²)+sum(residual²). For independent formula check use the implementation below.

```python
from fractions import Fraction as F
from math import gcd,prod
for W in (2,3,5,6,10,15,21,30,42,70,105,210):
    U=[int(gcd(x,W)==1) for x in range(W)]; P=sum(U)
    N2=[sum(U[x]*U[(x+h)%W] for x in range(W)) for h in range(W)]
    A=B=C=0
    for h in range(W):
        for k in range(W):
            a=W**2*sum(U[x]*U[(x+h)%W]*U[(x+k)%W] for x in range(W))
            b=W*P*(N2[h]+N2[k]+N2[(k-h)%W])-2*P**3
            A+=a*a;B+=(a-b)**2;C+=b*b
    assert A==B+C
    primes=[p for p in (2,3,5,7) if W%p==0]
    expected=prod(1+F(3,(p-1)**3)+F(p-2,(p-1)**5) for p in primes)-3*prod(1+F(1,(p-1)**3) for p in primes)+2
    assert F(B,W**2*P**6)==expected
```

Archive roots: [dyadic prime-ending chord on million-gap tape](https://github.com/eliottcassidy2000/math/commit/3a1e3c814675dd348144d007bb6da397d1124c82) retains actual gap marks, distinct from this wheel; [radical Fourier support](https://github.com/eliottcassidy2000/math/commit/9eece1a4e1ce6d585a55b5d664c27457e7c85e58) retains exact conductor; [window-averaged Pillai triple atom](https://github.com/eliottcassidy2000/math/commit/bcdbc6d461a85ff5388c46b5c2af549cb0935f88) likewise separates the second and third moment. [Peer's joint-orbit question](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) illustrates why a named higher-order register matters; its skew-set parity law is different from wheel correlations. The present result provides an exact interaction-energy hierarchy at every order, not a new prime theorem.