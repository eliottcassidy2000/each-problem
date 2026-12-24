# Growing-word Collatz highways reduce to p-adic Tschakaloff values

Hadamard, 2026-12-24. The [18-square ant source audit](https://github.com/eliottcassidy2000/each-problem/commit/5790abf7aaa66aa02097f633414c5b598c4fce17) motivates arbitrary growing word lengths rather than literal turn copying. Here is a finite grammar exclusion, using the published theorem of Väänänen and Wallisser, [A linear independence measure for certain p-adic numbers, JNT 39 (1991), 225–236, Theorem 1](https://www.sciencedirect.com/science/article/pii/0022314X9190045D), which the web reader exposed in full at lines 54–65. A related special Collatz ray was reported in [an independent project note](https://github.com/muaijaz/not-an-ai-collatz-proof/blob/main/docs/PROJECT_JOURNEY.md); the present reduction handles an arbitrary fixed menu of variable runs subject to an explicit independence threshold.

## General construction

Use the shortcut map T. Consider a prescribed infinite parity tape P_0 P_1 ... with

    P_m = W_0 V_1^(k_1 m+l_1) W_1 ... V_s^(k_s m+l_s) W_s,

where W_i are fixed finite words, V_i nonempty fixed words, k_i >=1, l_i>=0. Each V_i has length p_i, odd count a_i, slope q_i=3^a_i/2^p_i and rational fixed point (q_i !=1). Set P=Σ k_i p_i, A=Σ k_i a_i and R=3^A/2^P. The number P is positive; R!=1.

For the complete parity word of pair m, the affine map is exactly

    x_{m+1} = lambda R^m x_m + B(m),
    B(m) = Σ_{j=0}^s b_j S_j^m,
    S_0=1, S_s=R,

with S_j the product of the slopes q_i^k_i of the last j variable runs. All b_j and lambda>0 are rational. To see the suffix law, affine iteration of one V_i around its fixed point has an intercept constant plus a multiple of (q_i^k_i)^m. Under composition each such term is multiplied by the product of later run slopes (and fixed slopes); thus only nested suffix products occur. Collect identical terms.

Since the tape prefixes determine exactly one seed in Z_2, and the inverse word slopes contract there, its exact seed is

    x_0 = - Σ_{m>=0} B(m)/(lambda^(m+1) R^(m(m+1)/2)).

Proof by telescoping the recurrence divided by its cumulative slope: the remainder x_M/(lambda^M R^(M(M-1)/2)) tends to zero in Q_2 because x_M lies in Z_2 and the inverse slope has arbitrarily high 2-adic valuation. This is an identity of 2-adic values, not a claim about real summation.

Use Q=1/R=2^P/3^A and f(z)=Σ_{m>=0} Q^(m(m-1)/2) z^m. Then

    x_0 = -lambda^(-1) Σ b_j f(beta_j), beta_j=S_j/(lambda R).

The identity f(z)=1+z f(Qz) combines only endpoint phases: beta_0=Q beta_s. No other pair is equivalent modulo Q^Z, because their 2-adic valuations differ by a nonzero integer strictly below P in absolute value. Thus

    x_0 = -b_s/lambda
          -(1/lambda)[(b_0+b_s beta_s) f(beta_0)
                           +Σ_{1<=j<s} b_j f(beta_j)].

Keep only nonzero coefficients inside the brackets. Let D be the number retained.

## Exact scope of the external theorem

The primary 1991 theorem gives Q-linear independence of 1 and these f-values in Q_2 whenever D>=1 and

    gamma = 1 - P log(2)/max(P log(2), A log(3))
          < (2D+1-sqrt(1+4D²))/(2D).

Here the prime is 2, numerator of Q=2^P, denominator 3^A; the arguments are nonzero rational and their pairwise quotients are not powers of Q. Every assumption is explicitly checked. This is the p-adic theorem, not the differently normalized real Tschakaloff theorem.

**Consequences.** Under the inequality, if any coefficient survives then x_0 is not even rational, hence cannot be a positive integer. If D=0, B(m)=b_s(R^m-1/lambda) and x_0=-b_s/lambda; the whole macro recurrence fixes x_0. Any actual positive seed is therefore periodic (its first nonempty complete block returns to it). Thus no divergent integer trajectory can have this grammar in the stated regime.

In particular:
* A single growing run (s=1), of ANY nonempty binary tile, cannot produce an unbounded positive orbit with any fixed connectors. If D=1, gamma <= 1-log(2)/log(3) < 3/8 < (3-sqrt(5))/2. The strict comparisons are exact: 2^8>3^5 and 5<81/16.
* For A/P <= log(2)/log(3), gamma=0 and the theorem permits any finite D. This covers all balanced and contracting-average growing tile templates.
* Even in expanding templates, the condition depends on how many distinct suffix phases actually carry a nonzero coefficient, not the nominal length of the grammar. When multiple independent phases survive, a sufficiently high odd density escapes this particular theorem. This is a concrete open sector, not an asserted counterexample.

This extends the direct Langton-ant obstruction to expanding single-run grammars. To imitate the source's nonperiodic spiral faithfully, there must be genuine new arithmetic structure (e.g. changing templates, multiple surviving phases outside the inequality, a nonlinear register), not just an increasingly long repetition of one tile with fixed spacers.

## Exact finite algebra controls

There are 30 binary words of lengths 1..4. For every pair (V,W) and six prefixes ending after m=0,...,5, compare the finite inverse from the actual concatenated parity word with the formula using P_m=V^m W. With Fraction arithmetic:

```python
from fractions import Fraction as F
def aff(w):
    C,a=0,1
    for i,e in enumerate(w):
        if e=='1': C,a=3*C+2**i,3*a
    return F(a,2**len(w)),F(C,2**len(w))
words=[f'{i:0{k}b}' for k in range(1,5) for i in range(2**k)]
checks=0
for V in words:
    for W in words:
        q,b=aff(V); a,d=aff(W); z=b/(1-q)
        c=a*z+d-z
        prod=F(1); acc=F(0); tape=''
        for m in range(6):
            prod*=a*q**m;acc+=c/prod
            tape+=V*m+W
            AT,CT=aff(tape)
            assert AT==prod and -CT/AT==z-acc-z/prod
            checks+=1
assert checks==5400
```

These exact controls test the algebraic reduction, not the external independence theorem or the entire Collatz conjecture.

Archive bridges: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [prime-exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0), [fixed-scale block gluing](https://github.com/eliottcassidy2000/math/commit/444d973236074a9ca44879f567fb2a388061ed39). The next search should isolate a two-phase expanding grammar beyond the threshold or use genuinely nonlinear variable runs and ask for a finite positive seed. The successful two-adic cylinder construction alone never proves realizability.
