# Exact asymptotic rank law for finite seed banks under fixed cyclic caps

Status: proved using Matveev's logarithmic-form bound, plus elementary tournament composition and affine-semigroup counting. The all-odd Chan–Pak conjecture remains open. This extends [S215's fixed-cap compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md) from an expression for H to an asymptotically exact inverse count. No priority claim.

Fix nonempty caps A,C and a finite bank of nonempty physical tournament seeds D₁,…,D_b. In S215's notation choose any nonempty ordinal seed word, and write x_i≥0 for multiplicity of seed i. The physical cyclic substitution is strong and its count is

    h(x)=Σ_(j in J) β_j P_j(x),
    P_j(x)=Π_i Q_Di(j)^x_i,

where J consists of the indices with β_j≠0 (a finite nonempty set). Let j_* = max J = min(|A|,|C|)+1. The leading β_(j_*) is strictly positive: it is c_(j_*) in the positive path-cover basis, and a cap cover of length j_*−1 on each cap exists (split any Hamilton path). For each seed Q_D(j) increases strictly on the positive integer j: its nonnegative binomial coefficients include F_D(1)>0. In particular j_*≥2, Q_D(j_*)≥2. 

Form the integer valuation matrix M, whose column i contains v_p(Q_Di(j)) for all active j∈J and all primes p dividing any active evaluation. Zeros are retained. Let r=rank_Q M, Λ=M Z^b, and K=M R_{≥0}^b (the closed nonnegative cone). Define linear field λ on the valuation space by

    λ(y)=Σ_p y_(j_*,p) log p.

Use Lebesgue volume in the real span of Λ normalized to give a fundamental lattice cell volume 1. Then the number of **distinct** h(x)≤X has exact asymptotic

    N(X)=vol_Λ({y∈K: λ(y)≤1})(log X)^r
          + O((log X)^(r−1)).

All constants refer to the fixed physical caps/seed bank. Moreover for every sufficiently large h, the single integer h uniquely determines the whole active register tuple (P_j)_j, not merely the largest mode. Equivalently two sufficiently large word values agree iff their active valuation points Mx agree. It need not recover the original word order, individual multiplicities in the kernel of M, omitted modes, or the tournament isomorphism class.

## 1. Positive height and dominant mode

Put ℓ=Σ_i x_i. For every j'<j, the fixed finite bank gives Q_Di(j')/Q_Di(j)≤ρ<1 uniformly on all seeds and all distinct positive active indices. Therefore P_j'(x)/P_j(x)≤ρ^ℓ. Consequently

    h(x)=β_(j_*) P_(j_*)(x)(1+O(ρ^ℓ)),
    log h(x)=λ(Mx)+O(1).

Since each leading base lies between two fixed integers at least 2, h grows exponentially in ℓ, uniformly. In particular if h(x)=h(x') is large then ℓ and ℓ' are both large and comparable (within constants depending only on the bank). This is also why the cap coefficients may have negative signs without making the height estimate ambiguous.

## 2. A single integer separates the active registers

We use the following standard consequence of [Matveev, *An explicit lower bound for a homogeneous rational linear form in the logarithms of algebraic numbers. II*](https://doi.org/10.1070/IM2000v064n06ABEH000314), 2000. For a fixed finite prime set, nonzero linear forms Σ_p a_p log p with integer |a_p|≤B are bounded below in magnitude by B^(-C) for an effectively computable C (allow an adjusted positive constant for small B). We invoke the theorem, not reprove it. This is exactly the needed effective separation of unequal smooth integer ratios.

Suppose h(x)=h(x') with unequal active tuples. Let j be the largest active index where P_j(x)≠P_j(x'). All higher modes cancel exactly. The difference of the j-th terms is compensated only by strictly lower modes, so

    |P_j(x)−P_j(x')| ≤ C₁ ρ^min(ℓ,ℓ') [P_j(x)+P_j(x')].

If j is the smallest active index this is already impossible (the lower sum is empty). Otherwise for sufficiently large ℓ,ℓ' this yields
    0<|log(P_j(x)/P_j(x'))| ≤ C₂ ρ^min(ℓ,ℓ').
The logarithm is a linear form in the fixed primes with integer valuation differences O(ℓ+ℓ'), so Matveev gives the lower bound (ℓ+ℓ')^(-C₃). Comparability of ℓ,ℓ' makes the exponentially small upper bound incompatible for large height. This proves eventual injectivity on the active tuple, with effective threshold. Conversely matching tuples give matching h exactly, by the compiler. No primality or generic independence hypothesis on the Q-values is required.

## 3. Count the *image* lattice, not merely the exponent vectors

Let S=M N^b be the additive affine semigroup of reachable valuation points. It is contained in K∩Λ. There exists s₀∈S such that

    s₀+(K∩Λ) ⊆ S.

Here is an elementary conductor argument. For y∈K∩Λ choose a nonnegative real coefficient expression in the columns; floor each coefficient. The result is a point of S plus a remainder f lying in the bounded parallelepiped of sums of columns with coefficients in [0,1]. Since f∈Λ, only finitely many such remainders exist. Each has an expression f=s_f−t_f with s_f,t_f∈S, by the definition of Λ. Set s₀=Σ_f t_f; then f+s₀∈S for every possible remainder, so s₀+y∈S. This proves the inclusion without assuming semigroup normality.

The cross-section λ≤1 is compact and has positive r-dimensional volume in the span: each generator has λ>0. Standard lattice-cell counting in a fixed polytope gives the lattice point count through λ≤L as vol_Λ(K∩{λ≤1}) L^r+O(L^(r−1)). For clarity, all complete fundamental cells give the volume exactly; boundary-intersecting cells lie in a bounded-thickness neighborhood of finitely many scaled facets, whose volume is O(L^(r−1)). The rational cone has finitely many facets; λ may have irrational coefficients and the argument still applies. Sandwich S between K∩Λ and its fixed translate s₀+(K∩Λ) to get the same leading count and error term for S.

By Section 1 replacing λ≤log X by h≤X changes only O((log X)^(r−1)) possible points. By Section 2 the h map has only finitely many exceptional collisions on S. Excluding the empty word changes at most one count. The asserted asymptotic follows.

This identifies the exact effective dimension of the fixed-cap family. A finite seed bank cannot yield cofinite odd H by this operation, even if seeds are placed in arbitrarily long and complicated orders. Unlike a crude O((log X)^b) argument, the valuation rank tells whether extra seeds actually add new asymptotic directions.

## 4. Literal S215 example: the two-seed 100/11 chart

Take singleton caps and two seeds TT₁ and the S215 five-vertex D with H=11,Q_D(2)=100. Then h(a,b)=2^a100^b+11^b, a,b≥0, a+b>0, with physical order a+5b+2. The two valuation columns are independent (prime 5 in the leading register distinguishes b). Thus r=2 and exponent coordinates are already normalized lattice coordinates. The height cut is a log 2+b log 100≤log X, so the triangle area gives

    N(X) = (log X)^2/(2 log 2 log 100)+O(log X).

The integer sweep a,b∈{0,…,40}, not both zero, produces 1,680 distinct values, with zero collisions. This finite control does **not** assert global collision-freeness below the effective threshold from Matveev. A third seed TT₂ does not increase rank: Q_TT₂(j)=j², so its valuation column is twice the singleton column at every active mode. This is an exact example of a seemingly richer bank adding no new asymptotic dimension.

## 5. Cross-session connections

- [Oracle S20 adelic gap-debt](https://github.com/eliottcassidy2000/math/commit/f068cbcfb08c0b2835e77b951a29aadeb224d47a): keep prime-specific valuation coordinates as the state. Here valuation columns are the exact finite bank, and the cone's translated saturation is a literal integral gluing repair.
- [Codex S263 De Moivre/Jacobi/crystallographic fold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43323): the lower-dimensional quotient is proved complete only for the stated observation; we exhibit asymptotic injectivity on the active tuple, not on the entire graph.
- [S144 Jacobian/ETH/MRB](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S144.md): distinguish generic degree/fiber data from full equivalence and keep asymptotic invisible terms. In this fixed finite-prime model logarithmic-form separation prevents the exponentially small lower modes from impersonating a genuine change of dominant eigenmode.
- [Abel's cyclotomic rigidity](https://github.com/eliottcassidy2000/each-problem/commit/15ff64e7824fae158baca2c1b3733aae5b2a3130): exact arithmetic separation matters more than near phases. Here a Baker bound allows an effective inverse rather than numerical dominant-mode identification.

The load-bearing restriction is that caps and the seed set are FIXED. A growing prime alphabet or moving caps makes the logarithmic-form constant/rank vary. Such growing, actual graph families remain plausible construction routes; no impossibility for them or for Chan–Pak is inferred.
