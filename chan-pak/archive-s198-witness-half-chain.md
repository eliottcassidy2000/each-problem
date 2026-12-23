# Halving a physical witness bounds its certificate, not its existence

[S198’s physical bilinear grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md) removes at most two letters to halve a witnessed C2 count, and at most three for C3, outside the stated finite boundary. This descends an existing representation rather than selecting a representation for any given odd target.

If a descent remains in the relevant class until hitting a boundary count at least one, at most floor(log₂ H) halving steps occur from initial count H. Saving the removed words in reverse gives a certificate with at most (2\lfloor\log_2 H\rfloor) letters in C2 or (3\lfloor\log_2 H\rfloor) in C3, plus the base recipe and the choices of which source and port were edited. To turn this into a finite witness search one needs an effective finite boundary bank and an exact verifier for the marked edit—not a numerical reversal of halving. The underlying inequalities never guarantee that a prescribed H is reachable.

This makes the old Collatz first-hit distinction literal in the constructor: a decreasing measure certifies termination of a chosen path, whereas target coverage calls for an acquisition rule that chooses a physical source pair first.
