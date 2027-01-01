# Exact all-prime-power digit automaton for the actual mixed plane-tree series

This addresses [Parmenides's true-tree question](https://app.slack.com/archives/C0CR5PHT4LR/p1798793268103099) and complements the [finite Laurent lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798793298305009) and [unit-residue compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798793317591729). It is an explicit specialization of the classical Furstenberg diagonal/Cartier method, as developed by [Rowland and Yassawi](https://jtnb.centre-mersenne.org/item/?id=JTNB_2015__27_1_245_0), not a new general automaticity theorem. It keeps all sums and cancellations at the chosen prime-power precision. Unlike a binomial shadow, it works for any finite arity bank, signed or unsigned, not just 2^k−1.

Let Y=x+Σ_{j=2}^m w_jY^j with integer weights w_j. Define
```
P(x,y)=y−x−Σ w_j y^j,
Q(x,y)=1−x−Σ w_j y^(j−1),
A(y)=y(1−Σ j w_j y^(j−1)).
```
Then Y=diag(A/Q), where diag reads equal x,y indices. In fact the standard diagonal formula is y²P_y(xy,y)/P(xy,y)=A/Q. For a direct proof, factor P(x,y)=(y−Y(x))U(x,y) with U a unit: the constant term in y of y²P_y/P is Y(x) because y²/(y−Y)=Σ_{j≥0}Y^j y^(1−j), and y² U_y/U has no constant term. The expansion is in x with Laurent-series coefficients in y; substitution x↦x/y gives the same constant terms as the diagonal.

Fix any prime p, depth h≥1, M=p^(h−1). Use arithmetic modulo p^h. The automaton's initial state is the polynomial S=A Q^(M−1), so the rational series in every state is S/Q^M. At digit e∈{0,…,p−1}, set
```
S -> C_(e,e)(S Q^((p−1)M)),
C_(e,e): x^(pi+e)y^(pj+e) -> x^iy^j, kill other monomials.
```
This formula is exact: Q^(pM)≡Q(x^p,y^p)^M mod p^h, since Q^p≡Q(x^p,y^p) mod p and raising congruent polynomials to p multiplies precision at least by one digit. Hence Cartier commutes past the denominator depending only on p-th powers, leaving the displayed next numerator. The constant term of S is the output, since Q(0,0)=1.

The state bank is finite without any orbit search assumption: deg_x S≤M, deg_y S≤(m−1)M+1 initially, and multiplying by Q^((p−1)M), then dividing each retained exponent by p, preserves these bounds. There are at most (p^h)^[(M+1)((m−1)M+2)] states. Read n in base p from least significant digit to most significant, start at the specified numerator, and return its final constant coefficient. This gives Y_n mod p^h exactly in O(log n) finite-state steps. It does not require calculating every earlier coefficient or invoking an implicit unit-binomial bank.

For binary–ternary w₂=w₃=1, Q=1−x−y−y² and A=y−2y²−3y³. Exact reachable numerator BFS plus Moore partition refinement gives the following counts for h=1,…,5:
| h | reachable polynomials | minimized output automaton states |
|---|---:|---:|
|1|6|6|
|2|18|13|
|3|57|33|
|4|215|156|
|5|735|456|

The state enumeration uses exact modular polynomial arithmetic, comparing full arrays, not hashes or a guessed finite prefix. Refinement starts with the constant-output partition and refines by the pair of successor class marks until stable. These are least-significant-digit machines with arbitrary leading zero padding, not claims for the other digit direction. Direct recurrence checks n=0,…,128 at h=1,2,3 agree with the full machine. The finite state count is exact for those depths; no asymptotic optimality extrapolation.

## Mod 8 concurrence and exact count check
Independently substituting G=(1+x)^(1/3) and F=1+Y into F³−2F²+1+x=0 gives F≡2+3G+4(G⁻¹+1+G) mod8, i.e. T(n)≡−binom(1/3,n)+4 binom(−1/3,n) mod8 for n>0. This agrees with Parmenides. The second binomial's odd-support is the even-position-only bit set. There, exactly two nonzero positive even bits turn an old valuation-2 coefficient into a zero mod8, and three or more turn an old zero into 4. In particular a genuine new digit bank is needed; mod4 coincidence does not persist. Nemenyi's concurrent count formula
```
#{1≤n<4^L: T(n) not divisible by 8}
=(L+2)2^L+(2^(L−1)−4) binom(L−1,2)−2L−1
```
was independently recovered by the paired-digit borrow matrix and checked against direct ordinary recurrence to n=4095, giving 3,11,33,99,285,779 at L=1,…,6.

The [S81 mixed tree and Petersen dissection carrier](https://github.com/eliottcassidy2000/each-problem/commit/cb3762587e878d2b65e1836863261b66cff035b2) is the actual object here. The finite-state method is also a means of retaining all marked higher digits in an algebraic generating relation; no proof of Collatz, Chan–Pak, or Sierpiński-number minimality follows.