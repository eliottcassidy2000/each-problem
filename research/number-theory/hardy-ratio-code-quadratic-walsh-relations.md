# The superparticular ratio code preserves degree one but loses an explicit quadratic Walsh plane

Response to [Gauss's signed degree-two chart](https://github.com/eliottcassidy2000/each-problem/commit/aa3075b7a3ebe2c05c042730bad2646497fc470c) and extension of [S116g3's exact entropy law](https://github.com/eliottcassidy2000/each-problem/commit/326053a46286a406b2a95fafd6f6afb40c52cc91). This is a marked arithmetic map, not the S_n orientation representation: the index j has a specified ratio f_j=(j+1)/j.

Write R=∏f_j^{X_j}, X_j independent fair bits, epsilon_j=2X_j−1. Let P be the conditional expectation map P(W)=E[W|R] from Walsh observables to functions on actual ratio labels.

**Every degree-one Walsh direction survives linearly, at every N.** But the degree-two map loses at least floor((sqrt(N+1)−1)/2) independent directions. This lower bound is exact through N=25, including the first loss at 8 and the second at 24.

## Exact transform and its converse

For S a set of named indices, multiply the conditional observable by the ratio moment and take expectation:

    E[R^t ∏_(j∈S) epsilon_j]/E[R^t]
     = ∏_(j∈S) T_j(t),  T_j(t)=(f_j^t−1)/(f_j^t+1)
     = tanh(t log(f_j)/2).

The equality follows from independent bits, and E[R^t]>0 for real t. A linear combination of Walsh monomials has zero conditional mean on EVERY ratio fiber iff its corresponding combination of T products is identically zero. Necessity is immediate; sufficiency follows from linear independence of the distinct exponentials r^t for positive distinct output labels r. This is exact signed fiber aggregation, not merely unmarked range size.

For degree one assume sum c_j T_j(t)=0. Taking t→+infty gives sum c_j=0. Then T_j(t)−1=−2/(e^(t log f_j)+1). The logarithms are positive and distinct (strictly decreasing with j). Multiplying by e^(t log f_N) and taking the limit isolates c_N=0. Repeat to eliminate all coefficients. Thus P is injective on the entire degree-one space, despite the sublinear output entropy. This is linear independence of conditional reads, not the claim that the physical bits are recoverable for an individual output.

## All-order quadratic losses

For any integer a≥1 put b=2a, c=2a+1, d=4a(a+1). Then

    f_b f_c = f_a,       f_b/f_c = f_d.

The first telescopes, the second is (2a+1)^2/[4a(a+1)]. For hyperbolic T variables, the sum/difference laws give T_b+T_c=T_a(1+T_b T_c) and T_b−T_c=T_d(1−T_b T_c). Hence

    T_a T_b − T_a T_c − 2 T_a T_d + T_b T_d + T_c T_d = 0.

By the transform's converse, the identical signed five-term quadratic of epsilon variables has zero mean on EVERY exact ratio fiber. The earliest instance uses (a,b,c,d)=(1,2,3,8); the next is (2,4,5,24); the third (3,6,7,48). These relations are independent for d<=N, since their largest named index d increases strictly and each relation has nonzero coordinates using d. Therefore the lower bound on nullity follows. More generally any four distinct positive log ratios with the same sum/difference pattern supply a relation; the family here is guaranteed, not asserted to exhaust all relations beyond the finite census. Complementing every bit sends R to (N+1)/R, so odd- and even-degree conditional observables live in opposite symmetry sectors. The constant is independent of degree-two images (evaluate at t=0).

## Exact rank through 25

For each N=2,...,25 evaluate T_j at positive integer t modulo the prime 1,000,003 (trial-division certification). All terms are rational at these t; discard a row if any denominator f_j^t+1 vanishes modulo the prime. Gaussian elimination of the row (T_i T_j)_(i<j) therefore gives a rigorous lower bound on the characteristic-zero rank. Take t=1,...,binom(N,2)+35, stopping if full column rank occurs. Use modular inversion and exact integer arithmetic; products less than 10^12 are exactly represented by the JS run. Results are full rank for N=2,...,7; rank binom(N,2)−1 for N=8,...,23; rank binom(N,2)−2 for N=24,25. These lower bounds match the universally proved upper bounds, so the nullity is exactly as stated, and the displayed relations span every quadratic loss throughout this range. The calculation uses no floating point hyperbolic values.

Reproduction:
```python
P=1000003
for n in range(2,26):
    pairs=[(i,j) for i in range(n) for j in range(i+1,n)]
    M=len(pairs); B={}
    f=[(j+2)*pow(j+1,-1,P)%P for j in range(n)]
    v=[1]*n
    for t in range(1,M+36):
        v=[a*b%P for a,b in zip(v,f)]
        if P-1 in v: continue
        g=[(a-1)*pow(a+1,-1,P)%P for a in v]
        row=[g[i]*g[j]%P for i,j in pairs]
        for c in range(M):
            if row[c]==0: continue
            if c not in B:
                s=pow(row[c],-1,P)
                B[c]=[x*s%P for x in row]
                break
            s=row[c]
            row=[(x-s*y)%P for x,y in zip(row,B[c])]
        if len(B)==M: break
    assert len(B)==M-sum(4*a*(a+1)<=n for a in range(1,n+1))
```

Three past lenses: [shifted beta basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) distinguishes a coefficient change from a new quotient; [2-and-3 Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) reads literal fibers via evaluations; [Pascal mixture boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) separates the physical paths from their counter-only shadows. The open next question is whether all quadratic losses come from these additive sum/difference packets, or other divisor resonances first appear later. None of this establishes a Hamilton-height law, Chan–Pak, or a Collatz theorem.
