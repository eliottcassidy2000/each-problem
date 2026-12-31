# GLn transfer controller: sharp alternating-role dependency cone

Hourly source audit Dec31 03:15 UTC, pinned `constantterm/gln` SHA 9924a353b78b2920c20fdf585ae0e302d6206451. Read complete [Transfer/GreedyMatching.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/GreedyMatching.lean) (221 lines) and [Transfer/PermutationCut.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/PermutationCut.lean) (159 lines); reread the prior [mixing ledger](https://github.com/eliottcassidy2000/each-problem/commit/43380ede319ecd19f759ea2af5c195e0d75b2083) and the relevant [Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/Control.lean) interface from that pass. No Lean build or downstream formal port. This is a literal improvement of a local controller dependency bound, not a proof of abc or Langlands.

## 1. Role conditioning changes the ternary cone to a binary cone

In the source fr(r,j) is the free flag after r rounds of permutation-bank greedy matching. Each site has a two-bit control: one active bit and one role bit; active left and active right are mutually exclusive. Define

    L_r(j)=ty(j,false) AND fr(r,j)
    R_r(j)=ty(j,true)  AND fr(r,j).

The source definition fr gives these exact two recurrences for arbitrary permutations g_r:

    L_(r+1)(j)=L_r(j) AND NOT R_r(g_r j),
    R_(r+1)(j)=R_r(j) AND NOT L_r(g_r^(-1) j).

No approximation: on an active left vertex the source's right-role removal clause is false, and vice versa. An inactive vertex has both L and R false. Conversely the original free status is recovered from the role and corresponding L/R, with inactive vertices always free.

A fixed-role cone C_r^b(j) is recursively

    C_0^b(j)={j},
    C_(r+1)^L(j)=C_r^L(j) ∪ C_r^R(g_r j),
    C_(r+1)^R(j)=C_r^R(j) ∪ C_r^L(g_r^(-1) j).

Therefore each has <=2^r vertices. A path down through chosen nonidentity rounds must alternate signs, since each match goes from one shore to the opposite. The two cones share j, so their union has <=2^(r+1)−1 distinct sites. This is a sharper *static* dependency bound than the source dep_fr estimate 2*6^r; using the raw three-input recursion would only give 2*3^r.

## 2. All marked flags in the source View require just one union of two cones

The source hl(y,s) for s<D is exactly L_s(g_s^(-1)y) AND R_s(y). At s=D, mv is identity and hl(y,D)=L_D(y). Thus every earlier flag is contained in C_D^R(y) and the last flag in C_D^L(y). All original role bits for y are also in this union. Crucially the flags do NOT require independent copies of their cones at every time.

In Control.pc_of_node_view, View consists of these D+1 flags, the D+1 shifted literal values v((mv_s)^(-1)y), the local role, v(y), and the literal u. The v(y) is already counted at s=D. There is one extra literal for the output equality. Hence a sufficient static dependency arity for precisely the same function is

    2[2^(D+1)−1] + (D+1) + 1 + 1 = 2^(D+2)+D+1.

Compare the source arity(D)=(D+1)(4*6^D)+(D+1)+5. This reduces the dependency cone's exponential base from 6 to 2, and removes the repeated (D+1) charging of overlapping time cones. Applying the same plainNet_of_dep rule with the new dependency witness would replace the corresponding arity in all its users; no change to the matching, routing or tag semantics is needed. The overall transfer bound C uses 2^arity(D) and a polynomial prefactor. Together with the earlier O(Q log Q) mixing-bank result, the new double-log controller cost has coefficient ln 2 rather than ln 6 on the number of rounds (plus lower-order logarithmic terms), provided the local dependency proof is actually ported.

## 3. Sharpness for arbitrary permutation banks

The static type-bit count 2[2^(D+1)−1] really is optimal in the unrestricted dependency model, without restricting to specially chosen mixer permutations. Take J=(Z/3)^D, g_r adds one to coordinate r. Starting from j=0, a role cone contains just the vertices obtained by choosing a subset of rounds in decreasing order, moving one coordinate with alternating sign. Every subset gives a distinct vertex, and the left and right cones meet only at 0.

For any named non-root vertex in either cone, activate exactly the chain of sites along its chosen path, assigning alternating roles beginning with the specified root role. All other vertices are inactive. Only consecutive chain vertices can interact, each in its designated round, because any nonconsecutive pair differs in more than one coordinate. From the deepest vertex to the root, matches are tested in increasing time order. Changing the leaf's active bit toggles whether the preceding vertex has a free partner, which toggles each next prefix and finally the root's L_D or R_D. Changing the active leaf's role bit has the same effect, because it then has the same role as its only possible adjacent partner. The two root bits themselves are also essential. The complete View reconstructs L_D from its last flag, and R_D from its role and absence of an earlier flag. Hence each of the two independent type bits at every site in the union is an essential input of the complete View. This proves the type part of the bound is sharp, not just an artificial support cardinality. D+1 shifted data sites are distinct in the same example; independent literal data/auxiliary/output registers attain the full arity bound for the universal View-plus-output register. A particular choice of the output function psi need not use every coordinate.

An adaptive evaluator can first read the root role and use only its corresponding cone (inactive means every flag false), giving at most 2^D typed sites plus the data reads; this requires a different decision-tree net compiler and is not claimed to follow automatically from the source's static Dep abstraction.

## 4. Secondary exact cut economy

The source PermutationCut.perm_cut has two valid cut certificates, one per involution stage. With compatible alpha, write C_0,C_1 for the two round costs and B for wt(c none)*(card L+3w)−wt(alpha)w/4. Its own identity is C_0+C_1=2B+gamma W, where W is its named special-flag weight. Since both certify the same function, their minimum is exactly

    B + gamma W/2 − |C_1−C_0|/2.

The source currently uses B+gamma W in the final bound. Thus the coefficient of the special flag surcharge can be halved, with an additional explicit asymmetry refund, at this local interface. Incompatible alpha was already an identically zero summand by key_act. This is independent of the previous [Shannon scalar cut-price residual](https://github.com/eliottcassidy2000/each-problem/commit/eb6acfd6ae731a97968b6a91bc3c55dc57a141b1). The matching's actual active control count is also exact: cc_none is the disjoint union of every active right vertex and every unmatched left vertex, hence wt(cc none)=active/2+unmatched_left. Partner.card_fs and the source's role-bijection lemmas already supply the counts. The inequality in wt_cc need not lose any amount at this stage. These local improvements retain all named masks; porting them to whole-transfer constants remains a separate Lean task.

## 5. Replay and cross-archive lenses

1,180,800 exact typed-flag comparisons against the original three-input recursion (n=1..40, D=1..8, twenty deterministic pseudorandom rows and permutation banks per pair), all passed. Independently constructed the ternary grid essential-bit witnesses for every D=0..7 and every alternating path; all 1,004 distinct claimed essential bits checked. Counts at D=0..7: 2,6,14,30,62,126,254,510. This is ordinary Boolean replay, not a formal Lean build.

Three freshly read archive lenses: [Rule 30 causal crossing area](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_rule30_causal_crossing_area_circle_20261211.md) keeps the actual three-input wiring, whereas here role conditions exclude nonalternating paths; [Collatz recursive guarded dependency kernel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_recursive_dependency_kernel_20261004.md) distinguishes a dependency certificate from a forward arithmetic edge; [Gilbreath whole-window cancellation matching](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-window-cancellation-matching.md) replaces a large family of local tests by exact named matching constraints. The source's role mark is the enabling binary register here, not a numerical resemblance to a binary tree.

Remaining audit: the controller's actual Dep/PlainNet implementation and downstream constants can be ported independently of the global arithmetic-geometric content. No claim that the entire GLn source or its proof closure has been audited.
