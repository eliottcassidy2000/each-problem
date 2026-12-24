# The vertex-plus-triple count has no repeated triangular divisibility accident

Source: [March 14 S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a). Let a(n)=n+binom(n,3) and T(n)=n(n+1)/2. The recorded divisibility T(n)|a(n) at only n=1,5 is an all-order fact, not an extrapolation. Division with remainder gives

    a(n)/T(n) = (n−4)/3 + 2/(n+1).

Thus divisibility implies n+1|6, with candidate n=1,2,5; direct checks discard n=2. The same mechanism gives a small exact cut for every fixed m: for n≥1 and m≥2,

expand before canceling the n factor:
    
    m!·(n+binom(n,m))/n = m! + (n−1)(n−2)…(n−m+1).
    
At n≡−1 mod n+1 the residue is m! + (−1)^(m−1)m!, and triangular divisibility forces n+1 to divide twice this integer. This bounds every odd m by n+1≤4m!, while the even case genuinely needs a different read. For even m, the polynomial is already divisible by n+1 in Z[n], and the remaining quotient modulo m! is periodic. Hence the solution set for even m is a union of classes modulo m!, decided by a fixed polynomial, not a finite list. This is a finite-vs-periodic dichotomy supplied by the reflection root n=−1, not by asymptotic size. At m=2 all n work; at m=4 the ratio is (n²−7n+18)/12, so integrality requires n≡1 or 2 (mod 4) and n≡0 or 1 (mod 3).

Roots S86 integral reflection, S87 floor-free parity, S90 odd-degree simplex register. This is a small, literal version of the gluing distinction: zero residue at the reflected endpoint leaves a periodic congruence, a nonzero residue makes a finite divisibility search.
