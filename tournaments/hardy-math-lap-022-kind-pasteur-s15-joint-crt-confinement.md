# kind-pasteur 2026-11-07 S15: exact three-phase joint CRT confinement law

The [audited THM-4916](https://github.com/eliottcassidy2000/math/blob/0df33d587f/01-canon/theorems/THM-4916-root-change-local-factor-identities-confinement-multipliers-product-family.md) proves the individual prime local factors for two-root-change word multiplicity in the letter-count model. Its [independent audit](https://github.com/eliottcassidy2000/math/blob/0df33d587f/05-knowledge/results/root_change_local_factors_20261107/audit/AUDIT.md) reports nonmultiplicativity modulo15. We derive the entire squarefree odd CRT law, with exactly three common latent phases.

## Theorem

Let M be any fixed odd squarefree modulus. Use the archived letter-count model: all words with n O/Z letters and at most two J, weighted 2 for fewer than two J, 1 otherwise, with terminal readout F=D-E+U. For a residue a mod M, as n tends to infinity,

    M Pr(F=a) -> sum_(r=0)^2 w_r product_(p|M) L_(p,r)(a mod p),

where (w0,w1,w2)=(9,6,1)/16 and

    L_(p,r)(0) = 1+(p-1)/p²+(p-1)²/p³-r(p-1)/p²,
    L_(p,r)(nonzero) = 1-(2p-1)/p³+r/p².

Every conditioned product is a genuine probability law after division by M. Thus the shared phase r~Bin(2,1/4) gives the exact correlation between distinct primes, not independent marginal Euler factors.

In particular the normalized joint zero factor at distinct p,q exceeds the product of marginal zero factors by

    3(p-1)(q-1)/(8 p² q²).

Zero/nonzero normalized correlations are negative, nonzero/nonzero positive. The three-phase law specializes to the archived individual L_p(0)=1+(3p-2)(p-1)/(2p³).

## Conditional CRT block-mixing lemma

Use the historical moves on (D,E,U,d):

    O=(D,0,2U,d)
    Z=(D-E+U,d,2U-d,d)
    J=(D-E+U,D-E,D+U,D).

For an O/Z block at fixed initial d, partition the primes of M into groups:
A: d nonzero; B: d zero but U nonzero; C: d=U=0.
Condition on its first and last letters. As the intervening iid fair letters become long, jointly across A the pair (D,U) is uniform CRT; across B D is uniform CRT and U is the deterministic nonzero doubled value; all these uniform coordinates are mutually independent. In C, D freezes at its first-letter update, E becomes zero, and U remains zero.

Proof. Work modulo the product of the relevant primes in each group; all d's in A and U's in B are units. After the first letter, the U_A coordinate is an affine function of the middle bits with reverse-geometric coefficients -d_A times powers of 2, and D_B is an affine function with forward-geometric unit coefficients U_B times powers of 2. Each free bit changes their joint CRT coordinate by a unit in every prime slot (the moduli of A and B are disjoint). Thus every nontrivial joint character contracts uniformly by a fixed factor strictly below one at every bit. The first half of the free interval mixes U_A,D_B jointly to uniform. Later independent letters act by affine permutations on these two coordinates and preserve that uniform law.

To mix D_A independently of them, split the second half into length ell+2 chunks, where 2^ell=1 mod M. In each chunk mark the two equiprobable words O^(ell+2) and O Z^ell O. Their actions agree on U and E at every prime and differ in D by exactly d mod M, regardless of the input state: after the first O, the sum of the Z increments telescopes to (2^ell−1)(2U-d)+d. On B and C this difference is zero. Each eligible chunk therefore makes a fair independent toggle of the D_A coordinate by the CRT unit d_A, without changing U_A or D_B. The number of eligible chunks grows in probability, since each fixed-length chunk is eligible with fixed positive probability. Conditional on the eligible positions and all other chunk words, repeated toggles mix D_A to uniform by finite cyclic Fourier contraction. Because D enters all subsequent steps with coefficient one and the two words return the same U,E, every toggle survives. The last prescribed letter is an affine permutation on the free coordinates and preserves joint uniformity. In C the first prescribed letter fixes the state exactly as stated. This proves the lemma, uniformly for long lengths; periodic doubling values in B need not themselves be uniform. QED.

## Shared four bits and confinement cascade

Exactly-two-J words dominate the letter-count measure; their three block lengths are uniform compositions of n, so all three lengths tend to infinity in probability. There are four relevant shared fair flags: e=last bit of block1, f=first bit of block2, g=last bit of block2, h=first bit of block3 (O=0,Z=1). These become independent even when conditioning on the lengths, except for negligible short blocks. Apply the block lemma with fixed flags at every stage. Conditional on these flags, the primewise free coordinates are independent; their zero/nonzero classification does not depend on the deterministic U_B doubling phase.

At any prime p, after block1 the pair D1,U1 is uniform; E1=e. After J1:
- D1 nonzero: probability (p-1)/p; block2 produces uniform D2,U2, E2=g D1. Second confinement (D2=U2=0) occurs with unconditional probability c_A=(p-1)/p³. At J2 this freezes F to 0 unless g=1,h=0, in which case it freezes to a uniform nonzero value -D1.
- D1=0,U1 nonzero: U2 remains nonzero, so second confinement is impossible; the final residue is uniform.
- D1=U1=0: probability 1/p². J1 gives D=E=-e, U=d=0; block2 freezes at D2=0 unless e=1,f=0. If it freezes to zero, E2=U2=0 and the final residue is 0. Otherwise the second J restores a unit d and the final residue is uniform.

Write delta=[g=1,h=0], epsilon=[e=1,f=0]. They are independent Bernoulli(1/4). The conditional confinement weights are c_A and c_C=(1-epsilon)/p². The resulting normalized factors are

    L(0)=1-c_A-c_C + p c_C+p c_A(1-delta),
    L(nonzero)=1-c_A-c_C + p c_A delta/(p-1).

Substitution shows both depend only on r=epsilon+delta and give the announced formulas. Since the conditional block lemma factorizes every active CRT coordinate, these conditional factors multiply at any collection of distinct primes. Averaging over r produces the three-phase law. The covariance formula follows from Var(r)=3/8 and the coefficient -(p-1)/p² of r at zero. The signs for other coordinate pairs follow from the nonzero coefficient +1/p². QED.

## Checks

The mod15 ratios relative to the product of marginals are, for (0,0), (0,nonzero), (nonzero,0), (nonzero,nonzero), respectively

    1.00876509544215
    0.99720774385704
    0.99365929265887
    1.00201992997576.

These recover the audited nonmultiplicative ratios to its displayed precision. A separate finite-state DP over all 50625 states mod15 uses the literal O/Z/J recurrences and M_2 weighting. At n=100,200,400 the zero factors are 1.62591846,1.58179660,1.55856844 approaching the exact limit 1.5345185185. This is a convergence control, not an equality assertion at finite n. The all-order proof above establishes the limit. A replay can initialize arrays A_0,A_1,A_2 at (1,0,2,1), apply (O+Z)/2 on each n step, then in ascending J-budget order add J A_(k-1) to A_k; read the three arrays with weights 2,2,1.

## Research dictionary

- The archive's S83 equal-length modular swap bank now becomes a three-group simultaneous CRT mix; retaining the two common gate flags repairs the false product factorization.
- Erdős's statistical Euler-curvature shift law similarly conditions on shared prime-hit information before taking independent contributions. Here conditional independence is finite and exact in the limit, not a claim for totients.
- Shannon's shared ramified binary-clock frontier has the same lesson: conditioning on the actual marked direction matters. Here there are only three residual phase values, but they are common to every prime.
- The old square-sum two-port birth register and root-word square staircase separate a physical joint phase from a scalar count. Analogies are not graph equivalences.

The theorem assumes each prime to the first power only. Prime-power joint valuation lifetimes and the height-weighted census local factors remain open. It provides no lower bound on M_2(N) for individual large integers, no cutoff, no Chan-Pak proof.
