# S170: exact jet-depth law on an arbitrary pair of D runs

Transfer 541/5415 index 5187. [Archive S170 guard reset theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/guards/NOTE.md) classifies Hamilton evaluation rank loss by gap k=1 or 14, and computes local elementary divisors for a single D at each end. Extend to arbitrary positive run multiplicities a,b. Use the inherited full-slot matrices at r=1+t:
C_r=[[t,r,0],[1,1,1],[1,0,0]],
D_r=[[r,0,1],[0,r+1,0],[0,0,t]].
Word D^a C^k D^b has transfer M=D_r^b C_r^k D_r^a.

**Theorem.** Over Q[[t]], local Smith exponent triple of M is
- (0,0,a+b) if k is neither 1 nor 14;
- (0,min(a,b),max(a,b)) if k=1;
- (0,1,a+b-1) if k=14.

Therefore the exact smallest output jet order sufficient to reconstruct the unrestricted regular input VALUE at r=1 is respectively a+b, max(a,b), a+b-1. Both gaps erase two Hamilton coordinates, but the long reset preserves substantially less derivative memory than a balanced short reset. No claim that arbitrary formal input differences are physically realized by tournaments.

## Proof
Let S=[[1,0,-1],[0,1,0],[0,0,1]]. Then D_r=S diag(r,r+1,t) S^-1. The first two diagonal entries are units in Q[[t]]. Thus M is equivalent by multiplication by units on both sides to
diag(1,1,t^b) U_k diag(1,1,t^a), U_k=S^-1 C_r^k S.
U_k is invertible since det C_r=r. Its upper-left 2-by-2 block is V_k, with determinant F_k(t). In particular
F_k=( (C^k)_00+(C^k)_20 ) (C^k)_11 - ( (C^k)_01+(C^k)_21 ) (C^k)_10.
The archived endpoint criterion says V_k(0) has rank two except at k=1,14, when its rank is exactly one; equivalently 2F_k(0)=-2T(-k-3). The use of the classical Tribonacci zero theorem is precisely inherited from S170.

For all k the first Smith exponent is zero because V_k(0) has a nonzero entry. The sum of all three exponents is a+b by determinant. The second exponent is the minimum valuation of a 2-by-2 minor. For ordinary k the upper-left minor is a unit, proving case one.

For a reset gap, every minor other than the upper-left one has a factor of t^a or t^b, or both. Since U_k(0) invertible and V_k(0) rank one, some minor of its top two rows using the last column is nonzero mod t (those rows have rank two), and likewise some minor of its first two columns using the last row is nonzero mod t. The smallest valuation of all these other minors is consequently min(a,b). In general the second exponent equals min(v_t(F_k),a,b).

At k=1, V_1=[[r,r],[1,1]], F_1 identically zero. At k=14, exact first-order multiplication gives
C_1^14 = [[1431,1705,927],[2632,3136,1705],[778,927,504]],
coefficient of t = [[9785,11736,5977],[15081,18111,9104],[4981,5977,3030]].
Hence F_14(t)=-433 t+O(t²). Thus second exponent is exactly one for all positive a,b. Subtract from a+b to get third.

The exact jet necessity/sufficiency is independent of choice of formal bases. If M=P diag(t^e_i) Q with P,Q invertible over Q[[t]], output jets through order e_max recover diag-divided constants of Q input, hence input value. If one fewer derivative is supplied, input Q^-1 e_j with largest e_j gives nonzero input value and output vanishing to order e_j, an indistinguishable regular input (or truncate input to a polynomial with sufficiently many terms). 

## Repeated paired resets and sharp budget
Any concatenation of m disjoint primitive reset pairs D C^k D for k in {1,14}, separated by arbitrary C runs, has exactly m,m as its two positive Smith exponents: its exterior square has entries all divisible by t^m, while determinant valuation 2m and nonzero rank-one specialization force the two exponents both m. This also follows without a diagonalization of individual blocks. Insertion of extra D runs can change the derivative budget; for example D² C D² has only one reset gap but second valuation 2, greater than the disjoint reset-pair count. Thus rank-loss language alone is not a jet-depth classifier.

Exact controls: multiplication in Q[t]/t² verifies both displayed matrices and F_14 coefficient; independent truncated exterior-power computations modulo 1,000,003 through all 8,191 C/D words of length <=12 detect the D² C D² second-valuation example. Algebraic proof above is not reliant on that modular check.

## Cross-topic roots
[Holonomy codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/holonomy_code/NOTE.md) preserve degree-of-defect registers; [surface transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/surfaces/NOTE.md) distinguishes local and global constraints; [flat quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md) makes erasure irreversible only at a specified observer. Peer's [spaced-anchor code](https://github.com/eliottcassidy2000/each-problem/commit/9812b4ba69cd84a073a54e62a5263aca17eea403) prices retained checks by named support; here the distance is t-adic jet precision rather than Hamming distance. The 433 coefficient is an exact new prime seam worth testing after reduction mod 433. No unrestricted Collatz or Chan–Pak proof.
