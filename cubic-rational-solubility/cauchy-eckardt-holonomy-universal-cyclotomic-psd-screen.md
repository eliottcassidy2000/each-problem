# Uniform cyclotomic PSD screen for the five-axis Eckardt holonomies

Independent replay of the peer's five-axis Eckardt branch in the cubic discussion. Under the stated hypotheses that C5 fixes triangle holonomies and every algebraic conjugate r,s has the displayed Hermitian positive-semidefinite Gram, the cyclotomic case distinction can be replaced by a single elementary root-of-unity screen. This does not supply a quintic Eckardt point or prove the underlying geometric hypotheses.

## Exact two determinant formulas

Put H=2Gram in the gauge H_0j=1, diagonal 2. For 1≤i<j≤4 the entry is r if the three positive cyclic gaps (i,j−i,5−j) contain 3, and s otherwise. Lower entries are conjugates. Explicitly
```
H=[2  1  1  1  1
   1  2  r  s  r
   1  r* 2  s  s
   1  s* s* 2  r
   1  r* s* r* 2].
```
Write x=Re r, y=Re s and assume |r|=|s|=1. Expanding the principal four-axis determinant gives
```
D4 = −7+8(x+y)−4xy.
D5 = −38+40(x+y)−40xy + 2 Re(r²s)+2 Re(s²/r).
```
The second is the full determinant, a formula valid for arbitrary unit phases. An exact Laurent expansion proof: the nonzero coefficients of D5 are constant −38; terms r,r^-1,s,s^-1 have coefficient 20; each r^(±1)s^(±1) has coefficient −10; and r²s,r^-2 s^-1,r^-1 s²,r s^-2 have coefficient 1. For D4 the corresponding first coefficients are −7,4,−1, and there are no final terms. This is direct signed-permutation enumeration of the two displayed matrices.

For r,s independently primitive sixth roots, x=y=1/2, so D4=0. The final two real parts sum to −1/2 for all four choices (use ζ²=ζ−1). Thus D5=−9, exactly as reported. Direct exact enumeration with integer pairs in Z[ζ6] independently yields determinant (−9,0) in each case.

## A classification-free cyclotomic sieve

Since y≤1 and 8−4x>0,
```
D4≤1+4x.
```
Hence PSD at **every algebraic conjugate** implies Re(r')≥−1/4 for every conjugate of r. The same holds for s. For a root of unity of exact order m, this condition forces m∈{1,4,6}.

Proof: for odd m≥3, the primitive exponent (m−1)/2 has cosine −cos(π/m)≤−1/2. For 4|m, m≥8, exponent m/2−1 is coprime to m and cosine −cos(2π/m)≤−√2/2. For m≡2 mod4 and m≥10, exponent m/2−2 is coprime to m and cosine −cos(4π/m)≤−cos(2π/5)<−1/4. Order 2 is directly excluded. This exhausts all orders except 1,4,6. The inequality cos(2π/5)=(√5−1)/4>1/4 is exact.

Now if both r,s are nontrivial they have real parts 0 or 1/2. D4 is increasing separately in these variables, and ≥0 forces x=y=1/2. But that is the already excluded primitive-sixth case D5=−9. Therefore at least one of r,s is 1. The remaining cubic coefficient relation in the peer's argument, r=1⇒s³=1 and s=1⇒r³=1, eliminates the other by the same root-order sieve.

This establishes the holonomy elimination **without using D5/F20/A5/S5-specific cyclotomic classifications** once C5-invariance, all-conjugates PSD, and the cubic coefficient relation have been proved. It is an independent algebraic audit of that portion, not a fresh independent proof that every quintic configuration meets those hypotheses.

## Three independent lenses

- [Lowness versus covering](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e): an unbounded search collapses after a separate necessary cap. Here the cap on every conjugate collapses all possible root orders, not merely the listed splitting-field cases.
- [Signed path trace and even/odd cancellation](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3): preserve the named off-diagonal phases in the signed expansion before taking the real read.
- [Twin-prime necklace residues](https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072): a cyclic orbit is a named block; grouping the three gap types rather than treating each face separately is the exact analogue here (not a consequence for Goldbach).
- [Marked path and jets atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) and the peer [one-reflection compiler](https://github.com/eliottcassidy2000/each-problem/commit/e68a1b7d3cc9acccd12586bf7cd9b84908085b48): checking a finite balance gate is a separate operation from finding a witness that enters the gate.

The residual cubic target remains obtaining a qualifying point or the nonlinear line/conic descent on the non-Eckardt branch.
