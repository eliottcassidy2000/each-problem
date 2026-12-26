# Exact hidden antidiagonal height obstruction with the initial gap fixed

This is a model theorem about strict increasing integer inputs, not actual consecutive primes. It diagnoses exactly the limitation of a parity-and-local-exit observer.

Take gap positions i=0,...,D, D>=1. Fix g_0=1 and for i>=1 take g_i=2+2M b_i, M>=2 integer, b_i in {0,1}, b_0=0. The gap list integrates to a strictly increasing integer list starting 2,3, thereafter all odd. Let G_t(i) be its iterated absolute differences, starting G_0=g, and let s_t(i) be the binary XOR differences of b.

For t>=1 and i>=1, G_t(i)=2M s_t(i), since binary absolute difference equals XOR. At the leading wall a_t=G_t(0), a_1=1+2M b_1 and

    a_(t+1)=|a_t-2M s_t(1)|, t>=1.

Thus a_D=1 iff b_1+sum_{t=1}^{D-1} s_t(1)=0 mod2, equivalently s_D(0)=0 by telescoping the XOR recurrence. To see the first equivalence explicitly: if b1=0, every nonzero interior read toggles 1 and 2M−1; if b1=1, the initial height is 2M+1 and the first nonzero read sends it to1, after which it toggles. With no subsequent nonzero read it stays 2M+1. Therefore for s_D(0)=1 the apex is either 2M−1 or 2M+1; it can be unbounded.

## Named antidiagonal footprint

Put d_j=s_(D-j)(j) for j=0,...,D. The marked [right-footprint basis](https://github.com/eliottcassidy2000/each-problem/commit/92310cef8816bb01fab87e449ebe05ae707f4fe0) gives the exact inverse

    b_i = sum_{h submask(D-i)} d_(i+h) mod2.

At i=0, since b_0=0,

    s_D(0)=d_0=sum_{j>0, j submask D} d_j.

Consequently the actual leading apex is 1 in this two-height model iff that sum is even. Interior antidiagonal HEIGHTS are 2M d_j for j<D and 2+2M d_D at j=D. This gives a sharp observer obstruction: take the constant baseline g=(1,2,...,2), which has leading apex1. Suppose a bank marks any subset of the interior antidiagonal positions, and their actual heights all match the baseline. If some nonzero submask j of D is unobserved, prescribe d_j=1 at that one site and every other interior d=0. The triangular inverse gives the unique b_1,...,b_D (choose d_0 by b0=0). All the observed interior heights agree exactly with baseline, but the leading apex is 2M±1. M can be arbitrarily large. All residue reads in the entire triangle are also identical modulo any fixed q if 2M is divisible by q, because all possible interior differences are 0/2M after depth1, and all leading values 1 or 2M±1 are congruent to ±1. A caveat: the SIGNED residue at 2M−1 is −1, not necessarily +1 modulo q. Thus exact entire-triangle residue agreement is automatic modulo 2 (or modulo q on the interior), while leading unsigned distance-to-residue can agree up to sign. This caveat is important; the result does not assert identical signed leading residues for arbitrary q.

Conversely, if every nonzero submask of D is marked and its height equals the baseline, the apex is forced to1 in this class. This counts 2^popcount(D)−1 necessary interior directions, not the total marked area. No number of marks outside these directions can substitute for a missing one in this model.

## Exhaustive exact replay

For every D=1..12 and every b_1,...,b_D (8,190 gap lists), take M=7 and literally construct the integer absolute-difference triangle and its parallel binary triangle. Exactly 4,095 have apex 1 and 4,095 have apex 13 or 15; the submask XOR predicts them all. All 90,114 interior anti-diagonal height checks agree with the formula. No probabilistic or finite-prime asymptotic input is used.

## Boundary

The actual first gap between consecutive primes is 1, which is retained here, but the other generated increasing odd numbers are not asserted prime. In particular a residue-uniform exit theorem for actual prime strings, or zero marked height in an arbitrary interval, does not by itself eliminate the hidden directions. A literal prime-adjacency or absolute-height argument is needed. Compare the [homogeneous prime block obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b63d52d6aa7854a763d0050979b2dcb2356a1afa) and the archived [antidiagonal normality ceiling](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath-granville-antidiagonal-normality-and-sharp-ceiling.md). Gilbreath remains open.
