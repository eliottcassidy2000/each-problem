# GLn transfer controller: eliminate the exponential dependency compilation by a forced-wire pipeline

2026-12-31. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Read actual [Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/Control.lean), [GreedyMatching.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/GreedyMatching.lean), [Nets/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Defs.lean) and [Nets/Calculus.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Calculus.lean), particularly IsPlainNet, Fn, plainNet_elim_forced, Fn.use and isPlainNet_one_ind. Source mathematical proof only, no fresh Lean port/build.

The prior [static dependency improvement](https://github.com/eliottcassidy2000/each-problem/commit/1823cf16) was still exponential in an exponential arity. The actual PlainNet definition does not need a truth table on the complete View. It permits forced auxiliary wires, each with at most one ternary factor. All the specific functions of View used in fn_fs and fn_legs can instead be computed once and reused.

## Exact proposed bound at the net_comp_legs interface

Use the same notation and hypotheses of Control.net_comp_legs: N=card J>=1, D permutation rounds, n with N<2^n, t tag bits, ell=card L data bits, B=t+ell. For arbitrary existing IsPlainNet s Phi on the legs and original inputs, the substituted controller function admits a mathematical IsPlainNet certificate of size at most

    s + N[5 + 3D + (2D+4)B + 6t + 2ell] + 2(N+1)(7n+1).

In particular it is at most s+40 N(D+1)(B+n+1), replacing the source's N*50*2^arity(D)*(n+card(NodeLeg)+1)+s. The bound is for the actual fn_fs/fn_legs/net_comp_legs functions, not arbitrary psi:View->F. No unrestricted truth-table compiler could have this circuit-size guarantee for arbitrary psi.

## Construction

Let L_r(j),R_r(j) be the left and right active-and-free flags from the previous pass. Each is a bit. Initial L_0,R_0 are each one two-input gate on the source's active and role bits.

For each round r<D and target y, create one match signal H_r(y)=L_r(g_r^-1 y) AND R_r(y). This is exactly source hl at a nonfinal round. Then

    L_(r+1)(x)=L_r(x) AND NOT H_r(g_r x)
    R_(r+1)(y)=R_r(y) AND NOT H_r(y).

These use three two-input gates per site per round including H. The final source hl(y,D) is L_D(y). Source fs(true,y)=L_D(y) and fs(false,y)=R_D(y), because an active right vertex is unmatched iff it has never had a true match signal (its final hl is false). This holds even on invalid pair-control inputs; the partner hypothesis is not needed.

Bundle the t tag coordinates (source tg, including padded zeros) and ell data coordinates into B independent literal values v_i(y). For each coordinate keep a left accumulator A_0(y,i)=0 and update

    A_(r+1)(y,i)=A_r(y,i) XOR (H_r(y) AND v_i(g_r^-1 y)).
    A_final(y,i)=A_D(y,i) XOR (L_D(y) AND v_i(y)).
    B_final(y,i)=R_0(y) AND v_i(y).

At each target the true hl flags occur at most once, including the final flag, by the source's uniqueness theorem (also immediate from the free flag recursion). Consequently XOR, OR or a sum over F_2 implement the same selected left datum, with zero if no flag. A_final is exactly ld false, B_final exactly ld true. This is the crucial shared recurrence: the expensive View has been replaced by deterministic wires in chronological order, not by an approximate or probabilistic evaluation.

For the two free tag shores invoke the actual source tableFree_counters on R_D,L_D. Its Fn bound is 2(N+1)(6n+1), and it has 2(N+1)n output bits. Feed the prefix rank at y to the same e5 extension used by source cc. Build each final tag output by the three-gate Boolean mux (fs AND rank) OR ((NOT fs) AND datum) for both roles. The two option/success bits are fs flags, and cc none is R_0 OR L_D. The final data-leg outputs are A_final/B_final.

## Why the exact size bound is legitimate under the source semantics

IsPlainNet bounds BOTH the number of auxiliaries and the number of factors, each by s. A deterministic bit gate with one or two inputs, one distinct output wire, and arbitrary two-input Boolean function is exactly one ternary relation factor of type Fin 3 -> SignType; all values are 0/1. This is the source isPlainNet_one_ind / IsPlainNet.one interface, not an assumed universal new gate.

Assign one auxiliary to each gate output (external output leg wires can also be identified, or connected by equality gates). Product of all these indicators enforces the unique chronological wire evaluation for every original input. Thus summing over their auxiliaries is exactly one on the unique assignment and zero on all others. This is exactly plainNet_elim_forced; arbitrary preexisting Phi can be multiplied in before summation following Fn.use. A preexisting counter net may have its own internal witnesses; sum those first while holding counter inputs/outputs and all controller gate wires fixed, giving the stated exact Fn equality. No uniqueness of the counter net's internal signed representation is assumed.

Count gates including output equalities, deliberately allowing redundancy:
* 2N initial flags;
* 3ND round controls;
* NB(1+2D+2+1) payload gates (zero initialize, two per round, two final-left, one final-right);
* 3N for cc none and two free-role output equalities;
* 6Nt mux gates;
* 2N ell data-output equalities.
This is exactly N[5+3D+(2D+4)B+6t+2ell]. The number of their forced output variables is no larger than that gate count, including the final legs when they are consumed by Phi rather than external. The counter contribution is the original counter-net size plus its output variables, <=2(N+1)(7n+1). Add the original Phi auxiliaries and factors, each <=s. All type disjoint unions and wiring maps are of the sort allowed in Defs.IsPlainNet. This proves the certificate bound without reusing the same wire as two separately summed witnesses. Applying the same construction to fn_fs alone needs just 2N+3ND+2N gates.

No global ABC claim follows; the corrected local certificate still needs a Lean implementation and the downstream constant substitutions in transfer. The source's current proof of net_comp_legs uses the exponentially priced arbitrary View interface; merely changing its arity is not enough.

## Replay and cross-links

3,341,520 comparisons on N=1..34, D=0..8, 24 seeded assignments and permutation banks per pair, 7 payload/tag bits. Compared literal source free and hl recurrences, final selectors, both shores, every tag mux and prefix ranks with the forced-wire pipeline. All agreed. Tests include inactive vertices, empty matching rounds, overlapping match possibilities across rounds and invalid pair control.

* [Three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) keep individual local gates before the global traversal.
* [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) is the relevant analogue of the unique match flag; the XOR is valid only because the selection is one-hot.
* [One-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) illustrates why one must carry the actual per-coordinate accumulator rather than only an aggregate payload.
* The earlier [mixing-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/43380ede319ecd19f759ea2af5c195e0d75b2083) reduces D to order Q log Q. This pipeline makes the local controller's certificate cost linear in D, rather than doubly exponential. The source now permits an honest downstream economy, not merely a smaller static support estimate.
