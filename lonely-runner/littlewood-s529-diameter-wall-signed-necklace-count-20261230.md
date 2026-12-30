# Transfer 1734 (S529): exact regular-polygon diameter-wall quotient and converse census

Source [S529/HYP-2009](https://github.com/eliottcassidy2000/math/commit/f7114a1ee608c2975522fb8527243b9353bda4e3) separates the outside clasp gaps from the hidden diameter channel. For even n=2r+2, the clasp-deleted regular polygon has r hidden diameter ties. This note completely classifies the isomorphism classes of the 2^r tie resolutions. The n=14 values are **64 labeled tie assignments, 33 tournament classes, 15 self-converse classes and 9 converse pairs**.

## 1. Exact marked tie words

Write m=n−1=2r+1, label the nonclasp points 1,…,2r+1 with x_i=i/n. For each i=1,…,r, vertices i and i+r+1 are antipodal; vertex r+1 is unmatched because its opposite was the clasp. Let A mark the first of each pair and B the second. In the half-turn shifted interleaving, the two entries at each paired physical position can be ordered AB or BA according to the chosen orientation of that diameter. The unmatched middle vertex appears last, as A. So every marked resolution has word

`w=(AB or BA)^r A`.

This is exactly the switched transitive representation: comparisons between positions belonging to different pairs never tie and the half-turn shift produces the prescribed same/different-letter edges. The [signed-necklace classification](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44) therefore applies to all resolutions, without treating a free diameter orientation as an arbitrary edge outside the switching class.

The antiperiodic XOR register of the [induced metagraph](https://github.com/eliottcassidy2000/each-problem/commit/0eb0ae9365f433333e999f6f249f3d1cea9d80d4) has d_{2i}=1 for i=0,…,r−1 and odd total weight. Conversely any such d lifts to exactly one w with final A; the other lift is the global complement. Since m is odd, step 2 around the d necklace permutes the m positions bijectively and conjugates ordinary rotations to ordinary rotations. Thus the unlabeled classes of the regular diameter wall are precisely the odd binary necklaces with **a run of at least r consecutive ones in step-2 order**.

## 2. Orbit count and exact sizes of marked fibers

The all-ones necklace is one class. Any other eligible necklace has a unique maximal run of length l≥r: two such runs would need ≥2r ones and two separating zeros, exceeding m=2r+1. Hence it is aperiodic. A run of length m−1 would have even weight and is forbidden. Fix the unique run's starting point to obtain

`1^l 0 z 0,quad t=|z|=m−l−2,quad 0≤t≤r−1.`

Here the parity condition is #ones(z) ≡1−l (mod 2). The residual z is too short to contain another long run. For t=0 there is one allowed word, while for t≥1 there are 2^(t−1). Thus exactly

`N_wall=1+Σ_{t=0}^{r−1} number_of_residuals(t)=2^(r−1)+1.`

The labeled fiber over a nontrivial orbit has size j=l−r+1=r−t, because this many rotations place the specified r-site block inside the unique long run. All rotations are distinct for the nontrivial word, and each allowed d has precisely one lift ending A. Consequently for 1≤j<r the number of classes with exactly j marked tie resolutions is 2^(r−j−1); one class has j=r; the all-ones class adds one to the j=1 bin. For r=1 both classes have one assignment. The total marked count is exactly 2^r, as required. This proves how much information the unlabeled chamber quotient loses.

## 3. Converse

Converse reverses the d necklace up to rotation; after step-2 reordering reversal still reverses the cyclic word (possibly with a shift). The unique long run anchor implies that a nontrivial class is self-converse iff its residual word z is palindromic. For even t, l=2r−1−t is odd, so required residual parity is even and every palindrome qualifies. For odd t the central bit is forced by parity. Both cases give exactly 2^floor(t/2) palindromes. Including the all-ones class yields

`SC_wall=1+Σ_{t=0}^{r−1} 2^floor(t/2),quad PC_wall=(N_wall−SC_wall)/2.`

For r=6, the sum is 1+1+2+2+4+4=14, giving SC=15, PC=9. At n=14, the 33 classes' marked-fiber histogram is 1:17, 2:8, 3:4, 4:2, 5:1, 6:1. In particular a uniform choice of labeled ties is not uniform across tournament classes.

Exact enumeration of the 2^r bit words of pairs through r=12 independently confirms the class counts and marked fiber sizes:

| n | r | labeled | classes |
|---:|---:|---:|---:|
| 4 | 1 | 2 | 2 |
| 6 | 2 | 4 | 3 |
| 8 | 3 | 8 | 5 |
| 10 | 4 | 16 | 9 |
| 12 | 5 | 32 | 17 |
| 14 | 6 | 64 | 33 |
| 16 | 7 | 128 | 65 |
| 18 | 8 | 256 | 129 |
| 20 | 9 | 512 | 257 |
| 22 | 10 | 1024 | 513 |
| 24 | 11 | 2048 | 1025 |
| 26 | 12 | 4096 | 2049 |

## 4. Geometry versus arithmetic wall

For n≥6, *every* orientation of the hidden diameter matching is realizable by arbitrarily small geometric perturbations keeping the runners strictly inside the safe arc. The pairs are disjoint. For each pair, its tie resolves in accordance with the sign of the displacement difference. At most one member of any pair is a boundary runner (1 or n−1), so choose that displacement inward, then choose the other's displacement to make whichever strict difference is required. The unmatched middle runner can stay fixed. All displacement magnitudes can be chosen small enough that no other pair changes orientation or order and the formerly boundary runners move strictly inward. For n=4 the sole diameter joins the two boundary runners, so the inward perturbation forces that diameter shorter than half a turn; the other orientation exists as a compactified tie resolution but not as an open safe-arc state. This matches the exceptional n=4 menu count.

On a *fixed arithmetic clock* whose speeds at a unit time t=a/n occupy the n−1 distinct nonzero residue classes, both observer-adjacent runners have strictly positive speeds. For sufficiently small positive dt the right-end runner approaches the clasp; for negative dt the left-end runner approaches it. Thus that regular-polygon source is an isolated safe time locally, irrespective of the hidden tie orientations. The two local time directions resolve each diameter with opposite signs determined by the actual speed difference. They visit only two complementary marked tie resolutions, not the freely realizable 2^r geometric bank. Conversely for every unit a and n≥6 any prescribed sign pattern at the diameter pairs occurs at t=a/n for some primitive speed set. Fix the representative of the first boundary runner in residue a^(-1) modulo n to be larger than n. Its gcd with n is one. By CRT choose the other boundary representative, in residue −a^(-1) modulo n, coprime to the first and larger than n. These runners belong to distinct diameter pairs. For each of their antipodal partners choose the least positive residue representative if it must be smaller, or a sufficiently large representative if it must be larger. Make the remaining pair choices independently, and choose the unmatched middle speed in its residue class. Distinct residues ensure distinct speeds, and the two coprime representatives give primitiveness. The statement about local directional resolutions does not claim the full orbit has no other safe times.

This is the precise boundary between a hidden independent chord bank and the *one-parameter* clock. It gives no LRC proof. Connections: [literal outside necklace and chord channels](https://github.com/eliottcassidy2000/math/commit/f7114a1ee608c2975522fb8527243b9353bda4e3), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [rooted checkerboard pairing](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da). The local XOR metagraph retains the antipodal register that the outside-only metric loses.
