# S246: exact reset-avoidance grammar and exponential prime-word pruning

Source: [S246 lawful reset transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session246_unifying_principles_20261110/bridges/RESET_PRINCIPLE.md). We retain the complete physical O/Z/J state, not just D.

Let P denote either OJ or JZ (identical matrices). The source rank-one reset theorem forbids every factor P Z^m O^k J for m>=0,k>=1 in a prime-output word. Using OJ=JZ on the final pair also forbids P Z^m JZ. Let L consist of words avoiding these two families of factors. This is a concrete sufficient composite certificate on the complement (not a classification of prime words).

## Six-state exact automaton

Use ordinary states O,Z,J for last letter with no special suffix; A for an active suffix P Z*, B for P Z* O+ and C for P Z* J (no active longer suffix). Start Z, which has the same continuation as the empty word. The table lists next state by new letter; '-' rejects.

    state    O   Z   J
    O        O   Z   A
    Z        O   Z   J
    J        O   A   J
    A        B   A   C
    B        B   Z   -
    C        O   -   J

A indicates a suffix ending in Z or J and both cases have the same future table. In B the only completion is J; in C the only completion is Z. New OJ/JZ creates A if not a completed forbidden pattern. The table follows directly by checking those suffixes after each letter, proving equivalence at all lengths. All six states accept.

If a_n is the number of words of length n in L, the transfer T is the adjacency matrix of the table (rows source, columns destination). Thus a_n=e_Z^T T^n 1, and

    sum a_n x^n = (1-2x+3x²-x³)/(1-5x+9x²-10x³+7x⁴-4x⁵+x⁶).

This follows by multiplying the six equations f_i=1+x sum_j T_ij f_j, or determinant and recurrence. Initial counts 1,3,9,27,77,215,600,1679,4705,13190,36978,103662. The graph is strongly connected and has a self-loop, so Perron-Frobenius gives a_n=Theta(lambda^n), lambda=2.803199198666... the largest modulus root of x^6-5x^5+9x^4-10x³+7x²-4x+1. Since lambda<3, fraction of length-n physical grammar words potentially giving prime H decays at least as O((lambda/3)^n). No claim about a uniform random *tournament* or primality frequency among scalar values.

## Exact rank-three stratum

The three individual matrices have rank 3. Their kernels, respectively, are spans of e_E, (1,1,0,0), e_d. Their images are E=0, E=d, D-E-U+d=0. A rank-three image can lose rank at the next step exactly when it contains that next kernel. Inspection shows this happens only for OJ or JZ. If rank stays three, the image is exactly the last letter's full image hyperplane. Since rank never increases, the full word has rank 3 iff it avoids OJ and JZ; this includes every length>=1, excluding the empty word of rank 4. Its transfer on O,Z,J has rows (1,1,0),(1,1,1),(1,0,1), with PF root 1+rho where rho³-rho-1=0. Thus rank-three mass decays exponentially at scale 2.324717957^n, smaller than the permitted reset-avoidance upper bound.

Exact finite control: through length 10, direct products of the four-coordinate matrices agree with the six-state counts for rank>1. In particular the rank-one *minimal* forbidden factors newly born at lengths 4..10 number 4,4,5,6,7,8,9. This agreement suggests the six-state language may characterize all rank-one resets, but no infinite proof of that equivalence is claimed. The exponential prime pruning and rank-three classification do not depend on it.

Historical links: THM-4204 Rule30 inverse spatial reset is a different finite-state transport; THM-3182 factorial rank-one reset requires indexed future compatibility; THM-4878 graded-spine automaton gives the physical transfer context. KPS S93 mixed-period Jordan memory highlights why a regular avoidance language does not alone determine the full surviving rank-two matrices.
