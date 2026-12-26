# k-nacci dyadic clocks: exact trace period, integral trace pairing, and the lost bit

Archive cycle pass 777/5413, index 513 (raw 514), [Opus S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a). This is an elementary local arithmetic result, not a proof of a forbidden Hamilton value, Bott periodicity, or Collatz.

Let k≥2, h=k+1, M the standard k-nacci companion of f(X)=X^k−X^{k−1}−…−1, and t_n=Tr(M^n), including t_0=k. The archive's identity M^h=2M^k−I is exact. It determines two different clocks modulo 2^a (a≥1):

* **Matrix period:** h·2^{a−1}.
* **Scalar trace period:** h·2^{a−1} for even k; for odd k it is 1 at a=1 and h·2^{a−2} at a≥2.

Moreover the k×k integral Hankel pairing G=(t_{i+j})_{0≤i,j<k} has 2-primary Smith exponents all zero for even k and (0,1,…,1) for odd k. Thus in the algebra R=Z_2[M] the full consecutive k-trace read loses exactly k−1 binary coordinates modulo every 2^a when k is odd, not a growing number of bits with precision. More formally its kernel has size 2^{k−1} for every a≥1; for even k it is injective. The actual orbit loses one bit once a≥2 (and all log₂h bits at a=1), showing that the kernel size and orbit quotient need not coincide.

## Proof of the matrix order

Over F₂ the companion's minimal polynomial is (X^h−1)/(X−1). In its quotient X^h=1, and no proper divisor d of h can be an order: d≤h/2<k for k≥2. Hence mod-2 order is h. Set A=M^k−I. M^h=I+2A, with A nonzero mod 2. Its square is I+4B where B=A+A²=M^{2k}−M^k, nonzero mod 2 because M is a unit and M^k≠I mod 2. Every further doubling increases the entrywise minimum valuation by exactly one: for I+2^j C with j≥2 and C nonzero mod 2, the square is I+2^{j+1}(C+2^{j−1}C²). An odd power never changes that valuation. The matrix order follows.

## Proof of the trace pairing

The characteristic algebra has integral power basis and multiplication trace equal to the matrix trace. The Hankel determinant is the discriminant of f (Vandermonde square). For even k, h is odd, so f mod 2 divides the squarefree X^h−1; the determinant is odd.

For odd k all t_n are odd: t_0=k and t_n=2^n−1 for 1≤n≤k; the recurrence is a sum of an odd number of odd terms. Hence G mod 2 has rank one and at least k−1 nonunit Smith factors. We show the determinant valuation is exactly k−1.

At a root x of f,
 
f'(x)=x^{k−1}((k+1)x−2k)/(x−1).

The roots are units and the norm of x−1 has valuation v₂(k−1). Put b=h/2, k=2b−1. It follows that

v₂(det G)=k+v₂(Norm(bx−k))−v₂(k−1).

If b is even the norm in this formula is odd and v₂(k−1)=1, giving k−1. If b is odd (thus b≥3), evaluating f(k/b) gives Norm(bx−k)=±(b^{k+1}−k^k)/(b−1). Let u=b−1 and v=v₂(u)≥1. Modulo 2^{2v+1}, binomial expansion gives (1+u)^{k+1}−(1+2u)^k≡binom(k+1,2)u², because the difference of the linear terms is −2u² and all higher terms vanish. The binomial coefficient b·k is odd. Therefore the numerator has valuation 2v, the norm valuation v, and v₂(k−1)=v+1. Again the determinant has valuation k−1. This proves the asserted Smith exponents, including the exact kernel count.

## Proof of the trace period

A shift P preserves every t_n mod 2^a iff G times the power-basis coefficient vector of M^P−I vanishes mod 2^a. Indeed the first k reads suffice by the recurrence. For even k the trace form is unimodular and this is the matrix return condition. For odd k and a≥2 the Smith exponents imply M^P−I∈2^{a−1}R, so the period is a multiple of h·2^{a−2}. This candidate actually returns all traces mod 2^a: for P=h, the scaled difference (M^P−I)/2 is A; for P=h·2^s, s≥1, the scaled difference (M^P−I)/2^{s+1} reduces to B modulo 2. Both A and B have zero coefficient sum mod 2, and every t_n is odd, so their trace pairings with every M^n vanish mod 2. At a=1 all traces are odd. This proves the exact lower and upper bounds without a search over periods.

A comparison with the [cactus score-fiber law](https://github.com/eliottcassidy2000/each-problem/commit/42533ba170da06858ab5633de66bb821904f21d2) is precise at the level of observer kernels: a finite mark can have a large hidden fiber yet lose a different number of bits on a restricted physical orbit. Here both sizes are exact, but not interchangeable. The next test is the full joint trace and a single marked matrix entry on this orbit: does every one-bit clock collision at a≥2 have a common entry that resolves it, uniformly in the starting phase?

## Source audit and replay

The source output has the correct determinant sign while its prose reverses it: det M=(-1)^{k+1} (negative at k=2). The ordinary AM–GM cannot be applied to complex eigenvalues. The identity tau^k=1/(2−tau) holds for the Perron root tau, but the claim of approaching 2^k−1 from above is contradicted by its own table. In fact epsilon=2−tau =2^{−k}(1−epsilon/2)^{−k}, and epsilon=2^{−k}+k·2^{−2k−1}+O(k²2^{−3k}) by expansion near 2. For example the root lies between 2−2^{1−k} and 2−2^{−k} for all sufficiently large k, giving the uniform Taylor estimate there. Hence tau^k=2^k−k/2+O(k²2^{−k}); the signed non-Perron sum is k/2−1+O(k²2^{−k}), not exponentially small. For phi the Cayley address is sqrt(5)−2, not 2−phi; the binary Fisher metric is dx²/(1−x²), while d(atanh x)²=dx²/(1−x²)². The 9/8 numerical echo is not the topological Bott theorem.

Exact replay (350 recurrence period tests, k=2…36, a=1…10; 39 independent determinant valuations, k=2…40):
```python
def trace_list(k,N,mod=None):
    t=[k]
    for n in range(1,N+1):
        v=(1<<n)-1 if n<=k else sum(t[n-k:n])
        t.append(v if mod is None else v%mod)
    if mod is not None: t[0]%=mod
    return t
def bareiss(A):
    A=[r[:] for r in A]; d=1; sign=1
    for i in range(len(A)-1):
        if A[i][i]==0:
            j=next(j for j in range(i+1,len(A)) if A[j][i])
            A[i],A[j]=A[j],A[i]; sign=-sign
        p=A[i][i]
        for j in range(i+1,len(A)):
            for l in range(i+1,len(A)):
                z=A[j][l]*p-A[j][i]*A[i][l]
                assert z%d==0
                A[j][l]=z//d
        for j in range(i+1,len(A)): A[j][i]=0
        d=p
    return sign*A[-1][-1]
for k in range(2,37):
    for a in range(1,11):
        N=(k+1)*2**(a-1); t=trace_list(k,N+k,2**a)
        P=next(d for d in range(1,N+1) if N%d==0 and t[:k]==t[d:d+k])
        assert P==(N if k%2==0 else 1 if a==1 else N//2)
for k in range(2,41):
    t=trace_list(k,2*k-2)
    D=abs(bareiss([[t[i+j] for j in range(k)] for i in range(k)]))
    assert (D&-D).bit_length()-1==(k-1 if k%2 else 0)
```

## Three archive lenses

* [Companion fixed-point Smith census](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/research/euler-companion-fixed-point-smith-census.md): here the trace pairing rather than an iterate's fixed-point kernel carries the extra index.
* [Dyadic marked clock minimum glued Smith](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/05-knowledge/results/hardy_dyadic_marked_clock_minimum_glued_smith_20261211.md): the scalar collapse and integral return must be distinguished.
* [Fermat offset conic and Bott rows](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/research/fermat-offset-conic-square-root-sieve-and-bott-rows.md): a finite binary character read can forget the marked arithmetic orbit, even when its periodicity is exact.
