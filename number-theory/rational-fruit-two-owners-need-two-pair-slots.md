# Two denominator owners need at least two occupied external-prime pair slots

Use the [denominator ownership factorization](https://github.com/eliottcassidy2000/each-problem/blob/316954849b13b5d135c992aceb50c73df6d2933c/number-theory/rational-fruit-denominator-prime-ownership.md) for a strict reciprocal triangle with integer score N:
a=uAB, b=vAC, c=wBC, with A,B,C pairwise coprime and coprime to M=a+b+c, and u,v,w pairwise coprime with uvw|M. The sides (A/w,B/v,C/u) form a strict triangle, and (vw C + uw B + uv A)/(ABC) is an integer.

Suppose exactly two numerator positions are owners: w=1 and u,v>1. Then at least two of A,B,C must exceed one. In particular a configuration with precisely two active denominator primes requires at least two further distinct primes outside M, assigned to different pairs of numerators. Even many external primes are insufficient if they all occupy the same pair slot.

If B=C=1, the side A≥1 cannot be less than 1/u+1/v≤1. This eliminates the case with only A possibly nontrivial. By symmetry the remaining case is A=C=1 and B>1. Because M=(u+1)B+v and v|M with gcd(v,B)=1, we have v|u+1. Integrality of (v+uB+uv)/B gives B|v(u+1), and gcd(B,v)=1 gives B|u+1. The triangle (1,B/v,1/u) gives |B−v|<v/u. As B≠v by coprimality, this requires v>u, hence v=u+1. Now B is a proper divisor of v, so |B−v|≥v/2≥v/u, impossible.

This does not rule out two active denominator primes in general or the three-owner case. The obstruction is a combined named triangle inequality and divisibility check, not simply a lower bound on the number of prime factors.
