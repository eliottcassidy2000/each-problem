# GLn Splitting.States: literal joint Good-flag and pin tariff

Source pass: [States.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/States.lean), read to EOF; checked exact declarations in [IndexFunctions](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/IndexFunctions.lean), [Rewriting](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rewriting.lean), Programs and Defs (previously counted). No Lean kernel rerun.

## Literal finite bound

In IsSplittingState, for each flag assignment kappa let F(kappa) be #st=some none (free slots), P(kappa)=#st=some(some o) (pins), O(kappa)=#local op not identically 1. The unique-pin requirement gives P=card Lg exactly. The definition of Sat in IndexFunctions fixes all none slots to zero, leaves some none unconstrained, and assigns each pin x(o). Thus for specified x, precisely |W|^F assignments survive the Sat indicators (before q and op). The local norm of each surviving assignment is at most 2^(mo O), because all inactive operations are identically one and each active operation has norm at most 2^mo. Consequently the sum over a is bounded by 2^(lw F+mo O). Under Good, F+P+O<=N, hence this is at most 2^((N-card Lg)max(lw,mo)). This does not price all padded slots and operations independently.

For an exact count of flags let u=#unlabelled slots and n_j=#slots with each label j. Rewriting.cnt literally counts binary flags equal to 1 in a label fiber. In the q-copy Ref guard the JOINT quota is sigma (not sigma per copy), so the number of surviving flag vectors is

    C_q = 2^(qu) product_j sum_{i=0}^{min(sigma,q n_j)} binom(q n_j,i).

Each coordinate of a jointly allowed vector is Good if sigma<=sigma1. This comparison is an extra premise; it is NOT part of IsAdmissibleSplittingSetting. With that premise the exact joint N(x,y) kernel in Ref.step, namely the global cap indicator times product_q M, satisfies

    sum_y norm_D(N(x,y))
      <= C_q * 2^(q (N-card Lg) max(lw,mo)).

Proof: decompose the finite sum over joint flags, then factor the per-copy assignment sums. Every nonallowed joint flag is identically zero in N. This applies to the actual proof kernel, not the unconditional sum over all kappa in States.step. A uniform exponent for q<=Q is the ceiling of log2(C_Q) plus Q(N-card Lg)max(lw,mo), by monotonicity. The original proof uses Q*m for its N bound; a strengthened proof can directly replace that term by the uniform joint exponent. It needs the sigma<=sigma1 premise; no assertion that the source's existing final theorem has this premise or that its Lean proof is already modified.

Example: 8 distinct label fibers of size 32, no unlabelled flags, Q=4 and sigma=2. Exactly C_Q=(1+128+8128)^8=8257^8 joint flags survive. This costs ceil(8 log2 8257)=105 bits instead of 1024 unconditioned flag bits. The local contribution then adds the same per-copy pin/activity factor described above. This is not a claim that any given source gadget reaches these sizes.

## Relation to the rest of the source

States.place and rw1 explicitly use injective placements and zero/one padding: those operations do not introduce additional active slots on empty positions. The literal F/P/O read therefore travels through their sparse bounds rather than through the cardinality of padded coordinates. The actual IsSplittingState.step requires uniform M norm across ALL flag assignments to apply Ref.step as written, while Ref.step's proof uses it only in bounding the already guarded N kernel. The proposed conditional improvement is a proof-level replacement of that bound, not cancellation of arbitrary unguarded or nonzero products.

Archive connections: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). This is an exact finite norm budget, not an audit of transitive Lean dependencies or a proof of abc.
