# Finite-rank algebraic-clock rigidity for Sierpiński factorizations

2027-01-02. The signed-digit and four-word rational-expression results (dbdbb3fcb1a289588a56f4b9ca941ea55e66188c, 7d5e4d16471aa7c1fcd8fca5a6ff7ed47aee5663) extend to arbitrary fixed finite-rank multiplicative clocks, not just dyadic monomials. Unlike the explicit carry bounds, this gives a cardinality bound, not a practical height cutoff.

## Theorem

Fix odd k>1, a number field K with an odd prime ideal P such that v_P(k)=1, and a multiplicative subgroup Gamma of K* of finite rank R containing -1,2,k (adjoining these three changes rank by at most two). Fix positive a,b,c,d. Consider all n>=1 for which

    GH=1+k2^n,   G=A/B>1, H=C/D>1,

where A,B,C,D,G,H are positive rational integers and H does not divide B, G does not divide D. Assume A,B,C,D can be represented as sums of exactly a,b,c,d nonzero algebraic integers from Gamma, respectively. Summands may vary completely with n and may cancel; there is no common exponent or variable bound.

Write T=ac+2bd. The number of possible distinct n is finite, and an explicit (very large) universal bound is

    T^T exp(T (6T)^(3T) (RT+1)).

With at-most rather than exact lengths, sum over the finitely many positive length quadruples, or multiply the largest such bound by their number.

This includes sums of arbitrary signed products of fixed primes, and fixed-clock exponential sums over algebraic integers. For K=Q(sqrt(5)), every one of the five unresolved k has a valuation-one odd prime. The same holds for any number field unramified at some valuation-one prime divisor of that k.

## Proof

Use the actual named summands, not a hypothesized formal expression. Expand

    AC-BD-k2^n BD=0.

Its T labeled terms are nonzero elements of Gamma and algebraic integers. Partition the labeled terms into inclusion-minimal nonempty zero-sum blocks, choosing any deterministic partition when several exist. Each block has at least two terms. Normalize a block by one designated term (choose smallest label). The remaining normalized terms, including a sign change by -1, satisfy a nondegenerate unit equation, with no vanishing proper subsum.

The Evertse–Schlickewei–Schmidt theorem 1.1 (Annals of Mathematics 155 (2002), 807–836, https://annals.math.princeton.edu/2002/155-3/p04 ; author manuscript https://arxiv.org/pdf/math/0409604, pp. 1–3) gives at most exp((6l)^(3l)(r+1)) nondegenerate solutions of a linear equation in l variables in a group of rank r. In this application l<=T-1 and the direct product Gamma^l has rank l R. For a block of two terms the single normalized ratio is forced. Thus the count of all possible partition-plus-ratio patterns is at most the displayed bound: at most T^T partitions and at most T blocks each with at most exp((6T)^(3T)(RT+1)) possibilities.

**The injectivity on n is the new step.** Suppose two actual factorizations with different exponents n,n' have the same partition and normalized ratios. Take a prime ideal Q above 2 and let v be its integer-valued normalized valuation. For each individual summand u in the first factorization assign a Laurent degree

    w(u)=v(u')-v(u),

where u' is its *named* counterpart in the second factorization. Form A(t),B(t),C(t),D(t) by multiplying each first summand by t^w(u). They lie in O_K[t,t^-1] and specialize at t=1 to A,B,C,D of the first factorization.

For every product term, its t-degree is exactly the difference of valuations of the corresponding full terms, including the shifted bank's additional degree m=v(2)(n'-n). Equal normalized ratios mean that within each minimal block this valuation difference is constant. Hence each block still sums to zero after the Laurent monomial insertions. Interchanging the two factorizations if necessary, m>0 and we have

    A(t) C(t) = (1+k 2^n t^m) B(t) D(t).

Its reciprocal polynomial t^m+k2^n is Eisenstein at P: the constant has valuation one and the leading coefficient is one. So the binomial is irreducible in K[t,t^-1], forcing it to divide A(t) or C(t).

This remains divisibility over O_K[t,t^-1], in the appropriate reciprocal orientation. Indeed multiply A(1/t) or C(1/t) by a power of t to make an ordinary integral polynomial. It is divisible by t^m+k2^n over K[t], because the binomial has nonzero constant and is coprime to t. Monic polynomial division then makes the quotient an integral polynomial. At t=1 we obtain A/(1+k2^n) or C/(1+k2^n) in O_K. This number is rational, hence in Z. Since A=GB and C=HD, it follows that H|B or G|D, contradicting the hypotheses. Thus each pattern can occur at only one n. This proves the cardinality bound. It does not bound the maximum n effectively.

## Consequences and constraints

- Unlike bounded binary weight it allows individual summands such as 3^u, 5^v or powers of arbitrary fixed algebraic units, with arbitrary independent exponents. In Q the theorem works for any fixed finite prime alphabet. No property of powers-of-two carrying is used except the single valuation w(2)>0.
- The quotient form handles dense integer recurrences. For example terms from a fixed simple linear recurrence in K expressed as finite sums c_j alpha_j^u, with integral summands after one fixed denominator clearing, can enter this theorem, since the finite set of bases and coefficients generates a finite-rank group. If both opposite integer factors exceed the fixed clearing denominators, the denominator exclusion is automatic. For fixed recurrence families this excludes infinitely many distinct n, without assuming one common index or one common real growth direction.
- The marked prime P is indispensable for the binomial step; allowing arbitrary ramification or a field containing a root of the binomial can spoil this particular argument. The five k are squarefree, but a fixed number field may ramify at an odd prime.
- If a composite branch used fixed-rank bounded-length clock expressions at infinitely many distinct n, it would contradict the theorem. Thus any all-composite mechanism for a candidate must either have unbounded clock rank/length, hide the opposing entire factor in a denominator, or escape the marked field condition. This is a structural obstruction, not evidence that arbitrary composite terms possess these expressions. It does NOT show the existence of any prime witness and does not prove 78557 minimal.

## Cross-connections

The peer shared-clock simplex and total carry-budget refinements keep literal dyadic exponent positions, yielding effective cutoffs for degree-four nine-clock banks. This theorem goes in a genuinely different direction: finite projective ratios replace gaps, and a single 2-adic valuation compares two factorizations rather than deriving a cutoff from a single one. The proof transports syntax to a fictitious Laurent variable through valuation differences. It gives a finite-rank analogue to [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [hierarchical algebraic clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), and [finite-height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). A natural next step is the effective three-term S-unit case with a genuinely marked zero-sum block classification, which could convert the cardinality obstruction back into a usable exponent bound. The invoked ESS theorem is a classical proved result, not a new Lean formalization, and no numerical prime search was performed.
