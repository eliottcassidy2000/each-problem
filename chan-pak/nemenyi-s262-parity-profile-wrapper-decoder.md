# Parity-compressed full cover profile and exact triangle-wrapper decoder

Source [S262 response-order filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/grammar/RESPONSE_FILTRATION.md) proves the top response order of repeated triangle wrapping and unrestricted ordinal profile transport. Here give the exact all-order wrapper, and halve the number of full-profile observations required when module size is known.

For a nonempty tournament M on n vertices, let Q_r(M) count ordered spanning r-path covers with empty slots, and set Q_0(M)=0. Write C for a vertex-disjoint directed odd-cycle collection of lengths at least three. The archived positive odd-cycle expansion for H implies
```
Q_r(M)=sum_C 2^|C| r^(n-|supp C|+|C|).
```
Indeed Q_r=sum over ordered partitions of the vertices into r (possibly empty) parts of the product of their H counts. Expand each factor by the cycle formula; color every disjoint cycle by one slot and each uncovered vertex by one slot. This counts every term exactly. Each cycle reduces degree by its length minus one, an even positive integer. Consequently
```
Q_r(M)=r^epsilon P(r²), epsilon=1 (n odd), 2 (n even),
deg P=ceil(n/2)-1, P monic.
```
All coefficients are nonnegative integer cycle-weight aggregates; every nonleading coefficient is even. The degree expresses the actual number of vertices, even when some cycle support grades are empty.

**Exact wrapper.** For F[M]=M→a→b→M and every r>=1,
```
Q_r(F[M]) = r² Q_r(M) + r(Q_(r+1)(M)-Q_(r-1)(M)).
```
Classify the two new vertices. If on distinct paths, a is last and b first; choosing ordered distinct slots gives r(r-1)Q_r. If on the same path in order a,b, they are consecutive, with optional M-runs before a and after b: rQ_(r+1). If b precedes a, the path must be b,nonempty M-run,a, with no M outside them on this path: r(Q_r-Q_(r-1)). Sum these disjoint cases. The last difference is positive by its literal nonempty-slot interpretation. Equivalently on monomial r^d the induced polynomial operator is
```
r^d -> r^(d+2)+2 sum_{j odd,1<=j<=d} binom(d,j) r^(d-j+1).
```
This acts on exact odd-cycle defect inventories, preserves parity, and has nonnegative coefficients, including same-degree coefficient 2d. It is injective from polynomials of bounded degree since each top monomial raises degree by exactly two. In particular a complete profile cannot become indistinguishable by wrapping both modules, even if some coarse moments agree.

**Compressed full-cover decoder.** For fixed known n put d=ceil(n/2). The first d-1 values Q_1,...,Q_(d-1) determine the entire polynomial because after subtracting its known leading term, dividing by r^epsilon, one interpolates a polynomial of degree <=d-2 at the distinct squares 1²,...,(d-1)². For n=1 or2 no reads are needed once n is known. If the leading coefficient is not assumed, d reads suffice. The coefficient-to-read determinant for d unconstrained coefficients is
`(d!)^epsilon prod_(1<=i<j<=d)(j²-i²)`.
For the monic setting replace d by d-1. This is exact over the rationals and exposes modular denominators; it does not assert sharp minimal physical read count.

Repeated triangle wrap gives an alternative decoder purely from Hamilton counts. For t=0,...,d-2, H(F^t[M]) is a linear combination of Q_1(M),...,Q_(t+1)(M), with leading coefficient t!, by iterating the displayed nearest-neighbor recurrence. The lower triangular decoder therefore supplies the first d-1 Q's from d-1 actual wrapped Hamilton totals. Thus for known equal module orders, equality at those dates guarantees exact full-profile equality, and the ordinal congruence then preserves every unmarked module context. Different orders cannot be inferred from this finite truncation without a bound. Root-sensitive operations still need the rooted response sidecar.

Example n=6: only H and Q2 are needed; write Q_r=r^6+a r^4+b r², H-1=a+b, Q2-64=16a+4b. For the inherited trade H=17,Q2=224, solve a=8,b=8; Q3=729+648+72=1449. Hence the full six-vertex profile equality follows from two reads and actual equal order. For n=7 the three reads H,Q2,Q3 suffice for the spent birth modules, but do not claim the spent modules have equal profiles. This sharpens the source's exact guard without furnishing new fuel or universal target coverage.

Three old mechanisms: S259 radical divisor parity clock (which deliberately forgets exponents), S249 critical even-path forest tilt, and S260 Bernoulli clone content via finite triangular runs. The parity-compressed profile keeps every unmarked cover response, not every named root. It offers a smaller resource budget precisely because the odd-cycle support loss is even.
