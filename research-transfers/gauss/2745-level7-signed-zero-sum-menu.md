# Transfer 2745 — the entire seven-sector sign-obstruction menu
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44104, Pascal pair-mass/equinumerosity versus gluing. Follows transfer 2744: exactly six speeds divisible by seven and seven outsiders, lower-rank six-speed LRC accepted.

For each odd outsider take the residue v^-1 mod 7 up to sign, represented by 1,2,3. (The common multiplier 2^-1 does not affect zero-sum.) Let (a,b,c) count these three types. The two-sheet obstruction is that no signed choice over this multiset sums to zero mod7. The complete failing signed-zero-sum menu, summing to at most seven, is:
- (0,0,1)
- (0,1,0)
- (1,0,0)
- (0,1,1)
- (1,0,1)
- (1,1,0)
- (0,0,3)
- (0,1,2)
- (0,3,0)
- (1,2,0)
- (2,0,1)
- (3,0,0)
- (0,3,1)
- (1,0,3)
- (3,1,0)
- (0,0,5)
- (0,5,0)
- (5,0,0)
Every one of these 18 types proves the LRC14 row by transfer 2744, without a bounded-height search. To reproduce, loop a,b,c>=0 with a+b+c<=7 and all 2^(a+b+c) signs; record precisely the tuples with no zero mod7. For at least six odd outsiders there can never be a sign obstruction: the +/- reachable subset increases in size by at least one at each step until full, because translating a nonempty proper subset of Z/7 by any nonzero number cannot preserve it. This bound also applies to arbitrary prime q and q−1 or more terms. The finite menu retains actual inverse-residue types rather than just the odd count.

There is a second narrow test even in the remaining types: if s=vu mod1 is not 0 or 1/2, the physical sector shift equals −(2v)^-1 for 0<s<1/2 and +(2v)^-1 for 1/2<s<1. Thus the signed sum is an explicit step function in u; any nonzero value on the doubly core-safe set suffices, as do half-grid or whole-grid contacts. This is stronger than searching arbitrary signs; a possible zero-sign pattern does not establish a physical obstruction. The remaining route requires the actual joint position of these signs and the core-safe phases.
