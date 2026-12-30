# A septic short-chart zero of exact multiplicity three and corank one

Over F_29 take λ=7, of order 7, and scalar steps c=(25,12,20,10,7,12), indexed 1..6. Consider the row-normalized tangent matrix with off-diagonal entries
`c_s / (1−λ^s + z_i − λ^s z_(i+s))`, j=i+s mod 7, and zero diagonal. Here y_i=λ^i(1+z_i); row normalization multiplies the unnormalized determinant by a unit. At z=0 the circulant has eigenvalues
`L=(0,1,1,6,19,1,1)`, in order of Fourier modes. In particular the kernel is one-dimensional.

Write z_i=Σ Z_a λ^(ai). In the quadratic formula from the [short-chart Schur-complement calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798666494027179), `B_a(k)=−Σ_(r=0..a)L_(k+r)` and `C_ab(k)=Σ_(r=0..a,l=0..b)L_(k+r+l)`. These follow by canceling one denominator against each geometric sum. Using Σ L_i=0 (the step-zero coefficient is absent), the two quadratic coefficients after division by the nonzero eigenvalue product simplify to
```
Z_2 Z_5: L1²/L2 + L6²/L5 − (L1+L6)
Z_3 Z_4: (L1+L2)²/L3 + (L5+L6)²/L4 − 3(L1+L6) − (L2+L5).
```
The weights on the two C terms are triangular: for (2,5) their sum before doubling is −L1−L6, for (3,4) it is −2(L1+L6)−L2−L5. Modes −1,0,+1 are projective tangents and do not occur in this stationary quadratic. The chosen entries kill both displayed coefficients, using 6+19=−4 and 6·19=−2 mod 29. The Fourier list was engineered by taking L1=L2=L5=L6=1 and choosing L3, L4=−2±√6, not by searching the six-dimensional coefficient cube.

On the direction `z_i=h(λ^(2i)+λ^(3i))` the actual normalized determinant is `15h³ mod h⁴`. On `z_i=h(λ^(5i)+λ^(4i))` it is `14h³ mod h⁴`. Thus this is exact multiplicity three, not merely an identically vanishing determinant or a higher-dimensional kernel. The directions are computed in split coordinates; multiplicity does not change under the separable descent to the short orbit. To realize that orbit in F_(29^7), choose nonzero y with y^29=λy: the Hilbert-90 norm condition is λ^7=1. This is a residue statement, not a lift over Q_29 or over Q.

## Replay (pure Python)
```python
from itertools import permutations
p, lam = 29, 7
c = [0,25,12,20,10,7,12]
L = [sum(c[s]*pow(lam,k*s,p)*pow((1-pow(lam,s,p))%p,-1,p)
         for s in range(1,7))%p for k in range(7)]
assert L == [0,1,1,6,19,1,1]
for a,b,want in [(2,3,15),(5,4,14)]:
    z = [(pow(lam,a*i,p)+pow(lam,b*i,p))%p for i in range(7)]
    ans = [0]*4
    for pi in permutations(range(7)):
        if any(i==j for i,j in enumerate(pi)): continue
        sign = (-1)**sum(pi[i]>pi[j] for i in range(7) for j in range(i+1,7))
        A = [1,0,0,0]
        for i,j in enumerate(pi):
            s = (j-i)%7
            l = pow(lam,s,p)
            r = pow((1-l)%p,-1,p)
            C = [c[s]*r*pow((l*z[j]-z[i])*r,k,p)%p for k in range(4)]
            A = [sum(A[k-j]*C[j] for j in range(k+1))%p for k in range(4)]
        ans = [(v+sign*w)%p for v,w in zip(ans,A)]
    assert ans == [0,0,0,want]
```

Archive links: [order-two and order-three edge accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), which suggests sorting by Fourier weight; [the mandatory coefficient in a named witness](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), which suggests testing a direction after the quadratic cancels; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), an archive example where vanishing two levels says nothing about the third.
