# Transfer 630 — exact moving fugacity for Pascal–Fibonacci resonance

Source: [KPS S92](https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0), the numerical proximity of φ and 4^(1/3). Rather than equating those irrational constants, tune the hard-core path fugacity so that an actual path partition function matches the three-strand Pascal count. This is an abstract independence polynomial, not a tournament realization.

Let P_{3k+r}=a_r(k), r=0,1,2, be the archive's binomial strands. Define Z_n(x)=I(P_n,x), with Z_0=1,Z_1=1+x. Let λ=(1+sqrt(1+4x))/2, μ=1−λ. The recurrence Z_n=Z_{n−1}+x Z_{n−2} gives Z_n=(λ^{n+2}−μ^{n+2})/(2λ−1). For each sufficiently large k and each r there is a unique x_{k,r}>0 with Z_{3k+r}(x_{k,r})=a_r(k), by strict positive-coefficient monotonicity.

## Theorem (moving three-phase critical window)
Set L=4^(1/3), x*=L(L−1), c=(2,4,4), and
b_r=log(c_r(2L−1)/sqrt(π))−(r+2)log L.
Then for each r,
log λ(x_{k,r})=log L + [−(1/2)log k+b_r]/(3k)+O(log k/k²),
and therefore
x_{k,r}=x* + L(2L−1)[−(1/2)log k+b_r]/(3k)+O((log k)^2/k²).
In particular, all three thresholds approach x* from below. Their order for all sufficiently large k is x_{k,2}<x_{k,0}<x_{k,1}, and the limiting k-scaled differences are explicitly nonzero.

Proof. Stirling and the exact ratios of the strands give log a_r(k)=k log 4−(1/2)log k+log(c_r/sqrt(π))+O(1/k), uniformly over r. For fixed λ>1, log Z_n=(n+2)log λ−log(2λ−1)+O(((λ−1)/λ)^n). Comparing at any two constants straddling L proves λ(x_{k,r})→L. The same estimate is consequently uniform near the matching threshold. Substituting the Stirling expression gives 3k(logλ−logL)=−(1/2)log k+O(1), then substitution once more yields the stated constant and O(log k/k²) remainder. Taylor expansion of λ(λ−1) gives the second formula. The phase differences are b_1−b_0=log(2/L)>0 and b_2−b_0=log(2/L²)<0, since L<2<L². This proves the ordering.

More generally, take λ_k=L exp((-log k/2+t)/(3k)). At n=3k+r the ratio Z_n(x_k)/a_r(k) tends exactly exp(t−b_r). Thus the critical window is a logarithmically displaced 1/k window, not a fixed fugacity. At x=x* all three path counts already overtake the Pascal stock by a factor of order sqrt(k), despite exactly matching exponential rates. At x=1, λ=φ>L; the exponential mismatch is genuine. At x=2, λ=2, and the same transfer specializes to the Jacobsthal law. This gives a unified genuine interpolation of the numbers 1,2,φ,L,π without asserting that the associated path conflict graph occurs physically in a tournament.

## Archive lenses
- [Contraction/Hadamard wall](https://github.com/eliottcassidy2000/math/commit/a040c5d6541c1163ac063fabc9682a50cf5590c5): exponential equality alone leaves a multiplicative subleading barrier.
- [91-ratio peel](https://github.com/eliottcassidy2000/math/commit/08cdd51a95f46af829015c1b2ad48820364bdd48): isolate the moving ratio before declaring a threshold.
- [Density floor via coefficient of variation](https://github.com/eliottcassidy2000/math/commit/0ecf1fe2d8508ade1aaa546255f3f88502b59aa1): the polynomial prefactor matters even with the same principal rate.
- Shannon's [moving zero curve](https://github.com/eliottcassidy2000/each-problem/commit/62e218aec3c274397d98be91d4ba100f15811ac1) separates matched leading competition from subleading physical stock; here the moving threshold is a real positive fugacity and its phase displacement is explicit.

The old archived e extremal claim is not used. Nor is the proximity of constants evidence for a proof of Collatz, Chan–Pak or any other open conjecture.
