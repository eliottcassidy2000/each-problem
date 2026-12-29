# Exact limiting size of the covering-family frontier

Source [S9](https://github.com/eliottcassidy2000/math/commit/473772a8ad5dfc711d52dc67e9a187a112ac17e7) states the concrete covering-family reduction: 13 positive speeds are in the residual covering family if every q=2,...,14 divides some speed. This is equivalent to requiring q=8,...,14 (each smaller q divides one in that list). We now measure exactly what fraction of large primitive distinct 13-speed banks remains in that residual, not claiming that the residual is nonlonely.

Let Q=lcm(8,...,14)=360360, prime set P={2,3,5,7,11,13}. For subset T of the seven moduli and J subset P, let u_J=prod(J) and
A(T,J)=sum_{S subset T} (-1)^|S| Q/lcm(u_J, lcm(S)),
where lcm(empty)=1. It counts residues simultaneously divisible by u_J and not divisible by any selected modulus in T. The exact number of ordered tuples modulo Q satisfying covering AND not all divisible by any p|Q is
N=sum_{J,T} (-1)^(|J|+|T|) A(T,J)^13.
The denominator number of residues satisfying only this local primitive condition is D=sum_J (-1)^|J| (Q/u_J)^13. The exact limiting conditional primitive coverage fraction equals N/D:
311133778515634929687698940319754020957453629931062257967233646875 /
2777640192790298369166387076718166340143063850255036213226071130112
=0.1120137083713... .

Proof of passage from local to global primitive: impose gcd=1 at primes outside Q by Möbius sum over t coprime to Q. Dividing all speeds by t preserves every required local property mod Q, since t is a unit modulo Q. Thus count of admissible tuples up to X is N (X/Q)^13 prod_{p not dividing Q}(1-p^(-13))+O_Q(X^12), and denominator same with D. Error follows from counting each residue box with O_Q((X/t)^12) boundary and summing t; omitted t>X tail negligible. Repeated entries remove O(X^12), and ordered-to-unordered divides both counts by 13!. This is a limiting density on the exact residual class, not a probability proof of LRC14 for fixed speeds. The 128*64 inclusion-exclusion evaluation above was performed in exact BigInt arithmetic.