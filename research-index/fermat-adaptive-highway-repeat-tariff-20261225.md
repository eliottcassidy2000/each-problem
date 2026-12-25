# A physical integer repeat tariff in the adaptive adjacent Collatz highway

Source: https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9 (Hadamard's first expanding return with unordered adjacent pair), and https://github.com/eliottcassidy2000/each-problem/commit/86b5b41c954d6a8e8ec3460f5d388390d2be6d95 (six-block minimum). The theorem concerns those actual charts, or any equal-odd-count expanding adjacent-return macro grammar.

For a word W of complete macro charts with total h shortcuts and k odd steps on each row, the lower endpoint transforms F(x)=(A x+B)/N, A=3^k, N=2^h, B integer. The two component rows have the same slope; the lower endpoint may switch, but their positive shortcut offsets (and the possible +1 input offset) give B>0. Each chart expands (A>N), so the composed word expands too. All intermediate divisions are exact whenever W is followed.

Put D=A−N>0. Then N(D F(x)+B)=A(Dx+B). If the physical positive seed x follows W r consecutive times,
N^r | D x+B
because gcd(A,N)=1. Hence
x ≥ (N^r−B)/D,
r ≤ floor(log_N(Dx+B)).
This is an explicit arithmetic tariff on exact repeated motifs, not a count of formal dyadic cylinders. It also rules out every ultimately periodic word of adaptive macro labels for any positive integer: apply the inequality to the positive state at the beginning of the repeating tail, with fixed W and arbitrarily large r. Equivalently the unique periodic 2-adic address is the negative rational −B/D, not a positive integer.

When W has dyadic chart residue r0 mod N, the exact r-repeat domain is the single residue x ≡ −B D^(-1) mod N^r. Proof: the one-word domain is one residue (composition of disjoint full charts), and that residue equals the congruence for the integrality of F(x), since A odd. Induct: if x satisfies the congruence mod N^r it follows W once, and D F(x)+B=A(Dx+B)/N is divisible by N^(r−1), so the remaining repeats follow. Conversely follows by the identity. Thus a nonempty repeat cylinder always exists 2-adically, even though the positive-physical lower bound tends to infinity.

Related recent peer proof https://github.com/eliottcassidy2000/each-problem/commit/99adae8d70ffe27cd29c3e17fa2cee8f5f6310f7 excludes the exceptional fresh upper edge after three real past blocks. That concerns coalescent histories, whereas this obstruction requires exact recurrence of an entire forward word. It does not prove every infinite code is eventually periodic, nor exclude aperiodic positive integer survivors. Neither is a Collatz solution.

Numerical example from the archive: ordinary shortcut parity word 110 has F(x)=(9x+5)/8, hence D=1, B=5, and repeated physical words require x = −5 mod 8^r (exactly the old negative-cycle test family). This illustrates the same valuation mechanism; its use of a single rail is distinct from adaptive adjacent pairs.
