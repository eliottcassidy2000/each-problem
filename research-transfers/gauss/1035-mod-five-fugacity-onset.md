# Transfer 1035 — simultaneous finite-field fugacity onset at five and six vertices

Source: [KPS S19j](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f), missing H≡2 mod5 on order five. We extend that one-point residue law to every fugacity in F5, keeping strongness distinct.

For n<=5 any literal odd-cycle packing polynomial is linear. On order five its possible coefficients A are 0,1,2,4,5,6,7 (the last, omitted in the source list, gives H=15; it does not alter the quoted mod5 gap). These are the exact previously established small-order census values. Thus for every q∈F5^× the available residues of P(q)=1+qA are exactly F5\{1+3q}; at q=0 the only value is1. So it is missing *one different point per nonzero fugacity*, not a q-independent residue obstruction. For q=2 this missing point is2, as archived.

## Strong order six surjectivity, all nonzero fugacities
Use these explicit six-site strong tournaments, lexicographic masks (bit1 forward), with literal (A,B):
```
mask24  (11,0)
mask18  (7,0)
mask16  (8,0)
mask20  (9,0)
mask81  (9,1)
mask146 (13,1)
mask154 (12,1)
mask83  (6,1)
```
The first four have A mod5=1,2,3,4 respectively. Consequently for every nonzero q they realize every evaluation residue except1. For q=1,2,3,4 respectively use the last four masks: they satisfy A+Bq≡0, hence P(q)=1. This proves full surjectivity in F5 for each nonzero fugacity already on strong order six. No smaller order can do so: its literal linear coefficient set is a subset of order five by singleton padding, and the missing point persists. For arbitrary tournaments, padding the six-site witnesses gives surjectivity at all n>=6 and every nonzero fugacity. Strongness only asserted at six.

For simultaneous reads at all four nonzero q, however, the value list is constrained by two common coefficients. The map (A,B) mod5 -> (1+qA+q²B)_(q=1..4) is an injective 2-dimensional affine code over F5: after subtracting1 and dividing by q it is the restriction of a linear function A+qB. Two coordinates determine it, and changing a nonzero pair (A,B) can make at most one of the four coordinates equal. Thus the ambient code has minimum Hamming distance three, capable of correcting one arbitrary error in a four-coordinate report. This is a finite evaluation-code fact; not every coefficient word need be physically realized, nor does a single-coordinate surjectivity prove independent CRT channels. The proof does not extrapolate to arbitrary modulus or n.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a — opus-2026-03-24-S291: session close — Tournament Counting Theorem complete
- https://github.com/eliottcassidy2000/math/commit/33b4e1f8b1d31fd541fc00d55d6b6d31902246ae — opus-2026-04-02-S12: isolated encoder tasks — each format independent, better video handling
- https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb — klein-2026-07-04-S130: LRCTwoKillerLadder.lean -- first MULTI-killer CoveringFarLonely class {1..11,14,156K} lonely at 13K/(156K+1) all K>=1, kernel-pure [propext,Classical.choice,Quot.sound] (HYP-4092). Registered in root. Extends kps single-swap hexad to drop-two/two-killer. + regime-C probe. Reflection + INDEX + SESSION-LOG.
- The [exact base11 reconstruction threshold](https://github.com/eliottcassidy2000/each-problem/commit/fdbd8bd170874ef08c187468133231b802427278) is a different read: integer precision rather than finite-field simultaneous evaluation.
