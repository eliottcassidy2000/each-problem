# Exact valuation grading by arity, and Collatz's one-step same-address census

Archive [kind-pasteur June 11 S1](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c), actual session letter/results. THM-469 explains the binary Schur seam: valuation levels are sum-free for p=2 but not odd p. T778 conjectured an arity-dependent shift. We give a complete elementary classification for positive weighted arities, arbitrary digit precision, and an exact corresponding accelerated Collatz address result. This is a statement about additive classes and actual Collatz one-step transitions, not a SAT/UNSAT proof of the finite Specker games or general Collatz.

Let p be prime, e≥0, and V_e={x>0: v_p(x)=e}. For r≥1 and a unit modulo p^r define
  C_{e,a,r}={x>0: v_p(x)=e, x/p^e≡a mod p^r}.
Call a set k-sum-free if no k positive members x_1,...,x_k have their sum also in the set, k≥2. The conclusions are unchanged even if all k inputs and output are required distinct.

**Bare-level theorem.** V_e is k-sum-free iff p=2 and k is even.
Proof: reduce by p^e. For p2, all units are odd and sum parity is k mod2. Thus even k is forbidden and odd k is realized. For odd p, take every unit digit 1 if p∤k, and otherwise take all 1 except the last digit 2. The total is a nonzero residue. Choose distinct positive representatives of these same digits by adding multiples of p; the sum is larger than each. QED.

**Refined-level theorem.** C_{e,a,r} is k-sum-free iff p^r does not divide k−1.
Proof: all k inputs share unit prefix a, so their summed unit value is congruent to ka; the required prefix a is possible iff (k−1)a≡0 mod p^r, equivalent to p^r | k−1. When possible choose x_i=p^e(a+p^r i) for i=1,...,k (a least positive representative). They are distinct and the sum is a strictly larger positive member. QED.

The least positive refinement depth needed is therefore r=v_p(k−1)+1; for a finite set of arities take 1+max v_p(k−1), unless the bare depth zero already works (exactly p2 and all arities even). Specifically k3 does NOT make bare p3 valuations sum-free: 1+1+2=4 are units mod3, and distinct representatives can be chosen. Instead a single leading ternary digit works, whereas binary requires TWO digits (3−1=2). This isolates which register changes with arity rather than attributing the change to a branching-factor coincidence.

**Weighted/affine theorem.** For positive integer coefficients c_i with total A≥2, the bare class V_e forbids Σc_i x_i=y within the class iff A even for p2, or iff every c_i divisible by p for odd p. For odd p if at least one coefficient is a unit, vary its input through the at least two available unit digits; the weighted sum takes distinct values and at least one is nonzero. The other direction and p2 case follow by reduction modulo p.

For the more general equation Σc_i x_i+b=y (integer b), the fixed refined class C_{e,a,r} permits a solution if and only if p^e | b and
  (A−1)a + b/p^e ≡0 mod p^r.
Necessity is ordinary reduction. Sufficiency: choose the inputs distinct and arbitrarily large in the stated class, in a bounded-width interval near a large common value (e.g. consecutively spaced by p^{e+r}); the output from the equation is positive, greater than all inputs since A≥2, and has the prescribed residue and valuation. Thus exact, not just an obstruction. The b=0 version recovers minimal positive precision v_p(A−1)+1. This is an explicit arity and coefficient-sum law.

## Collatz exact lifted address result

Let x be odd positive, k=v₂(3x+1)≥1, y=(3x+1)/2^k the next odd state. For fixed k and a precision r≥1, an odd residue class u modulo 2^r can contain both x and y if and only if
  (2^k−3)u ≡ 1 (mod 2^r).
Necessity follows from the defining affine equation. The coefficient is odd, so there is exactly one such residue u for each (k,r). For sufficiency and arbitrarily positive realizations, choose
  x ≡ 3^{-1}(2^k u−1) (mod 2^{r+k})
and take arbitrarily large positive representatives. Reduction mod2^r gives x≡u by the assumed equation; y is an integer congruent to u modulo 2^r and odd, so the accelerated valuation is exactly k. Both states have the same prefix.

Now range over every possible k≥1. The residues 2^k−3 modulo 2^r are distinct for k=1,...,r−1, and constant for k≥r. Taking odd modular inverses is a bijection. Therefore exactly r of the 2^{r−1} odd residue classes admit any physical one-step return to the same residue class; the other 2^{r−1}−r classes cannot have one, regardless of the odd-step exponent. The exact fraction is
  r / 2^{r−1}.
For r=4 only four of eight classes can do this; for r=16 only sixteen of 32,768. Each permitted class has arbitrarily large physical witnesses, not merely formal residue compatibility. This enumerates same-class one-step transitions, NOT all multi-step returns, and no conclusion about global termination follows. Different class transitions may form cycles or chains; a deterministic decreasing rank remains to be constructed.

**Replay.** Exact modular inverses for r1..16, k=1..r+6; construct representative x above, add modulus to assure positive value, compute y exactly and assert x mod2^r=y mod2^r=u and y odd. 232 exact checks; distinct class counts exactly r in each row, and the algebra proves the unbounded-k tail. Independent review of additive, weighted/affine and Collatz criteria, including distinct witnesses.

Three archive connections: [sum-free grading and algebra wall](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). This concretely connects the user's 2→3 arity question to the finite address constraints needed for Collatz, without inferring well-foundedness from a low density of self-returns.

Transfer receipt pass2182 index1918/raw1919, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/fab4060ee2b8529d1b792ed34d2cb6717a61bb87. Atlas deferred.
