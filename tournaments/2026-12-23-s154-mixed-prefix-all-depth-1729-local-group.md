# S154: all-depth mixed-prefix group theorem at 1729 = 7·13·19

**Independent recovery of the three-prime primitive-orbit theorem, and a stronger determinant-group proof.** The immediately following historical [S155](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S155.md), read in the next chronological pass, already established primitive-pair coverage at every 7/13/19 power and further at 31. The present isolated-transvection and full determinant-group description is a different derivation; the primitive-orbit result itself is prior. The archived [mixed-prefix BFS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/full_prefix/NOTE.md) closed the modulus 7·13² only and explicitly left conceptual transitivity open. The [pure-q2 joint image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/crt713/JOINT.md) has just 934/1183 pairs and its [13-adic image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/padic13/REFINEMENT.md) misses nine lifts modulo169. The following removes all those local phase obstructions at every higher power, by an explicit generator argument rather than growing BFS. It does not establish actual prime coverage or an absolute shtuka.

Use row coordinates z=(Y,X), seed (25,34), parity of the number of b letters, and
`A=[[11,18],[4,7]], B=[[5,8],[2,3]]`
for q2,b, respectively. Their determinants are 5 and −1. The actual transported family has h=Y+6 at even parity (and h=Y−6 at odd); the literal companion counts 3h+2 and 3h+4 are available at even parity by the inherited T3 theorem. Write M=7^a13^b19^c, a,b,c≥1 (b here denotes the exponent when used in M).

**Theorem.** The even-parity subgroup of the finite matrix-action group is precisely
`{G∈GL₂(Z/M): det G∈<5>⊂(Z/M)^×}`.
The odd-parity coset consists of matrices with determinant in −<5>. These are statements in the group with parity marked: the two matrix images may overlap. In each parity the orbit of the seed is exactly the primitive pairs, i.e. (Y,X) not simultaneously zero modulo any of the three primes. Its size per parity is ∏_{p∈{7,13,19}}(p^(2e_p)−p^(2e_p−2)). Both actual companion families separately hit every residue mod M, at arbitrarily large indices/word lengths, with infinitely many distinct positive actual counts.

## 1. Base generator: three independent transvection pairs at 1729

First work modulo 1729. In the even subgroup let U_7=(A²B²)^180, U_13=(A⁴B⁴)^180, U_19=(AB^16)^1008. Direct small modular exponentiation gives:

|prime|orders of unpowered matrix mod 7,13,19|U_p mod p|row fixed vector v|vA mod p|
|---|---|---|---|---|
|7|(42,12,45)|[[3,5],[2,6]]|(1,6)|(0,4)|
|13|(6,26,180)|[[11,1],[4,4]]|(1,4)|(1,7)|
|19|(48,56,171)|[[7,8],[5,14]]|(1,14)|(10,2)|

Each U_p is identity at the other two primes, and at its named prime has determinant1, trace2 and is not identity; hence a nontrivial unipotent transvection. The row fixed line is spanned by v; the conjugate A^(-1) U_p A fixes vA, independent of v as shown. Over the prime field, powers of either transvection fill all scalar parameters in that direction. In the basis of their two distinct fixed lines these are the full upper and lower elementary unipotents, which generate SL₂(F_p) by elementary elimination. Thus the even subgroup modulo 1729 contains the **independent direct product** SL₂(F_7)×SL₂(F_13)×SL₂(F_19), rather than just individually surjective projections. The exponent choices in the table explicitly isolate each prime, avoiding subdirect-product ambiguity.

The same product lies in the reduction of the commutator subgroup of the even-parity group. Indeed SL₂(F_p), p≥5, is perfect: its elementary unipotents are commutators with diag(2,2^(-1)), since the parameter is multiplied by 4 or its inverse and 4−1 is nonzero at these primes. The product is likewise perfect. Every base SL₂ element therefore lifts to a product of commutators of even words; such lifts have determinant exactly1 in each finite residue ring, not merely determinant1 at the first level.

## 2. Three infinitesimal directions at every depth

Let V_j=A^j B^144 A^(-j), j=0,1,2. Each has even parity, determinant1 and is identity mod1729. At each p write V_j=I+p D_(p,j) mod p². Exact first-order matrices, written by rows, are:

- p=7: [[5,5],[3,2]], [[0,1],[5,0]], [[1,4],[1,6]]. Determinant of their (11,12,21)-coordinate rows mod p is 4.
- p=13: [[4,6],[8,9]], [[8,12],[0,5]], [[8,0],[7,5]]. Determinant of their (11,12,21)-coordinate rows mod p is 12.
- p=19: [[16,14],[13,3]], [[1,0],[11,18]], [[3,6],[5,16]]. Determinant of their (11,12,21)-coordinate rows mod p is 3.

Trace zero is forced and verified, and the nonzero determinants show these matrices span sl₂(F_p), the three-dimensional tangent space to determinant one.

For an odd prime p, (I+pD)^(p^(r−1))≡I+p^r D mod p^(r+1), by binomial expansion (r≥1). To raise the p-adic level from r to r+1 while leaving all other prime powers in M unchanged, raise V_j to
`p^(r−1) product_{q≠p} q^(e_q−1)`.
At p its first-order matrix is multiplied by a unit, and at every other q it is identity mod q^e_q. Powers 0,...,p−1 and products of these three elements implement any determinant-one correction I+p^r D at the next digit, because cross terms have order≥r+1 and D runs over sl₂(F_p).

Now lift a target determinant-one CRT matrix from the base group. Start with a determinant-one even-word lift from the commutator argument. Its error relative to the target at the next p-level has form I+p^r D, necessarily traceless mod p by the determinant condition. The isolated correction just constructed repairs that digit without disturbing the other two primes or previously repaired levels. Induct on the sum of exponents. This proves containment of the full SL₂(Z/M) with even parity, even at arbitrary non-synchronized exponents. All group inverses used in this proof are available by positive powers on a finite residue ring, with parity retained (A has parity even, and the chosen B powers have parity even). More generally the signed finite group generated by (A,0),(B,1) has inverses realized by positive powers of these signed generators. Thus no new negative-letter tournament operation is assumed.

Finally any even word has determinant a power of 5; multiplying a desired matrix of determinant 5^k by A^(-k) reduces it to determinant1, proving the exact even-subgroup statement. Multiplication by B gives the odd coset. The determinant labels may agree between two parities; parity is retained separately.

## 3. Primitive orbit, full residues, and exact state fibres

SL₂ over each prime-power ring acts transitively on primitive row vectors: given (Y,X) with one unit coordinate, solve Yv−Xu=1 for a second row (u,v), giving a determinant-one matrix with desired first row. Use CRT to assemble the local matrices. The seed is primitive at every named prime, so each parity orbit is all primitive pairs. For any prescribed Y mod M, choose X=1, then at even parity h=Y+6 and both companion maps are affine bijections on Z/M since 3 is a unit. This proves arbitrary combined higher residues of either companion, not independent choices of the two companions at the same prefix. In particular their quotient when divisible by 7 can be set arbitrarily mod 7^(a−1)13^b19^c, while preserving actual tournament realizations; there is no guarantee the quotient is prime.

More precisely for each Y, the number of distinct reachable marked pairs at either fixed parity is
`product_p [p^e_p if Y≠0 mod p, p^e_p−p^(e_p−1) if Y=0 mod p]`.
This is a **state** fibre count, not a count of words or distinct unmarked tournaments. Append arbitrarily many positive words returning to identity mod M with even parity to prolong the realization. The inherited positive growth law proves infinitely many distinct actual counts.

## 4. Exact checks and reproducibility

The modular matrices above were computed directly by binary integer powering. As independent finite corroboration, a BFS over marked (parity,Y,X) at squarefree M=1729 reached exactly 5,806,080 =2·48·168·360 states, and exhaustive comparison of all 2·1729² possibilities found zero membership errors. This BFS is not needed for the proof. Encode id=parity*M²+Y*M+X; apply the two stated row maps, toggling parity only for B; hold one visited bit and one queue slot per id. The explicit transvection certificate provides the conceptual base instead.

For every nonzero row mod7,13,19 (576 cases), the three displayed D-directions independently gave full row rank 2. Exact BigInt modular powers checked all 48 entries across p=7,13,19, r=1..4, with the other two prime-powers fixed at their cubes, verifying both the scaled first-order direction and its vanishing at the other prime factors. These controls exercise the digit-isolation proof but do not extrapolate from finite high-modulus BFS.

## Archive bridges and limitation

Three old mechanisms: the q2-only 13-adic scalar derivative obstruction, S154's 7×169 coupled phase rows, and the 19-adic nine-index fibre (now distinguish word fibres from reachable state fibres). The numerical echo 1729 is the concrete prime product of these three clocks, separate from the Paley-11 endpoint-channel count. Peer S109/S110's ramified second-clock repair likewise preserves named directions: here the B-word tangent directions span the full traceless Lie algebra and produce coherent higher lifts. This is a positive local-to-local theorem on literal tournament companions. S154's own sparse-word growth obstruction still says the transported family misses almost every large target overall: dense profinite projections do not imply exact integer coverage. No prime infinitude or Chan–Pak solution is asserted.
