# Exact Chan–Pak exceptional-ray tomography: first hit versus finite log phases

30 December 2026. Follow-up to the [complete leading-profile relation lattice](https://github.com/eliottcassidy2000/each-problem/commit/b3d4284f677314571b58c96e95101ce60fb71829) and [Hardy's physical ray classification](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc). We separate two sharply different observations of the same exact classified count: the complete staircase of integer cutoffs, and any finite bank of fixed logarithmic phases. The former identifies **every finite multiset of parameters**; the latter can miss arbitrarily many distinct singleton parameters even with infinitely many dyadic dilations.

## 1. The first-hit address

For a positive integer Q=3R/h, put T=2^j, j>=1, and 0<=r<T. Let z=rev_j(r), and solve for nonnegative w

    3w+(w mod 2)=3(T-1-z)+1_{r<T/2}+QT.
    
If it exists, the solution is unique. Put v=2w+1. The classified ray has larger parameter cutoff

    U(Q,j,r,l)=T(2^l v+1)+r, l>=3.

Write E_Q(N) for the number of these named rays with U<=N. This is the same exact parameter-count function used in the preceding profile theorem, not a count of absolute Hamilton heights or all collisions.

The first nonzero integer cutoff is

    Q=3k:   N_Q=64k+19       (k>=1);
    Q=3k+1: N_Q=64k+82       (k>=0);
    Q=3k+2: N_Q=64k+51       (k>=0).

Moreover E_Q(N_Q)=1. Proof: take j=1, T=2. For r=0 the right-hand side is 2Q+4; for r=1 it is 2Q. For Q=3k both qualify, and r=1 is smaller: v=4k+1, U=64k+19. For Q=3k+1 only r=0 qualifies, v=4k+5. For Q=3k+2 only r=1 qualifies, v=4k+3. Always l=3 is smallest as v>0. To exclude j>=2, note C>=QT on the right-hand side, so w>=(QT-1)/3, and v>=(2QT+1)/3. Consequently

    U >= (16Q/3) T^2 + (11/3) T
       >= (256Q+44)/3.

The candidate first cutoff never exceeds (64Q+182)/3; the difference of the displayed lower and upper bounds is 64Q-46>0 for Q>=1. This proves uniqueness. The three residues of N_Q modulo 64 are 19,18,51, so all first addresses are distinct.

## 2. Full finite-multiset recovery

If finitely supported integers a_Q satisfy sum a_Q E_Q(N)=0 for all integer N>=1, choose the nonzero coefficient with smallest first address N_Q. At its address all other terms vanish and E_Q=1, contradicting the identity. Thus **no nonzero finite relation exists among exact full cutoff staircases**, in contrast to the four-to-two relations among their leading profiles.

For a known finite candidate set of B distinct parameters, sort by N_Q and query only those B first addresses. The exact read matrix is unit lower triangular. Back substitution recovers every nonnegative integer multiplicity, and the determinant is 1. This is optimal among fixed scalar count banks for unrestricted multiplicities: fewer than B rows have a nonzero rational null vector, which scales to an integer relation. Its positive and negative parts give distinct nonnegative banks, and adding a common positive bank is possible if desired. In particular when Q<=B, all necessary test addresses are <=(64B+182)/3; a linear cutoff, not an asymptotic precision requirement. This full recovery holds for any actual finite bank of roots satisfying the source classification, even if its parameters have repetitions.

## 3. Arbitrarily wide alias banks for any fixed finite log phases

Choose any finite nonempty set of positive real phases phi_a. The entire collection of observations N=floor(phi_a 2^L), L integer, need not identify even one parameter. Indeed for Q=3k the solution formula simplifies for every suffix to

    v=(2k+2)T-1-2 rev_j(r).
    
With s=l+2j,
    
    2k < U/2^s < 2k+2,

because the first term v/T lies in [2k+1/T,2k+2-1/T] and the positive correction (T+r)/(2^l T^2) is strictly less than 1/(4T). Every r qualifies, independently of k.

Normalize the finitely many phi_a by powers of 2 into [1,2). There is an open interval in (1,2) avoiding this finite set. Scale that interval by a sufficiently large power of 2, and place inside it a closed interval [2k,2k+2K], for arbitrary prescribed K>=1. The K distinct parameters Q=3k,3(k+1),...,3(k+K-1) then have exactly the same E_Q(floor(phi_a 2^L)) for EVERY a,L: for any j,l the value phi_a 2^(L-s) is outside the entire closed ramp interval. Either all suffixes for all K parameters count or none do. The flooring of the cutoff does not change comparison to the integer U. This proves the claim, without any limit or approximation.

For example on phases {1,9/8,3/2,7/4,199/100}, the five parameters 900,903,906,909,912 have identical sampled staircases at every dyadic dilation. Their normalized ramp interval [600,610] lies inside the phase gap (576,768). Their first addresses 19219,19283,19347,19411,19475 are nevertheless distinct. At cutoff 2^22 all counts are 104. Since distinct singleton parameters have distinct full leading profiles by the earlier relation theorem, the loss here comes from sampling the phases, not from an intrinsic refinement relation.

Physical scope: this arbitrary-width construction is on the integer Q parameter family. We have not built actual strong rooted boards at every selected Q; no such realization is presumed. For actual qualifying boards the all-cutoff recovery and conditional sampling alias statements hold exactly as written. An earlier physical six-root example confirms that refinements can already hide in a real tournament bank, but one would need a physical density/construction theorem for the arbitrary fixed-phase obstruction.

## 4. Replay and bridges

Exact integer checks of the first address (including uniqueness) for Q=1..2000, all j=1..6 and r at l=3; 115 exact phase-cutoff checks (five phases, L=0..22) for the five displayed parameters. All passed. The proofs above cover infinite depth and all phase dilations. The first-hit formula does not rely on empirical extrapolation.

- [Kummer sign saturation and lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): a lost bit may persist across all sampled stages yet be readable in the literal marked object. Here an entire dyadic sampler has a provable kernel unrelated to the full staircase.
- [Cayley staircase/circle dictionary](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f): the logarithmic phase is literally an address on the quotient circle, but the corresponding staircase retains first-hit time. No equivalence of self-converse structure follows from this analogy.
- [S435 moment-nullcone and phase-blindness](https://github.com/eliottcassidy2000/math/commit/96a6d35c528548c5f8dd28e482528cad18de8ca7): measuring a function at a designated bank can lose the physical threshold, as isolated safe points can disappear under measure. Here the observer failure is exact, even retaining all sampled scales.

The [peer's joint-tail residue secant law](https://github.com/eliottcassidy2000/each-problem/commit/631b00d29d5f634a7c457bcbb2ab50c5de77e748) likewise identifies the precise regime in which infinitely many dilations carry no extra independent information. The present statement is a different finite observer for classified Chan–Pak carry rays. It does not establish general Chan–Pak coverage or bounds on ordinary collisions.
