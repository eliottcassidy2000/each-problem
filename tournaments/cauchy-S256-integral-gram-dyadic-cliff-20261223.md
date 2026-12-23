# S256: integral cyclic Gram receiver and exact dyadic precision cliff

Source: [S256 positive cyclic Gram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md), [S253 integral compiler lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/integral/PROOF.md). The rational observer rank is sharp but loses arithmetic torsion. Here is an exact integral contextual receiver and an all-observer-size dyadic first-band theorem for transitive observers. It does not identify arbitrary integer profiles with actual tournaments.

## 1. The correct integral lattice is factorial-weighted

For fixed nonempty U of order c, put u_j=f_U(j), u_0=u_(c+1)=u_(c+2)=0, f ordered path-cover count as in S256. Let d=c+1, p_j(S)=f_S(j)/j! the unordered cover count, and D=diag(1!,2!,...,d!). Then the inherited positive kernel becomes

    H(C3[S,T,U]) = p(S)^T B_U p(T),      B_U = D W_U D,

where W_U has diagonal u_(j-1)+3u_j+u_(j+1) and first off-diagonal u_j+u_(j+1).
The d actual transitive probes p_j(TT_a)=S(a,j), a=1,...,d, form an integer unit lower triangular matrix. Thus the Z-span of actual normalized profiles is ALL Z^d. Therefore, for all actual S,S' and every modulus M:

    equality modulo M in every context C3[S,T,U] ⇔ B_U(p(S)-p(S'))=0 mod M.

It suffices to test the d transitive contexts over any ring, not only Q. The universal linear response image on Z^d modulo M has cardinality prod_j M/gcd(M,s_j) where s_j are the integer Smith factors of B_U. These are the exact formal congruence channels; the actual realized tournament classes can be fewer. In particular the right integral receiver differs from the bare W_U Smith form, whose coordinates disregard the compulsory j! costs.

For TT1, W=[[3,1],[1,1]], B=[[3,2],[2,4]], Smith (1,8), versus W's (1,2). For TT2, B=[[5,6,0],[6,28,24],[0,24,72]], determinant4608, gcd maximal proper minors8, hence exact Smith (1,8,576), versus W's (1,2,16). These do not claim all residue differences are attained by one physical pair.

## 2. Complete first three dyadic bands for every transitive observer

With U=TT_c, c>=1, let a_j=v_2(s_j) in increasing order. The exact initial bands are:

    c=1: (0,3) (complete);
    c=2: (0,3,6) (complete);
    c>=3 odd: (0,4,4), every further exponent >=5;
    c>=4 even: (0,3,4), every further exponent >=5.

Thus a change of observer parity changes the precision threshold even though the rational rank grows regularly with c.

### Proof

u_1=1, u_2=2^c-2, u_3=3^c-3*2^c+3, u_4=4^c-4*3^c+6*2^c-4. Every u_j is divisible by j!, with nonexistent indices zero. B_11=3+u_2 is odd; B_12=2(1+u_2); B_22=4(1+3u_2+u_3), B_23=12(u_2+u_3), B_33=36(u_2+3u_3+u_4). B_1j=0 for j>=3. Clearing the first unit pivot changes only B_22 to

    4*(2+8u_2+2u_2²+(3+u_2)u_3)/(3+u_2).

For c>=3, u_2≡-2 mod8. If c is odd, u_3≡6 mod8, u_4≡0 mod8. The cleared B_22 and B_33 have valuation at least5, B_23 has valuation exactly4. All entries incident with rows/columns >=4 have valuation >=5 (the only low cross entry is B_34=6*24*(u_3+u_4), already divisible32; all others include two factorials >=4!). After dividing the residual by16 the only nonzero part mod2 is the invertible off-diagonal 2×2 block. Thus exactly two factors have exponent4 and none is smaller after the unit.

If c>=4 is even, u_2≡-2 mod16 and u_3≡4 or12 mod16, u_4≡8 mod16. The cleared B_22,B_23,B_33 each have valuation3 (use mod4 for B_22 and mod4 for sums in the other entries). Their normalized 2×2 block modulo2 has all entries1, rank one. Eliminate the B_22 pivot. The leading three-row determinant of W_U is

    (3+u_2)*[(1+3u_2+u_3)*(u_2+3u_3+u_4)-(u_2+u_3)^2]
      -(1+u_2)^2*(u_2+3u_3+u_4).

Inserting either of the two explicit residues for u_3 gives determinant8 mod16. Multiplying by (1!*2!*3!)² adds valuation4, so the leading three-row determinant of B is exactly valuation7. Therefore the third pivot has valuation 7-3=4. All couplings to higher rows before this last pivot are divisible32; clearing a pivot of valuation4 makes each higher entry change by a multiple of 2^(5+5-4)=64. Thus no later exponent can equal4. For the c=1,2 cases use the explicit Smith forms above. QED.

## 3. Observable consequence

On unrestricted integral normalized-profile differences, modulo16 an odd transitive observer c>=3 reads only the single unit channel, whereas an even observer c>=4 reads that channel and one extra bit. Modulo32 the first three channels give respectively 32*2*2=128 or 32*4*2=256 possible residues, and all remaining channels are still invisible because their valuations are >=5. An equality of rational rank alone misses this parity cliff.

100 exact modular Smith replays at c=1..100 via full factorial-scaled tridiagonal matrices and minimum-valuation elimination mod2^20 confirm every stated initial band (including the strict fourth-band inequality). The proof applies to arbitrary c.

Three historical hooks: S256 Gram positive substitution kernel, S253 integral seven-coordinate compiler, S255 ternary simple-pole versus nilpotent receiver. Peer Mac-mini's [named pair permanent receiver](https://github.com/eliottcassidy2000/each-problem/commit/e8ca06f18920ba2e7b5fe119e21d0b20be035d35) and Parmenides' sharp seam Smith rank distinguish unrestricted physical counts from a scalar marginal. Here real positive definiteness supplies rational rank, while the compulsory factorials cause distinct integral precision losses already at one observer. Complete later bands, actual norm-fibre realization and Chan–Pak remain open.
