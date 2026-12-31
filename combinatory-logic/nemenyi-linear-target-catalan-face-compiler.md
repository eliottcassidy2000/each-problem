# Exact Catalan face of the non-erasing cube: constructive linear tree compiler

Companion to [free associative observer](https://github.com/eliottcassidy2000/each-problem/commit/a098f82da0610ce129fff7312f50bc9a2945ba36).
Source [WeakBases.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean), BStep, varCount_mono and no_B_in_SCWTI (RightVarLe1).

Fix n distinct named marks x1,...,xn. A target is any full binary application tree with exactly these leaves once each, no remaining combinators. Ask for a closed term F in the indicated basis such that F x1...xn reduces to that target. We do not ask for arbitrary contexts or erasing functions.

1. In {S,I} there is exactly one target: the input-order left comb. More generally without B,J every such target is a left comb, regardless of C. Indeed variable count starts and ends at n. No non-erasing forward step can decrease it, so every step is count-preserving. The source's rightVarLe1_bstep_eq then shows every application right child holds at most one named variable; a target without constants must consequently be a left comb. Without C,T,J the previously proved last-occurrence order forces x1,...,xn. I realizes the left comb. The same argument applies with W permitted.

2. In {S,B,I} or {B,I}, precisely the Catalan number C_(n-1) of input-order binary bracketings is realized. The last-occurrence observer excludes every other permutation. A linear constructive compiler realizes all these bracketings without S, W or duplication.

For k>=1 let P_1=B, P_(k+1)=B P_k (so exactly k B leaves). Given F on m arguments, P_k F applied to m+1 arguments reduces to
F x1 ... x_(k-1) (x_k x_(k+1)) x_(k+2) ... x_(m+1).
Proof by induction on k: base B F u v -> F(u v); step B P_k F x1 -> P_k(F x1), then apply induction. Starting F=I, repeatedly expand any chosen leaf of the current target into two children, replacing F by P_k F at its current leaf index. This builds an arbitrary ordered full binary tree, in n-1 expansions. Every true reduction is linear in the named input marks. No assertion of minimal program size is needed. A simple right-first preorder of internal vertices gives sum of k equal to (n-1)+sum_{v internal} number of right edges on the path to v, because unexpanded left siblings of the ancestors are the only earlier leaves. Thus the code has at most 1+n(n-1)/2 combinator leaves, and often less. The source's no-right-nesting obstruction is therefore saturated on this whole linear-target sector, not just on the one B witness.

3. Adding C to B,I realizes all n! C_(n-1) named full binary targets. Set Q_1=C, Q_(k+1)=B Q_k. Q_k F swaps arguments k,k+1 before F sees them: the same induction starts from C F u v -> F v u. Compile the desired bracketing as above and then precompose the necessary adjacent swaps. Every permutation is achievable. The additional compiler uses at most n(n-1)^2/2 B/C leaves by inversion sorting, so the number of leaves is polynomial in n. The no-B+C face has only left-comb targets; this argument deliberately does not assert completeness of attainable permutations on that face.

These exact target counts isolate the three axes for linear normal outputs: identity supplies the one-leaf base, B supplies the Catalan space of parent/child bracketings, C supplies the symmetric group of named leaf orders once B is available. For n=3 the ordered target count is 2; adding leaf permutations gives 12. These are different coordinates from the two-mark associative 3→5 register. Independence here is a structural theorem rather than a numerical matching.

## Physical tree analogy and limitation

The leaf-splitting history is a partial-order linear extension of the internal-node ancestry poset. All legal schedules compile the SAME named binary tree, and changing expansion position changes the program size, not the target. This is a model of how a higher-order local substitution law generates tree structures, analogous to the earlier legal polygon peel and the Collatz marked ancestor forest. An inverse Collatz history is not thereby a combinator reduction: to transfer a well-foundedness result one must preserve both the named addresses and the actual arithmetic steps. Likewise the Catalan bracketings over a fixed order have the same one-path transitive tournament quotient, so Chan–Pak needs an additional observer and a physical lift.

No claims about arbitrary HNF, undecidability, or non-linear target classification; these results are elementary source-law deductions and explicit compilers, not a Lean rerun.

Independent normal-order replay: every one of 197 ordered tree shapes through seven leaves, and all 1,815 shape-permutation targets through five leaves, reduced to the exact chosen target using the explicit compilers. These finite checks supplement the all-n proof.
