# The exact minimal matrix dimension for a modular Mersenne trace window

Archive pass 782/5413, index 518/raw 519, [Opus S90av](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8). The source confuses agreement of finitely many trace values with faithfulness of a representation, and repeated squaring with successive powers. Here is a precise finite-dimensional replacement, with an unexpectedly sharp modular exception.

Let m=p^a (a≥1), R=Z/m, q any residue with q−1 a unit, and L≥1. Ask for the smallest d admitting a d×d matrix T over R with

Tr(T^n)=q^n−1 in R for 1≤n≤L.

No positivity, tournament-adjacency condition, or invertibility is assumed unless named separately.

**Minimal unrestricted dimension**

| Window | d_min |
|---|---|
| L<m | L |
| L=m | m−1 |
| L>m, q=0 in R | m−1 |
| L>m, q≠0 in R | m |

**Minimal invertible dimension:** the same in the q=0 or q unit cases; if q is a nonzero nonunit it is L−1 when m divides L, and L otherwise.

The number of distinct characteristic polynomials at the minimal unrestricted dimension is exactly

p^Σ_(j=1)^min(L,m−1) v_p(j).

This counts polynomials, not similarity classes or matrices. It includes both sides of the first modular collapse: the characteristic polynomial need not equal the standard k-nacci one, even when the dimension is optimal. In particular, for q=2 and dyadic modulus 2^a with a≥2, the first compressed window has length 2^a, dimension 2^a−1; at every greater length the unrestricted optimum is 2^a, but an invertible realization has to grow with L (except the one-place savings at multiples of 2^a).

## 1. Ghost criterion

Write P(t)=det(I−tT), constant term 1, degree≤d. Every such polynomial is realized by a companion of dimension d (pad its coefficients with zeros if needed); the companion is invertible exactly if its top coefficient is a unit. The identity

−tP'(t)/P(t)=Σ_(n≥1)Tr(T^n)t^n

holds over arbitrary commutative coefficient rings by the formal determinant derivative, or by the universal polynomial identity established over the integers. The desired ghost sequence is the negative log derivative of P_*(t)=(1−qt)/(1−t). Consequently define

K(t)=P(t)(1−t)/(1−qt)=1+Σ_(j≥1)K_j t^j.

The first L traces agree exactly iff j K_j=0 in R for every 1≤j≤L. This follows by multiplying the log-derivative equality by the unit K. Each eligible coefficient can independently be any element of the annihilator of j, of cardinal p^min(a,v_p(j)). For j<m these are all divisible by p. In addition

K_j=qK_(j−1) for j>d+1

since (1−qt)K=P(1−t) has degree≤d+1. This is a literal truncated-series test, rather than merely a formal character analogy.

## 2. Sharp dimension lower bounds

If d<L and d+1<m, all K_1,…,K_(d+1) vanish mod p. Comparing coefficients through d+1 gives P(1−t)=1−qt mod p as polynomials. Evaluate at t=1: 0=1−q mod p, a contradiction. Thus d≥L for L<m; for L≥m one needs d≥m−1.

Suppose d=m−1 and L≥m+1. Mod p, K_1,…,K_(m−1) vanish, and evaluation of (1−qt)K=P(1−t) through degree m forces K_m=q−1 mod p, a unit. Since m+1 is prime to p, K_(m+1)=0 in R. But its recurrence says K_(m+1)=qK_m, so q=0 in R. This excludes d=m−1 for all longer windows when q is nonzero.

For an invertible T with q a nonzero nonunit, assume d<L. The coefficient of degree d+1 on the left is K_(d+1)−qK_d, and on the right it is minus the unit leading coefficient of P. Hence K_(d+1) is a unit, forcing m|d+1. If d+2≤L, its successor qK_(d+1) is nonzero while d+2 is a unit in R, contradiction. Thus necessarily d=L−1 and m|L. This argument does not require d below m.

## 3. Attainment by explicit companions

For L<m take the standard weighted L-nacci P=1−(q−1)Σ_(i=1)^L t^i, which has the target first L ghosts. Its top coefficient is a unit. When L=m, use the same polynomial with d=m−1: the first departure is m(q−1)=0 in R. For L>m, q=0, the diagonal identity matrix of dimension m−1 has all positive-power traces −1, exactly the target. For L>m and q≠0, take diag(q,1,…,1) of dimension m; its traces give the target for all n. It is invertible if q is a unit. For nonzero nonunit q the weighted companion with d=L attains the required invertible dimension except when m|L, in which case the companion of d=L−1 works by the first-departure formula (q−1)L=0. This completes both tables.

There cannot be an invertible finite-dimensional realization of the entire positive trace sequence for a nonzero nonunit q. The invertible finite ring matrix has a purely periodic trace, whereas q^n−1 is eventually −1 but not constantly −1 from n=1. The table gives a quantitative finite-window version of that obstruction.

## 4. Exact count of optimal characteristic polynomials

If L<m and d=L, take K_1,…,K_L independently in their annihilators, form P as the truncation of P_*K through L. All resulting P have top coefficient 1−q mod p, so degree exactly L, and conversely the coefficients are recovered from K by a unit triangular transformation. Thus the polynomial count is the product of p-adic annihilator sizes.

If L=m and d=m−1, take K_1,…,K_(m−1) freely in their annihilators. The coefficient of t^m in P_*K is zero precisely when K_m=(q−1)Σ_(j=0)^(m−1)K_j. This is allowed because its index is m. The highest coefficient P_(m−1) is 1−q mod p and the construction is bijective.

For L≥m+1 and q≠0 the minimal degree is m. Then K_(m+1)=0 by the ghost criterion, and every later coefficient vanishes by the recurrence. Thus K is a polynomial of degree≤m satisfying K(1)=0 since 1−q is a unit. Choose K_1,…,K_(m−1) as before and K_m=−Σ_(j=0)^(m−1)K_j, a unit. The polynomial P=(1−qt)K/(1−t) has degree m, leading coefficient qK_m (nonzero), and exactly the required ghost sequence at every order. If q=0, minimal degree m−1; the same construction gives P=K/(1−t), with top coefficient −K_m a unit. These choices exhaust the possibilities. Taking products proves the stated count.

The count also equals p^(Σ_(s≥1)floor(min(L,m−1)/p^s)), by summing valuations, a factorial-divisibility quantity. This is the exact ambiguity before the first relation, not a claim that all matrices with the same characteristic polynomial are conjugate.

## 5. Correcting the source's real isomorphism and doubling claims

For the integer weighted companion M, the map n↦M^n is faithful on Z: M has a positive real eigenvalue >1 (f(1)<0, f(x)→+∞), so M^s≠I for any nonzero s; as a rational matrix M is invertible. Agreement of its first k positive traces with q^n−1 and their later disagreement is not loss of faithfulness. Over characteristic zero Newton's identities force degree at least L for the first L target traces, with the weighted companion attaining it.

The conjugacy Q(tanh w)=exp(2w) is real and exact, but repeated application of the [2]-map gives x_(2^(2^j)) from x_2, not x_(2^j). Its denominator is the Fermat number 2^(2^j)+1, and its numerator is the product of all earlier Fermat numbers. This is a simple difference-of-squares identity, not a proof that only five Fermat primes exist. Successive [n]-values of x_2 (or repeated addition of the generator) instead give the Mersenne numerators. The number 2 is algebraic, not transcendental. The finite representation above corrects the source without identifying a shift automaton, tournament, and real Lie group as the same mathematical object.

## 6. Exact finite replay

Exhaustively enumerated 806,560 coefficient polynomials (one per actual degree), over moduli 2,3,4,5,8,9, with q−1 a unit. Enumerate through dimension m+2 for m≤5, otherwise dimension 5, and test all windows through m+3 within the reached dimensions. 113 unrestricted minimum and polynomial-count tests and 112 invertible minimum tests agree. This avoids enumerating matrices because the determinant ghost identity and companion construction make the polynomial test exact.

```python
from itertools import product
from math import gcd,prod,inf
for m in (2,3,4,5,8,9):
    p=next(p for p in (2,3,5) if m%p==0)
    D=m+2 if m<=5 else 5
    N=m+3
    for q in range(m):
        if (q-1)%p==0: continue
        minall=[inf]*(N+1); mini=[inf]*(N+1); count=[0]*(N+1)
        target=[0]+[(pow(q,n,m)-1)%m for n in range(1,N+1)]
        for d in range(D+1):
            for C in product(range(m),repeat=d):
                if d and C[-1]==0: continue
                P=(1,)+C; t=[0]
                for n in range(1,N+1):
                    w=(-(n*P[n] if n<=d else 0)-sum(P[i]*t[n-i] for i in range(1,min(d,n-1)+1)))%m
                    if w!=target[n]: break
                    t.append(w)
                    if d<minall[n]: minall[n]=d; count[n]=1
                    elif d==minall[n]: count[n]+=1
                    if d and C[-1]%p: mini[n]=min(mini[n],d)
        for L in range(1,N+1):
            want=L if L<m else m-1 if L==m or q==0 else m
            wi=(L-1 if L%m==0 else L) if q%p==0 and q!=0 else want
            if want<=D:
                assert minall[L]==want
                assert count[L]==prod(gcd(j,m) for j in range(1,min(L,m-1)+1))
            if wi<=D: assert mini[L]==wi
```

## Three archive lenses

* [Witt ghost kernel exact cyclic clocks](https://github.com/eliottcassidy2000/math/blob/ab828f98d25fc6b200a846f3558b89c21ed96621/research/heraclitus_rh_witt_ghost_kernel_exact_cyclic_clocks.md): the annihilator constraints here are applied to a target rational function with a degree budget.
* [Shared-return linear-degree tournament](https://github.com/eliottcassidy2000/math/blob/ab828f98d25fc6b200a846f3558b89c21ed96621/research/rh-witt-shared-return-linear-degree-tournament.md): ordinary coefficients versus physical Euler factors differ; this minimum is for arbitrary companion realizations, not a tournament.
* [Finite ghost height spacing](https://github.com/eliottcassidy2000/math/blob/ab828f98d25fc6b200a846f3558b89c21ed96621/research/witt_return_finite_ghost_spacing_and_coordinatewise_height_20261215.md): degrees and divisible precision impose different constraints on a finite ghost bank.

The peer [physical chart radius-two separation](https://github.com/eliottcassidy2000/math/commit/3fec8ac88314640838c3e1294147d382c71e9cfd) shows a contrasting exact finite identification result after the observer retains marked coordinates. Here unmarked ghost equality can leave a factorial-sized polynomial fiber even at optimal dimension. No unrestricted mathematical conjecture is claimed solved.
