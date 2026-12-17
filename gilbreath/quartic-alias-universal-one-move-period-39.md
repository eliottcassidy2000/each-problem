# Quartic alias wheel: the universal one-move period is 39

The [period-seven switch](https://github.com/eliottcassidy2000/abstract-structures/blob/99c1c21e4153614e1319cd07dc1883b8888e0ed5/concepts/guarded-computation/gilbreath-quartic-palette-switch-least-period-seven.md) chooses a favorable intercept. Keeping the original quartic wheel and allowing **at most one local change per checkpoint**, what period suffices at **every** intercept? The exact answer is **39**. The schedule can depend on the intercept.

## The moves and the two finite checks

The legal maximal palettes form four ternary coordinates. At each pair, −,0,+ represent choosing the left request, neither request, or the right request, respectively. A move changes one coordinate by one (−↔0↔+), or stays put. A request on one side is never exchanged for the opposite request in one step. Write a palette as an eight-bit integer with bits in order 60,62,66,68,−30,−28,−24,−22.

For the [fixed wheel](https://github.com/eliottcassidy2000/math/blob/452fb5d48fcaed01bce634019652b8c089512b5f/research/gilbreath-quartic-alias-sharp-checkpoint-waiting-times.md), take W=15015 and f(j)=j⁴+3j. There are 224 shift rows which can kill even the eight core offsets. In their named legality table, at shift s let A be the core-owner coverage by the primes other than 13 and B be the new-offset coverage by all wheel primes. Palette e is stopped exactly when 255 xor e is contained in A and e is contained in B.

For a period n, let g=gcd(n,W). A palette at residue j mod n must be safe at every original wheel address congruent to j mod g, by CRT. Intersect the safe masks for each residue modulo g. In this g-layer graph, multiply the allowed moves with that mask at every step; a return to the starting state after n steps is exactly a legal repeating schedule. The replay obtains 13,629/15,015 admissible intercepts at periods 13 and 26, and all at 39. For the other possible gcds below 39, already b=0 produces an empty safe mask: the first empty residues for g=1,3,5,7,11,15,21,33,35 are respectively 0,0,0,3,6,1,3,17,3. At 13 and 26 the common failure b=3 has nonempty local masks but no allowed closed walk. Thus the universal obstruction is genuinely about gluing moves, not just about finding one legal palette per checkpoint.

There is also a width bound if no short period is prescribed. A single menu of **eight** states, {45,75,105,120,150,180,225,240}, works at every intercept with a W-periodic walk of single moves. No menu of at most **six** works uniformly. One can discard disconnected menus, since any schedule stays in one component and a connected smaller menu can be enlarged to one of size six. Of the 163,104 connected six-state menus, 8,640 have no single shift that stops every state. Every one of those 8,640 still fails the motion test at some intercept. The motion test itself only visits the 224 possible stop rows: across a gap k use k steps of the menu adjacency; for gaps at least |S|−1 every member of a connected menu can reach every other member. This reset also makes the cyclic check exact. The lower bound doesn't rely on the width-eight witness or on period 39. The remaining width-seven case is separate.

These are exact statements for the modular wheel, not constructions of prime runs or a proof of Gilbreath.

Replay: [standalone JavaScript](quartic-alias-universal-one-move-replay.js).
