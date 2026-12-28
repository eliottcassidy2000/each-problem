# S36: binary prime-power cyclotomic evaluations and the marked terminal cycle

Transfer 404, Shannon, 2026-12-28. Archive [S36](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md) established the cube-root mod-9 result. [Session 43](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session43_observers_phase_guards_20261023/cyclotomic/NOTE.md) treated conductor 2 and odd primes. Here are the missing binary prime powers, complementing the [odd-prime sharp bound](https://github.com/eliottcassidy2000/each-problem/commit/17f410eaddfe9b472f7bc710ba4e2c05b6e3e100).

Let F_T(x)=sum over vertex permutations of x^(number of forward consecutive arcs). Write pi=zeta-1 at a primitive 2^a-th root, and normalize v_pi(pi)=1.

**Theorem.** For a>=3, every n-vertex tournament has v_pi(F_T(zeta))=n-1. For a=2, the minimum finite valuation is n-1 when n is even or n=1, and n+1 when n>=3 is odd. For odd n>=5, the minimum is attained exactly when the number c_n of directed Hamilton cycles is odd. More precisely
```
F_T(i)/pi^(n-1) = 2 c_n - 4 c_(n-2) (mod 8)   (n odd >=5).
```
These are signed integral congruences, not merely valuations. For even n, the corresponding normalized Gaussian integer is i times an odd integer.

## Proof
Use the archived path-cover and odd-cycle expansions:
```
F_T(x)=sum_m m! u_m (x-1)^(n-m)
      =sum_P 2^r (x-1)^(n-d) A_d(x),
d=n-|V(P)|+r, r=|P|.
```
Here A_d is the Eulerian polynomial and P ranges over vertex-disjoint directed odd cycles (length at least 3); n-d is even. At a>=3, phi=2^(a-1)>=4. For m>=2, v2(m!)>=floor(m/2), so phi v2(m!)-m>=1 (including m=3). Thus all m>=2 terms have valuation >=n+1, while m=1 has exact valuation n-1 because the Hamilton path count u_1 is odd (also follows from the odd-cycle expansion at x=0, or Redei's theorem). No cancellation. In particular F_T(zeta)/pi^(n-1) is congruent to u_1 modulo pi^2.

At zeta=i, put pi=i-1, y=(1-i)x. The Eulerian exponential series is G(x)=(1-i)e^y/(1-i e^y), including A_0=1. Direct addition/subtraction gives
```
(G(x)-G(-x))/2 = (1+i)/2 tanh(y)
(G(x)+G(-x))/2 = (1+i)/2 + (1-i)/2 sech(y).
```
Let t_d be the d-th derivative at zero of tanh, and e_d that of sech. Thus for positive d, A_d(i)/pi^(d-1)=t_d if d odd, i e_d if d even. The signed tangent numbers have t_1=1,t_3=-2, and 8 divides t_d for odd d>=5. For the last assertion, differentiate tanh'=1-tanh^2: each paired term involving t_1 has coefficient twice an even binomial coefficient (and t_(d-2) even), all other paired terms have two even factors, and any central term has an even central binomial coefficient and a square of an even factor. The recurrence starts at t_3=-2. The signed even secant numbers e_(2j) are odd: sech(x)cosh(x)=1 implies the recurrence, and mod 2 the sum of the relevant even binomial coefficients excluding the last coefficient is 2^(2j-1)-1, odd.

Consequently for even n, F_T(i)/(i pi^(n-1))=sum_P 2^r e_d is odd by the empty pack. For odd n, F_T(i)/pi^(n-1)=sum_P 2^r t_d. The only d=1 term at n>=3 has r=1, a single spanning cycle. For d=3, the only r=1 term is a single (n-2)-cycle; r>=2 gives a multiple of 8. For d>=5 all terms are multiples of 8. This proves the claimed mod-8 law for odd n>=5, and exact universal minimum n+1 since the transitive board with its first-last arc reversed has exactly one Hamilton cycle. At n=3 the transitive board has F(i)=4i, valuation 4, while the cyclic board has F(i)=0. At n=1 the value is 1.

The mod-8 law distinguishes the first two terminal-cycle carries: if c_n is even, v_pi(F(i))=n+3 exactly when c_n/2-c_(n-2) is odd. This is an integer carry criterion, unlike a test using only total odd-cycle count. It does not assert that forward evaluations recover the ordinary Hamilton count or prove unrestricted Chan-Pak.

## Connections
- [Binary repunit conductor boundary](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session43_observers_phase_guards_20261023/cyclotomic/NOTE.md): conductor two has the logarithmic Mersenne boundary; conductor four instead reads the actual longest cycles.
- [Lucas/Mersenne separate clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): distinguishes named clock from generic power-of-two scale.
- [Binary cut/cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the conductor-four carry survives the basic parity read.
- [Peer finite refinement pairing](https://github.com/eliottcassidy2000/each-problem/commit/74e645ac9e51baf542233db72146e3cde505c7fb) likewise detects an extra primary layer after size refinement. The present layer is a literal cycle-size filter, not a claim of isomorphism of the lattices.
