# KPS S31at: general cubic-period SOS factor, three sign regimes and discriminant obstruction

Source [S31at](https://github.com/eliottcassidy2000/math/blob/72de1bd9d84df8c3aa07c2dc0dbbdd1f4d0ac98a/agents/broadcast/MSG-1381-from-kind-pasteur-2026-06-28-kps-s31at-brouwer-merge----th.md) notes the cubic identity a³+b³+c³−3abc=(a+b+c)(a²+b²+c²−ab−bc−ca)=-7 for seventh de Moivre periods. The factorization is exact (no Brouwer fixed-point theorem needed), and it generalizes to a family of primitive cubic characters where the sign is not universally negative. The asserted discriminant/SOS identity is special to some generators.

## Every prime p≡1 mod 3

Let p be prime with 3|(p−1), choose a cubic character chi on units modulo p, omega primitive cube root, and let eta_j=sum_{chi(x)=omega^j} exp(2πix/p). Since chi(-1)=1, the periods are real. They partition the units, so eta0+eta1+eta2=-1. Gauss sum G=eta0+omega eta1+omega² eta2 has squared magnitude p. Directly, for a nontrivial character,
 |G|²=sum_{u≠0} chi(u) sum_{y≠0} exp(2πi(u−1)y/p)=p,
using inner sum p−1 at u=1 and -1 otherwise, and sum chi(u)=0. On the other hand expansion gives
 |G|²=eta0²+eta1²+eta2²−eta0 eta1−eta1 eta2−eta2 eta0
      =1/2 sum_{i<j}(eta_i−eta_j)².
Thus the source's identity has an exact all-prime form:
 eta0³+eta1³+eta2³−3eta0 eta1 eta2=−p.
This is an elementary character orthogonality + cubic factorization proof, not a topological sign argument or LRC odd-cumulant identity. In particular e2=(1−p)/3, irrespective of which cubic character is chosen.

## A composite family: positive, negative and zero signs

Take N product of at least one distinct prime p_i≡1 mod3, and optionally a factor9, all coprime. Use product cubic characters of order three on each factor; for 9 use generator2 mapping to omega, so chi is nontrivial at the units congruent to1 mod3. Let eta_j be the three period sums over units of Z/N, defined as above. Each factor character is even, hence the composite periods real.

CRT factors the additive exponential character and the Gauss sum up to products of character values of modulus1: write x=sum x_i b_i where b_i=(N/N_i)*inverse(N/N_i mod N_i), so exp(2πix/N) splits into factors exp(2πi u_i x_i/N_i). For each prime factor the squared Gauss norm is p_i by the preceding proof. At factor9 direct calculation with unit generator2 gives period cosets {1,8},{2,7},{4,5}. The trace is zero. With zeta=e^(2πi/9), their squared values sum to 6 (use 2cos(2θ)= (2cos θ)^2−2 and the fact 2 permutes unit classes); hence the three cross products sum to −3, and Gauss squared modulus is9. Therefore |G_N|²=N for the entire CRT family.

The sum of all periods is the Ramanujan sum over units, multiplicative in N by CRT. It equals −1 on a prime and 0 on9 (all residues sum0, multiples of3 sum0). Thus trace is mu(N). Substitute in the same identity:
```
eta0³+eta1³+eta2³−3eta0 eta1 eta2 = mu(N)*N,
1/2 sum_(i<j)(eta_i−eta_j)^2=N.
```
For N=7 the defect is −7; for N=91=7·13 it is **+91**; for N=63=9·7 it is **0**, while SOS magnitude is positive in all three. More generally squarefree products of even/odd numbers of the specified primes give opposite signs, and adjoining 9 gives zero. This is a concrete sign-regime family, separating SOS magnitude, trace sign and conductor. It does not imply physical runner behavior or a unified odd obstruction.

## Polynomial discriminant is not always the square of the SOS factor

For prime p the monic period polynomial is X³+X²+(1−p)/3 X−e3. To compute e3 exactly, count (a,b,c) with a,b,c in the three multiplicative cubic cosets and sum modulo p. Multiplying the triple by a unit permutes the cosets and preserves this ordered-by-coset count, so all nonzero sum values occur equally often. e3=count(sum=0)−count(sum=1). The polynomial discriminant then follows from the usual cubic formula.

At p=31, e3=8 and polynomial X³+X²−10X−8 has discriminant 3844=4*31², whereas SOS magnitude is31. At p=61, e3=9 and polynomial X³+X²−20X−9 has discriminant 33489=9*61². The seventh-period equality disc=p² does NOT extend to the polynomial discriminant of every period generator. We are not equating this discriminant with the integral field discriminant (an index-square issue). Exact controls at 11 primes:
```python
for p in (7,13,19,31,37,43,61,67,73,79,97):
    A={pow(x,3,p) for x in range(1,p)}
    g=next(x for x in range(2,p) if x not in A)
    B={g*x%p for x in A};C={g*x%p for x in B}
    N=[0]*p
    for a in A:
        for b in B:
            for c in C:N[(a+b+c)%p]+=1
    assert len(set(N[1:]))==1
    e3=N[0]-N[1];b=(1-p)//3;c=-e3
    disc=b*b-4*b**3-4*c-27*c*c+18*b*c
    print(p,e3,disc,disc//(p*p))
```
Observed ratios 1,1,1,4,1,4,9,9,9,1,1.
The genuinely established bridges here are character norm and trace identities. The actual independent base-seven mixed cumulant calculation [S74](https://github.com/eliottcassidy2000/each-problem/commit/548e108ecca42f3e4d045ed76f7b40726bfb90cd) changes sign at its own finite depth; a universal negative cyclotomic trace cannot price it. No LRC proof or general non-SOS certification follows.
