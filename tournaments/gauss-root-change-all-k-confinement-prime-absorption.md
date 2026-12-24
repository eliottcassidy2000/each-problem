# All-root-change confinement and exact alternating residue scar

Transfer KPS S15, [THM-4916 block mixing and two-J cascade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md#21-the-closed-form-for-every-odd-prime-proved-letter-count-model). Extend the fixed-letter-count model to every fixed k. No height-weighted or cutoff conclusion.

After each long O/Z block classify state mod odd prime p:
- A_d: d nonzero, (D,U) independent uniform, E=0 or d equally likely (source M1).
- B: d=0,U nonzero,E=0,D uniform (M2).
- C_r: d=U=E=0,D=r nonzero.
- Z: all zero.

Let A=sum A_d and C=sum C_r, initial A_1=1. For fixed k, the weighted at-most-k law is dominated by exactly k J, and the k+1 block lengths have the uniform composition law. The source's mixing proof extends to fixed k: each block grows in probability, and periodic residues of its length are averaged in the composition. More specifically, the only possibly periodic U in B is always nonzero and D becomes uniform independently of its exact U; d!=0 mixing is the source's M1, and the frozen class is exact after one letter. Thus only these lumped states are needed. No joint limit of original finite word length with varying p,k claimed.

From A_d, J maps D!=0 to a new nonzero d'=D, each d' with prob 1/p; D=0,U!=0 gives B with (p-1)/p²; D=U=0 gives Z with 3/(4p²) and C_{-d} with 1/(4p²), using M3 and the unbiased E. From B, J gives each A_{d'} with 1/p, B with 1/p. From C_r, J makes U=d=r, hence A_r; Z absorbs.

The exact recurrence from (A,B,C,Z)=(1,0,0,0) is
    A'=(p-1)/p*(A+B)+C,
    B'=(p-1)/p²*A+B/p,
    C'=A/(4p²),
    Z'=Z+3A/(4p²).
Normalized residue factors L_k(0)=A_k+B_k+pZ_k, L_k(r)=A_k+B_k+p C_{k,r} for r!=0, since F is uniform in A/B and fixed in C/Z. The formulas at k=1,2 recover the archive. For p=3, L_k(0) at k=0..5 is 1,1.138888889,1.259259259,1.363940329,1.461762689,1.553624162.

Named recurrences a'_r=(A+B)/p+c_r, c'_r=a_{-r}/(4p²). Centering across nonzero r gives a_{k+2}(r)=(4p²)^(-1) a_k(-r) for the centered coordinates. With initial delta at 1 and c_0=0, all nonzero bins are exactly uniform at every even k. At k=2j+1,
    C_{k,r}-C_k/(p-1)=(4p²)^(-j-1)*(1[r=(-1)^(j+1)]-1/(p-1)).
This is an alternating -1,+1,-1,... residue scar with amplitude p/(4p²)^(j+1) in normalized L measured against any other nonzero bin.

Absorption: from any nonabsorbed state the chance of Z within two steps is at least 3(p-1)/(4p³), hence survival <=(1-3(p-1)/(4p³))^floor(k/2). B_k<=1/p by induction, C_k<=1/(4p²). Thus A_k=1-Z_k+O(1/p) uniformly in k. Solve scalar stable recursion for 1-Z_k to get (1-3/(4p²))^k+O(1/p), uniformly by summing errors geometrically. Let p grow with k/p²->tau after taking the letter-count limit for each p,k: Z_k->1-exp(-3tau/4), and L_k(0)/p has that same limit. This is an exact single-prime confinement clock, not prime supply nor physical integer coverage.

Archive lenses:
- [Carmichael word chamber](https://github.com/eliottcassidy2000/math/commit/a6c471c45a4395bc985dbd603a9b278cef5adb02), literal root-change budget.
- [Composite digit filtration](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be), one persistent residue can freeze future reads.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), scalar concentration hides reflection.
- [Shannon's joint p-adic inflation](https://github.com/eliottcassidy2000/each-problem/commit/14e7b044e7f953fcbe9741aa91f2323019c70fd0) cautions against multiplying marginal factors. Common physical letters couple the primes.
