# Noncanonical excess eigen-density: second-phase cancellation lowers the L² threshold

24 Dec 2026. Extends [Hardy's exact canonical excess growth law](https://github.com/eliottcassidy2000/each-problem/commit/5970ba4153f1407f219af5ded9a1d06312acdd27), based on [THM-4658, infinite-depth remark](https://github.com/eliottcassidy2000/math/blob/0015ac67b83b20112473b42bee3d5a2df5954831/01-canon/theorems/THM-4658-collatz-two-octave-memory-energy-descent-critical-lines.md). Source is the formal rank-one modified excess transfer equation, not an observed asymptotic for Collatz.

Write H_d for complex functions on units mod 3^d, Π_d f(u)=f(2u), a=2^(-ρ), b=(3/2)^ρ/sqrt(3), σ=Reρ>0. With e_N(x)=exp(2πix/N), the normalized lowering and its adjoint are

    J_d f(u)=3^(-1/2) sum_(k mod 3^(d+1), k≡2u mod3^d) e_(3^(d+1))(k/2) f(k),
    J_d* g(k)=3^(-1/2) e_(3^(d+1))(-k/2) g(k/2 mod3^d),

where division by 2 uses the modular inverse. J_d J_d*=I. We seek nonzero blocks satisfying

    (I+aΠ_d) f_d = -b J_d f_(d+1).

Hardy's canonical least-norm f_(d+1) is entirely in E_(d+1)=ran J_d*. Its depth growth ratio is 3(4^σ+1)/9^σ, threshold σ=3/2.

## An explicit improved noncanonical chain

For every σ>0 there is a nonzero infinite chain with exact eventual depth energy ratio

    R(σ)=3(4^σ+4^(-σ))/9^σ.

It yields an excess L² eigen-density whenever σ>σ_nc=1.38124992536768..., the unique solution R(σ)=1. At equality the energy is constant, and for the constructed chain the Sobolev endpoint is s<−(1/2)log_3 R. At σ=1, ratio=17/12, so this does NOT reach the physical interval 0<σ<=1 and is not optimality over all noncanonical choices.

Proof. Hardy's fibre argument gives E_d orthogonal to Π_d E_d and invariance Π_d² E_d=E_d. The latter can be seen from the following stronger exact transport. Set M=3^(d−1), for d>=2. Then
```
Π_d² J_(d−1)* = J_(d−1)* W_(d−1),
(W_(d−1) g)(u)=e_M(−u) g(4u).
```
Indeed with k≡2u mod M the phase ratio between evaluating the lift at 4k and k is e_(3M)(−3k/2)=e_M(−u), and its coarse argument changes from u to 4u. W is unitary. Moreover for d>=3, W_(d−1) sends E_(d−1) orthogonally away from itself: Π_(d−1)² preserves that subspace, and multiplication by e_M(−u) changes the character of the three-point fine fibre by a nontrivial cube root of unity. Hence the two subspaces are orthogonal fibrewise.

Choose any nonzero f_1, and put
```
x_2=−b^(-1) J_1*(I+aΠ_1)f_1,
f_d=(I−aΠ_d)x_d,  x_d∈E_d (d>=2),
g_d=(I+aΠ_d)f_d=(I−a²Π_d²)x_d∈E_d,
x_(d+1)=−b^(-1)J_d* g_d.
```
Since J_d Π_(d+1) x_(d+1)=0, J_d f_(d+1)=J_d x_(d+1)=−b^(-1)g_d, as required. The same holds at d=1. The anti-doubling component is in the kernel of the receiver, but cancels the first-order mixing on the next edge. All x_d remain nonzero because |a|<1 and I−a²Π² is invertible.

For d>=3, x_d is a scalar multiple of J_(d−1)*g_(d−1) with g_(d−1)∈E_(d−1). The preceding stronger transport identity and orthogonality give <x_d,Π_d²x_d>=0. Therefore
```
||x_(d+1)||²=(1+|a|^4)/|b|² · ||x_d||²,
||f_d||²=(1+|a|²)||x_d||².
```
The same ratio holds for f from d>=3. Since |a|²=4^(-σ) and |b|²=(9/4)^σ/3, this is R(σ). Its expression 3[(4/9)^σ+(1/36)^σ] is strictly decreasing, from 6 to 0, so the threshold is unique. Parseval gives a mean-zero L² density precisely when the sum of block energies converges; the cylinder equations are equivalent to the block equations stated by the source. Adding conductor weight 3^(2sd) gives the Sobolev criterion. QED.

This is a true look-ahead control, not greedy local least norm. The output from each level stays in the detected E subspace and the next twist shifts the fine character. A local minimization ignoring this invariant is not the same construction.

## Literal numerical replay (standard Python)

```python
from cmath import exp
from math import pi, sqrt, log
def phase(k,N):
    return exp(2j*pi*(k%N)/N)
def Jstar(f):
    M=len(f); N=3*M; inv2=(N+1)//2
    return [phase(-k*inv2,N)*f[(k*inv2%N)%M]/sqrt(3) for k in range(N)]
def J(f):
    N=len(f); M=N//3; inv2=(N+1)//2
    return [sum(phase(k*inv2,N)*f[k] for k in range(2*u%M,N,M))/sqrt(3) for u in range(M)]
def P(f):
    return [f[2*i%len(f)] for i in range(len(f))]
def lin(f,g,c):
    return [x+c*y for x,y in zip(f,g)]
def sq(f):
    return sum(abs(x)**2 for x in f)
for sigma,t in [(0.5,.3),(1,0),(1.2,2.7),(1.38124992536768,.9),(1.5,4.2),(2,0)]:
    rho=sigma+1j*t
    a=2**(-rho); b=1.5**rho/sqrt(3)
    f=[0,1+.4j,.3-.7j]; x=None
    for d in range(1,9):
        g=lin(f,P(f),a)
        nx=[-z/b for z in Jstar(g)]
        nf=lin(nx,P(nx),-a)
        assert sq(lin(g,J(nf),b))/sq(g)<1e-10
        if d>=3:
            assert abs(sq(nx)/sq(x)/((1+abs(a)**4)/abs(b)**2)-1)<1e-10
            assert abs(sum(z.conjugate()*v for z,v in zip(x,P(P(x)))))/sq(x)<1e-10
        x,nf_prev=nx,f
        f=nf
```

Equivalent JS replay executed literally, 84 recurrence/ratio checks through depth 9, worst normalized error 1.23e-14; all 36 additional correlations <=5.08e-16. These checks corroborate but are not needed for the exact proof.

## Structural links

S20bb [score-fibre variance](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) retains marked arc correlations rather than total energy; the [Lucas top-digit contraction](https://github.com/eliottcassidy2000/each-problem/commit/65cb8c8d32edd6154d5c3e431130acf2bf8fedbf) similarly keeps the fine character. [Three-view moment blindness versus fourth-view recovery](https://github.com/eliottcassidy2000/each-problem/commit/04810ce71a47a86052d89506e94f6b45060230ce) recalls that an invisible extra coordinate can matter at the next read; here it actually cancels the first-order amplitude. These are structural operations, not a transfer of a probabilistic descent theorem.
