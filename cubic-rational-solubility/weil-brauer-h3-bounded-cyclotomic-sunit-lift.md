# Primitive-recursive constant-cochain lift for cubic Brauer classes (the Kresch–Tschinkel H^3 gate)

2026-12-30. This is a new resource bound for a specific step of the classical effective Brauer–Manin algorithm, not a global rational-point height bound.

## Statement

Given a finite Galois number field K/Q, presented explicitly, and a finite three-cocycle κ with values in K*, a single explicitly bounded cyclotomic extension L/K suffices to make its inflated cocycle a coboundary. Moreover a *specific bounded S-unit register* suffices to solve that coboundary equation, without an unbounded enlargement search or an effective Chebotarev prime search. This upgrades the constant-cochain stage of Kresch–Tschinkel, *Effectivity of Brauer–Manin obstructions*, Proposition 6.3 (https://math.nyu.edu/~tschinke/papers/yuri/08br/br.pdf), to a uniform primitive-recursive compiler over Q once ordinary bounded number-field/S-unit arithmetic is available. The paper's subsequent geometric chart and local evaluation stages have not all been compiled here.

## 1. One cyclotomic conductor with an elementary prime cap

Write n=[K:Q]. If n=1 group cohomology vanishes and the finite cochain equation is trivial. Otherwise let B≥2 be an integer multiple of n and |disc K|. Choose any prime q of Φ_n(B). This integer is >1; since Φ_n(0)=1 for n>1, q∤B, hence q∤n disc K. The factorization of X^n−1 is separable in characteristic q, so B mod q has order exactly n. Thus q≡1 mod n, and

 q ≤ Φ_n(B) ≤ (B+1)^n.

All operations including trial factorization are bounded primitive-recursively; no prime-in-progression oracle is needed.

Put L=K Q(ζ_q). The cyclotomic extension is totally ramified at q, whereas K is unramified there. Every nontrivial subfield of Q(ζ_q) is ramified at q, so K and Q(ζ_q) are linearly disjoint. Thus H=Gal(L/Q) is Gal(K/Q)×C_(q−1), and its exponent divides q−1. At q every local degree of L/Q is divisible by q−1. By the exact inflation result used in the proof of Kresch–Tschinkel Proposition 6.3 (the global class formation calculation in Artin–Tate §7.4), the inflation of H^3(Gal(K/Q),K*) to H^3(H,L*) vanishes for this cyclotomic extension. In particular some L*-valued 2-cochain b has δb=inf κ. We will not search for b.

## 2. A fixed S is sufficient

Let S0 be a finite rational prime set containing q, all primes ramified in L, and all primes beneath the supports of the finitely many κ values. Enlarge it by all rational primes beneath the prime ideals up to the Minkowski class-group bound for L. Thus the S-class group of L is trivial, and S is Galois stable (we identify it also with all primes of L above these rational primes).

Claim: the equation δb=inf κ has a solution in the S-unit group O_(L,S)^*.

Here is the argument, which is useful precisely because b may initially involve arbitrary unknown primes. Write D=⊕_(w outside S) Z[w]; normalized valuations give an H-equivariant map v:L*→D, surjective since the S-class group vanishes. The tuple v(b) is a 2-cocycle because v(κ)=0. Split D into a direct sum of permutation modules, one per rational prime p outside S. Such primes are unramified in L and their decomposition groups D_p are cyclic of order f_p. By Shapiro the p-component of [v(b)] corresponds to an element of H²(D_p,Z)= (1/f_p)Z/Z. Under unramified local class field theory it is the invariant of the corresponding relative Brauer class (the valuation map on H² for an unramified local extension is an isomorphism). Denote this invariant by r_p; choose the consistent usual Frobenius convention. Only finitely many r_p are nonzero because b is one finite tuple.

All f_p divide the exponent q−1 of H, so r_p∈(1/(q−1))Z/Z. Assign at the auxiliary prime q the invariant r_q=−Σ_(p outside S)r_p, and at all other places zero. Brauer–Hasse–Noether gives a global Brauer class A over Q with precisely these invariants. Its restriction to L is zero: at p outside S each local degree is f_p, at q every degree is divisible by q−1, and all remaining invariants are zero. Hence A is represented by a relative 2-cocycle c with values in L* for H. Its image under v agrees with [v(b)] in H²(H,D), component for component (this is the same local valuation/Shapiro identification used above).

Therefore v(b/c) is a 2-coboundary δt for a 1-cochain t in D. Surjectivity of v allows a lift a of t to L* pointwise. The new cochain b'=b/(c δa) has all valuations outside S equal to zero and δb'=inf κ. This proves the claim without finding b, A, c or a. It uses the same one cyclotomic prime both to kill the class in H³ and to balance all unknown outside-prime H² residues. The compensation works because every possible unramified local degree divides q−1, not because the unknown support was finite with a known height.

## 3. Actual bounded solver

Compute the finite S-unit presentation (free lattice and finite roots of unity) and its H-action by exact number-field arithmetic. A primitive-recursive S-unit basis and coordinate compiler was independently given at https://github.com/eliottcassidy2000/each-problem/commit/b7e2d56043643e1fd05bdee36925322db41f9e4a and its finite Smith-pigeonhole variant https://github.com/eliottcassidy2000/each-problem/commit/9d17a8f4d4f9e13f0fd3890e96865412bad857ec. In this finite presentation the cochain equation is a literal integer linear system plus congruences for torsion coordinates. Use unimodular Smith elimination to solve it; §2 proves consistency. Every cochain value is then an explicit finite product of the computed generators raised to the integral exponents found by linear algebra. No unbounded search for a suitable unit, extra prime, or extension is required. The arithmetic size may be huge but all bounds are PR in the supplied field and κ encoding.

For a smooth cubic surface, compute the 27-line field and named Picard cocycles by the fixed-format finite methods already audited. Lift the Picard one-cocycle to 27-line divisors; take its connecting coboundary. The integral tritangent-plane difference kernel (https://github.com/eliottcassidy2000/each-problem/commit/fdad164a787398a3923f14f56dbf8ade544a9d17) writes each principal relation as a product of plane section ratios. Their multiplicative coboundary is precisely the κ of KT Step 3. The present method supplies the correcting constant two-cochain over the bounded L, hence an actual rational-function-valued Brauer cocycle on the complement of the marked lines. This step is unconditional. A full conditional PR decision from the Colliot-Thélène–Sansuc conjecture would additionally require a PR implementation of chart gluing and exact local invariant image evaluation for all primes. Those remaining tasks, and the positive global seed / IΣ1 proof, are not claimed here.
