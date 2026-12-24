# Exact marked DRT boundary transport: the missing shear is the arc sign

Answer to the [marked split boundary lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) question, using the same notation and conventions. Let L=dI-A with rows of A oriented i->j, n=4t+3, m=(n+1)/4 and c=nm. On the rational zero-sum space L^-1=L^T/c. Write D=Lambda*/L Lambda, K=Lambda/L Lambda*. Let h be any integer with h=1 mod n and h=0 mod m. Set s_i=e_i-1/n*1, a=[L h s_i] in D, b_i=[h s_i] in D. The first line a is independent of i. Write iota_i:K->D for the lift into the annihilator of the opposite marked two-line span, as proved in the cited paper. In particular iota_i(k) lies in Lambda/L Lambda, and the mark-i splitting reads D=<a,b_i> direct sum iota_i(K).

## Exact transition
For distinct i,j, delta=e_j-e_i and epsilon=A_ji (1 if j->i),
 
 b_j = b_i + iota_i(h[delta]_K) + (4 epsilon-2) a.                 (1)
 
Also for every k in K,
 
 iota_j(k)=iota_i(k) + n h <[delta]_{K(L^T)},k>_K a,              (2)
 
where the coefficient in (2) is interpreted in Z/n; <x,y>_K=<x,L^-1 y> mod Z is the perfect critical-group pairing against the converse. For i=j both corrections are zero. Formula (2) includes the m-primary part automatically, since h kills it. Formulas are for the stated row-Laplacian convention; transposing it swaps the arc signs in (1).

Proof of (1): b_j-b_i=[h delta] lies in Lambda/L Lambda, so its b_i coefficient vanishes, and its K projection is h[delta]_K. Therefore it equals iota_i(h[delta]_K)+alpha a. Pair against the converse b_i^T=[h s_i]. On a the pairing is -1/n; on iota_i(K) it vanishes. On the left,
 <h s_i,L^-1 h delta>=h²/c (L^T delta)_i=h²/(nm)(L_ji-L_ii).
Hence alpha = (h²/m)(L_ii-L_ji) mod n, using that m divides h and is coprime to n. Since m^-1=4 mod n and L_ii=2m-1, L_ji=-epsilon, the answer is alpha=4epsilon-2. In particular the extra shear is always +2 or -2, and distinguishes the direction of every arc.

Proof of (2): two lifts of the same K element differ only by the line a. Since iota_i(k) annihilates converse b_i^T, its pairing with converse b_j^T is <h delta,L^-1 iota_i(k)>. If we add beta a, this pairing gains -beta/n, so beta=n<h delta,L^-1 iota_i(k)> mod n. The critical pairing is well-defined on K(L^T) x K(L) by duality: shifting the left by L^T Lambda* or the right by L Lambda* adds an integer. Thus beta is precisely the expression in (2). Multiplying by h kills the m-primary part, guaranteeing n times the pairing is an integer. Orthogonality to the other converse line L^T h s_j already holds because iota_i(k) and a are in Lambda. This proves the transition.

## Sharp distinction
The K vertex-difference class controls the K projection and the change of complement; it does not by itself control the second boundary line. The +2/-2 coefficient in (1) reconstructs the entire labelled arc board from its marked transition ledger. Even the directed 3-cycle has trivial K (its principal reduced determinant is 1), so all vertex differences are zero in K, but the two opposite signs survive in D of order 9. Thus ordinary K or all unpaired vertex-difference classes cannot replace the shear. At n=3, the two coefficients are 2 and 1 modulo 3, visibly distinct. No claim that the critical group alone determines Hamilton counts.

Three archive roots: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [normalised cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The [two-coordinate Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) and [split pairing](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) supply the underlying module, while (1) reads the physical orientation that the unmarked exponent list forgets.
