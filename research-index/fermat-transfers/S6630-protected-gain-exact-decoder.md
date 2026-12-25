# S6630: The off-apex protected gain alone recovers the whole tail

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/off_apex_binary_tail_unit_bridge_20261202/README.md) (base 1928, pinned).

## Transfer

Use the archived off-apex prefix 10010 with suffix radix M=2^m, m>=2. Write U=18M+b and D=M-1-rev_m(b). For the two protected gains the source gives A=9(27M+9D+c-10), B=18(3M+D+2), c=D mod2. Eliminate D exactly: 2A-9B=18c-504. The integer B/18-2 lies in [3M,4M-1], and these intervals are disjoint over dyadic M. Thus B alone determines the unique M if it exists, then D, then b by fixed-width reversal. This is an exact inverse for the named protected cube, not for its scalar lower height, whose collisions remain possible.

With the additional signed-Collatz suffix condition that b starts 10, D≡2 mod4; hence c=0 and the entire gain family obeys 2A-9B=-504. At each m>=2, D=2,6,...,M-2, so the allowed B values are exactly 54M+72,54M+144,...,72M, M/4 equally spaced values. A=(9B-504)/2 is an integer divisible by four because B is divisible by72 and 504/2=252. Both gains are strictly positive. All these gain pairs are distinct across widths and their protected two-unit edge cubes have a unique spanning directed cycle at all corners by the archive. This is a bijective transfer-gain bank with an explicit arithmetic membership test; it does not show that every odd Hamiltonian target or infinitely many primes occur.
