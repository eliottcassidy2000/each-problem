# The C3/Paley7 parity automaton determines its entire factor word

Archive [S268 dynamics open decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/dynamics/PROOF.md) derives exact elementary divisors and tests word injectivity through length14, but leaves the all-word decoder open. This closes it, using the opposite end of the word from the initial prefix recursion.

For a word w of lexicographic factors from {C3,Paley7}, let N be product of factor orders. The source invariant a(w) is sum of prefix products immediately before each 3; b(w)=3 times sum of prefix products immediately before each 7; and N=1+2a+2b. The F2 similarity class recovers N and a from elementary divisors (irreducible quadratic multiplicity). Both a,b>=0.

**Last-letter decoder.** If w=v3, N=3N_v and a(w)=a(v)+N_v; hence
`1/3 <= a(w)/N < 1/2`.
If w=v7, N=7N_v and a(w)=a(v); hence
`0 <= a(w)/N < 1/14`.
Both bounds use 0<=a(v)<N_v/2. The intervals are disjoint. Thus determine the last letter, divide N by 3 or 7, and subtract the new N from a precisely in the case 3. Repeat to N=1,a=0. Every genuine word is decoded uniquely. Conversely these integer steps give a complete membership test for an arbitrary proposed (N,a): reject if it is outside the two intervals, if the chosen division is not integral, if N<=0 or a<0, or if final a isn't 0. Every successful decoder reconstructs a literal word with exactly the submitted invariant. Reconstruct b=(N−1)/2−a and parity epsilon from the decoded length to test the full elementary-divisor data, if supplied.

This is linear in word length in arithmetic operations, no N×N matrix construction. Therefore F2 similarity distinguishes ALL different factor words in this infinite grammar, and in particular the associated tournaments. It does not assert similarity distinguishes arbitrary tournaments, or that H is determined by similarity in general.

**Geometric code.** The normalized address x=a/N has the two exact affine inverse branches of a separated interval system:
```
f_3(x)=(1+x)/3,
f_7(x)=x/7,
x0=0.
```
As the word is appended each new symbol acts by its f. On [0,1/2] their images [1/3,1/2], [0,1/14] have gap length 11/42. Every finite normalized address is in the attractor (zero fixed by f7), with the caveat that initial 7s produce the same normalized address as no initial 7s; N restores that missing prefix. The attractor of infinite reversed words has pairwise disjoint cylinder intervals and Hausdorff dimension the unique s in (0,1) satisfying 3^(-s)+7^(-s)=1. For completeness the cylinder cover sums lengths^s to (1/2)^s at each depth; for the lower bound use Bernoulli weights 3^-s and 7^-s. At any small scale select the first cylinders of length <=scale. Their lengths exceed scale/7, are disjoint, and an interval of length scale meets at most a constant number, so mass<=constant scale^s. This gives matching dimension without assuming equidistribution. This is an actual self-similar code for the automaton factor word, not the geometry of an arbitrary tournament class.

The two words at order21: w=37 has a=1,N=21 so a/N=1/21 in the last-7 interval; w=73 has a=7,N=21 so exactly 1/3, last-3. The decoder then reads the remaining letter.

Cross-links: S268's F2 parity block split, S255's exact ternary target automaton, S264's rational-base dipole word encoder, and the old Wythoff/Zeckendorf and decimal 6/7 Cantor addresses (different digit maps). The gap is an actual decoder for normalized matrix invariants, not a modular residue surrogate or evidence of Collatz convergence.
