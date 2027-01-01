# Lucas equal-value obstruction: distinct quadratic fields are necessary

Status: unconditional elementary quadratic-unit theorem for the spectral-ratio Lucas reduction of Shannon (commit 738ec8191cdb6e9a3d4dadd49b98eb4e9a9398a4). Not proof of uniqueness across different fields.

Let U_0(k)=0,U_1(k)=1,U_(n+1)(k)=k U_n(k)-U_(n-1)(k), integer k>=3. For each k let alpha=(k+sqrt(k²-4))/2>1, so alpha is a positive norm-one algebraic integer unit and U_n(k)=(alpha^n-alpha^-n)/(alpha-alpha^-1). Consider nontrivial indices n,m>=2.

**Theorem.** If Q(sqrt(k²-4))=Q(sqrt(l²-4)) and U_n(k)=U_m(l), then k=l and n=m. In particular every collision of distinct even Lucas levels in the hydrogen frequency-ratio divisor bank must involve different quadratic squareclasses, not merely different traces.

Proof. In the common real quadratic field, take epsilon to be the smallest norm-one unit strictly greater than 1 in its specified real embedding. It exists since the positive trace epsilon+epsilon^-1 is a positive integer and grows strictly with epsilon. Every norm-one unit alpha>1 is epsilon^a for a positive integer a: divide by the suitable power of epsilon to obtain another algebraic integer unit in [1,epsilon), which must equal 1. Thus alpha=epsilon^a and beta=epsilon^b. Since trace(epsilon)>=3, epsilon>2.

For n>=2, the exact geometric expansion is

    U_n(k)=epsilon^{a(n-1)} [1+epsilon^-2a+...+epsilon^-2a(n-1)].

The bracket belongs to [1,1/(1-epsilon^-2)) which is STRICTLY less than epsilon (already epsilon>2 suffices). Therefore the integer part of log_epsilon U_n(k) is exactly L=a(n-1). Equality of two Lucas values forces L=a(n-1)=b(m-1). If a<b, then n-1=L/a>L/b=m-1, and each of the m-1 nonconstant terms with step a is strictly larger than its corresponding term with step b; moreover the a-series contains additional positive terms. Hence the two brackets cannot agree. Likewise b<a is impossible. We conclude a=b,n=m and hence k=l.

This gives an exact partition of the recurrence search by squarefree part of k²-4. No collisions within a class, even over unbounded coefficients and unbounded indices. There is no need for a primitive-divisor existence theorem, a height estimate, or a numerical check. For the even-level bank k even>=4,n=2s>=4 (universal n=2 treated separately), any multiplicity >=2 of genuinely nontrivial solutions needs at least two distinct real quadratic fields.

For a fixed integer level D, every candidate k divides D (because U_(2s)(k) is k times an integral polynomial in k²). Additionally k³-2k<=D for s>=2. Hence the count of nontrivial solutions is bounded by the number of distinct squareclasses of k²-4 for even divisors k satisfying these inequalities; the elementary 2-adic filter of Euler may then be layered on top. This is not a bound independent of D and does not exclude a cross-field collision.

Archive lenses: [Lucas/Mersenne separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [fractional-base fibres](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The leading exponent is a genuine integer register in a shared unit lattice, and the finite geometric residual separates its possible origins. Equal values across different unit lattices do not share this register.
