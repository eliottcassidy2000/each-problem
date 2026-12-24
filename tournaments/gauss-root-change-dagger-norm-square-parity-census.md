# Exact quadratic norm of the dagger chamber; one odd multiplicity in every square interval

Transfer KPS S14, [THM-4904](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/PROOF.md). The source's parity law identifies dagger-fixed prefixes, but only gives a square-root count bound. A single symmetric integral form makes the values explicit for all K and proves complete injectivity of the K=0 chamber. It counts odd multiplicities, not singletons.

## Bilinear adjoint

Use column state x=(D,E,U,d), t=(1,0,2,1), F=(1,-1,1,0)x and the source's three birth matrices
```
O = [[1,0,0,0],[0,0,0,0],[0,0,2,0],[0,0,0,1]]
Z = [[1,-1,1,0],[0,0,0,1],[0,0,2,-1],[0,0,0,1]]
J = [[1,-1,1,0],[1,-1,0,0],[1,0,1,0],[1,0,0,0]]
Q = [[0,0,0,1],[0,1,0,-1],[0,0,1,-1],[1,-1,-1,1]]
```
Direct multiplication gives O^T Q=Q Z, Z^T Q=Q O, J^T Q=Q J=diag(1,-1,1,0), and t^T Q=(1,-1,1,0). In particular Q is unimodular, det Q=-1; it has signature (3,1) by writing x^TQx=(U-d)^2+(E-d)^2+2Dd-d^2. If x=M_A t, reversing A and exchanging O,Z is exactly the Q-adjoint product. Hence

    F(t.A A^dagger) = x^T Q x = (U-d)^2 + 2d(D-E) + E^2;
    F(t.A J A^dagger) = x^T QJ x = D^2-E^2+U^2.

These exact integer formulas hold for every A, including arbitrarily many J. They give a signed three-square read on the central-J chamber and a hyperbolic plane plus two squares on the even-J chamber. They neither imply a positive-prime supply result nor make the forms injective with J.

## Sharp zero-root parity census

For J-free A, d=1, E=0 or 1, and h=U-1 follows h->2h+1 under O and h->2h under Z, starting at h=1. Thus A is simply the binary suffix of h, for every h>=1, with O=1,Z=0. The norm is

    N_h=h^2+2D-E.

The source's physical invariants D-E>=1 and D-E+1<=U imply 2D-E>=2 and 2D-E<=2h+E<=2h+1. Thus

    h^2 < N_h <= (h+1)^2.

All the N_h are strictly increasing, one per half-open square interval. This establishes exactly one dagger-fixed word per value in its image; there are no cancellations between fixed words. By THM-4904's parity law M_0(N) = [N=1]+Fix_0(N) mod 2, the *entire odd-multiplicity set above 1* is {N_h:h>=1}. Its counting function is floor(sqrt X)-1 + [X>=N_floor(sqrt X)] for X>=1, hence sqrt X+O(1). At X=2^(2a) it has exactly 2^a-1 elements. This counts odd multiplicity, including 3,5,...; the singleton question is still open. In particular the known ~half of chamber values observed to be singleton should not be identified with this parity census.

First N_h: 3,9,11,25,31,45,51,81,91,117,127,165,179,213,227. For h=2^(a+1)-1, A=O^a and the formula is h^2+2; for h=2^a, A=Z^a and the formula is (h+1)^2. These recover the source's two-run Mersenne/repunit diagonals. For an odd target N>1, find the unique h with h^2<N<=(h+1)^2, i.e. ceil(sqrt N)-1. Decode h in binary and run its O/Z state; equality of N and N_h decides multiplicity parity in O(log N) matrix steps, with no enumeration of words. The square interval is sufficient only after this named check.

## Replay

Enumerated all ternary A through length 9 and both central choices (59,048 norm equalities), plus h=1,...,4095 for the square intervals and strict order. The proof is the four-by-four matrix identity and the inherited physical inequalities; the finite replay is secondary.

## Archive lenses
- [Source adjoint and Carmichael chamber](https://github.com/eliottcassidy2000/math/commit/a6c471c45a4395bc985dbd603a9b278cef5adb02) keeps the physical budget.
- [Paired reversal rank gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526) points to an actual symmetric form, not just equal endpoint counts.
- [Two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) distinguishes a boundary correction from the main square.
- [Fermat's named moment inverse](https://github.com/eliottcassidy2000/each-problem/commit/769d3a86fe22e68fe41e3da9ff3b3995f2691c57) likewise recovers a marked register from otherwise coarse readings. Here the square interval locates the only possible fixed word; the signed norm decides its occurrence.
