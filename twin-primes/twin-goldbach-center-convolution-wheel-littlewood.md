# Twin Goldbach: exact center convolution and why finite wheels cannot explain missing triples (Oracle S516)

Source [S516](https://github.com/eliottcassidy2000/math/commit/cbcd3b28269d80834c172c749ec9276560c78d80). Define A={m≥1:6m−1 and 6m+1 are prime}. Twin-prime members are exactly {3}∪{6a±1:a∈A}. Here 3 pairs with 5 (a=1). For each m≥2:
- 6m−2 is a sum of twin-prime members iff m∈A+A.
- 6m is such a sum iff m∈A+A.
- 6m+2 is such a sum iff m∈(A+A)∪A.

Indeed non-3 representations have the three indicated sign channels, all equivalent to the same a+b=m equation. A 3 representation of 6m−2 requires m−1∈A, and is redundant because 1∈A. A 3 representation of 6m+2 requires m∈A, not necessarily redundant. A 3 representation of 6m only occurs at m=1. This gives an exact global classification of exception shapes: either a full triple (m∉A+A and m∉A), or the first two values of the triple (m∉A+A but m∈A). The archive's observed exclusively triple pattern does not prove the latter possibility cannot occur. The cases m=1 and N=2 are {2,4} missing; 6,8 are represented.

**Equivalent conjecture.** Finitely many twin-Goldbach exceptions iff A+A has finite complement in positive integers. Exactly the archived 35 exceptions iff the missing A+A centers are {1,16,67,86,131,151,186,191,211,226,541,701} and the latter eleven are not in A. No ordinary Goldbach or twin-prime conjecture proof follows from this reduction (the cofinite assertion would imply infinitely many twin primes).

## Exact wheel correction

For each prime p≥5, let c=6^{-1} mod p and admissible centers C_p=F_p minus {c,−c}. For fixed m, the number of ordered pairs in C_p² with sum m is
 R_p(m)= p−4 + |{c,−c} ∩ (m−{c,−c})|
 = p−2 if m=0, p−3 if m=±2c, and p−4 otherwise.
This follows by inclusion-exclusion of exactly two forbidden sets; the local count is always positive. For any squarefree wheel Q composed of primes ≥5 the CRT gives R_Q(m)=ΠR_p(m), so every center residue remains represented by locally admissible pairs. For p=5 the weights on m residues 0,1,2,3,4 are 3,1,2,2,1. The eleven archived centers lie in residues1,2, but neither 1 nor 2 is locally obstructed, and 4 has the same local weight as1, 3 the same as2. The special pair a=1 (prime5 itself) only adds more admissible representations; it cannot create a wheel obstruction. This is a concrete limit to the proposed mod30 or mod210 'explanation'. The wheel figures are singular-series local factors, not finite global sumset coverage. Their normalized first moment equals one since Σ_m R_p(m)=(p−2)².

## Exact expanded computation

Sieve all primes through 1,200,001, build A up to 200,000 (9,598 centers). Exact packed integer Boolean convolution gives missing A+A centers up to 200,000 precisely the 12 listed above; only center1 is in A. Thus the 35 original exceptions remain exactly the exceptions through N=1,200,002, not just 200,000. No bound beyond that is asserted. Replay uses no floating convolution or primality guesses.

Three archive lenses: [physical wheel holdback](https://github.com/eliottcassidy2000/each-problem/commit/5d3b7967e48d2a67c87691da07503ce2d78ecf0f), [mixed modulus saturation](https://github.com/eliottcassidy2000/math/commit/506d23c1f08e7a9074733a5ffd546052e009778e), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). The [multi-hole phase compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/e5d781c4994620be830fa8c3ce57ff4b039986d1) thrives on named actual holes; a wheel of local permitted residues here does not locate actual additive holes.
