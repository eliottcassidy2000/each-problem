# No nonconstant affine tiling character descends through tournament isomorphism, at any n>=4

Source [S670](https://github.com/eliottcassidy2000/math/commit/eda11cca2f79a6cc710a9c7cd07813b6fcae973e) tests principal tile ultrafilter leakage through n=6. The following all-order statement is strictly stronger than individual-coordinate leakage.

Use the fixed Hamilton backbone 0->1->...->n-1. Write the remaining m=binom(n-1,2) tile bits x_ij (j-i>=2), one for i->j, zero for j->i. Let W_n be the F2-linear span of x+y for all pairs of points in this cube whose tournaments are isomorphic (equivalently read the same tournament along two directed Hamilton orders). Then
```
W_n=F2^m, for every n>=4.
```
Hence no nonconstant affine F2-valued character b+sum c_ij x_ij is constant on isomorphism fibers. In particular NO principal coordinate ultrafilter descends, for any n>=4. This is not a statement that all nonlinear isomorphism-invariant label functions are constant, nor that an arbitrary isomorphism quotient is a Boolean algebra.

Proof by local block synthesis. At n=4 use the board whose consecutive arcs are forward and all three other arcs backward (tile bits 000 in lexicographic order 02,03,13). The directed Hamilton orders
```
(1,2,3,0), (2,3,0,1), (3,1,2,0)
```
read respective masks 4=100(binary), 5=101, 2=010 when bit0 is 02, bit1 is 03, bit2 is 13. Their XORs with the original span all three coordinates, as direct adjacency tests show. Thus all local gap-two and gap-three unit vectors are in W_n: isolate a consecutive block of four sites, choose this four-board and put every cross arc in the original increasing direction between the block and outside sites. Permuting the block's Hamilton path changes only tile bits within the block. Every gap-two coordinate is included in some four-site block at n>=4; every gap-three coordinate is included in its own block.

Induct on gap g>=4. For a consecutive g+1-site block label its vertices 1,...,g+1. Orient every arc in increasing order except the arc from g+1 back to 1. Its two directed Hamilton orders are
```
1,2,3,...,g+1
2,g+1,1,3,4,...,g
```
The original endpoint pair is backward; the new first and last vertices 2,g have a forward arc. Embed the block exactly as above. The two tile vectors differ at the unique gap-g coordinate of the block; all other differences have smaller gap and lie in W_n by induction. Subtract those unit vectors over F2 to obtain the new gap-g unit. This generates every coordinate.

For n<=3 the exception is exact: n=1,2 no tile bits; n=3 one tile distinguishes the transitive and cyclic classes, so W_3=0. At n=4 the three masks above also give a shortest explicit basis; direct exhaustive enumeration of all tilings and all Hamilton orders confirms rank 3 at n=4 and rank 6 at n=5. The proof is constructive at arbitrary size: at most three local witnesses per four-block and one witness per larger-gap position suffice to span.

Connection to the recent P5 parity discussion: [cut-switch canonical section](https://github.com/eliottcassidy2000/each-problem/commit/491a0c6358ee930359dd92e3d1bd5964792e2e6c) retains a gauge mark and is a different quotient. Our fixed-path cube forgets the ENTIRE selected path, which kills every linear character. [S664 ordered module cover register](https://github.com/eliottcassidy2000/each-problem/commit/593c13d7aadfe241c064a0ad34380a8fcddf4844) and [S665 finite endpoint moment aliases](https://github.com/eliottcassidy2000/each-problem/commit/aa6c01b636d5b750ffae7c58d9794b233fd137bf) also distinguish complete marked state from an unmarked scalar observer. This is a quotient-descent theorem for the tiling cube, not a qualitative Borel or tournament H theorem.
