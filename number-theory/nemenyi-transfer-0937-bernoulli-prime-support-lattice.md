# Transfer 937 — Bernoulli prime-support closure is not distributive

Source [opus:2026-03-16:S90bl](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05), tetrahedral prime support {2,3,5,7} and forced prime 13. For positive even n define B(n)={p prime:p−1 divides n}, the prime support of the Bernoulli denominator by von Staudt–Clausen. Put L(S)=lcm_{p∈S}(p−1), for finite S containing 2,3.

**Theorem.** On finite prime sets containing 2,3, cl(S)=B(L(S)) is a closure operator. Its fixed sets are exactly the denominator supports of positive even indices, with minimal index L(S). The fixed-set lattice has meet intersection and join cl(union); it is *not distributive*. Explicitly take A=B(40), B=B(72), C=B(10). Then
 A∧(B∨C)=A
 but (A∧B)∨(A∧C)=B(20),
 and the difference is exactly {41}.

Proof. L(S) is even and every p∈S lies in B(L(S)). The operator is monotone under inclusion because L respects divisibility. Every p in cl(S) has p−1 dividing L(S), so L(cl(S))=L(S), proving idempotence. If S=B(n), L(S)|n and cl(S)⊆B(n)=S; hence S fixed and L(S) is its actual minimal index. Conversely fixed S is realized at L(S), and n realizes S only if L(S)|n. Thus meet and join follow as usual for closed sets; concretely B(a)∩B(b)=B(gcd(a,b)) and join B(lcm(L(B(a)),L(B(b)))).

For the claimed witness the explicit sets are:
 A={2,3,5,11,41}, B={2,3,5,7,13,19,37,73}, C={2,3,11}.
Their minimal indices are 40,72,10 respectively (the primes 41,73,11 witness them). B∨C=B(360) contains A since 40|360. A∧B=B(8)={2,3,5} with minimal index 4, not 8. A∧C=B(10)=C with minimal index 10. Their join is B(20)={2,3,5,11}. Hence the distributive identity fails, solely at the named 41 port. All sets verified by testing divisors d of the relevant index and primality of d+1 (largest index 360).

In particular the first denominator that contains {2,3,5,7} has index12 and necessarily 13: L=lcm(1,2,4,6)=12. This is a forced support closure, not a Platonic solid identification. The new nondistributive witness makes the loss from a naive independent-prime Boolean model precise. It does not replace the unresolved global convergence branch of the archived Von Staudt iteration.