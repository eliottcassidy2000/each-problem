# Joint dyadic-group capacity in GLn's surviving-term pipeline

Actual five complete modules read at pin 9924a353b78b2920c20fdf585ae0e302d6206451:
- [SurvivingTerms/Batches.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/SurvivingTerms/Batches.lean)
- [SurvivingTerms/Bins.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/SurvivingTerms/Bins.lean)
- [SurvivingTerms/Classes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/SurvivingTerms/Classes.lean)
- [SurvivingTerms/PermutedElements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/SurvivingTerms/PermutedElements.lean)
- [Boxes/ThickPairConditions.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThickPairConditions.lean)

The source Classes.lean defines thr(a,0)=0 and thr(a,k+1)=2^k a+1, so Cls(a,k,w) means w<=a for k=0, and 2^(k-1)a+1<=w<=2^k a otherwise. Its markov lemma bounds one class count N_k by 2^k N_k<=2N under group count <=N and total active mass <=aN. Batches.lean assembles one class at a time through inst_pack and deal. PermutedElements.lean verifies exact product transport only if the active set maps injectively, with zero slots neutral. Bins.lean adds bin-local origin tags and checks active coverage. ThickPairConditions.lean is a conditional theorem on BatchInductiveStep, BoxEnv and several explicit capacity/time/parameter hypotheses; it is not an unconditional arithmetic conclusion.

## Joint finite capacity theorem

Suppose a>=1 and j>=1, each of M<=N groups has maximum size <=2^j a, total active weight <=aN, and N_k denotes the number of groups in class k. Define L_j=2^(j-1)a+1. Then
```
sum_{k=0}^j 2^k N_k <= M + (2^j-1) aN/L_j <= [1+a(2^j-1)/L_j] N < 3N.
```
Indeed the incremental price 2^k-1 per group above the baseline of 1 is paid by its weight at rate (2^k-1)/(2^(k-1)a+1); this is strictly increasing in k (write r=2^(k-1), then (2r-1)/(ar+1)). The maximum ratio is therefore at j. The proof uses the joint budget once, not a separate worst case for every class.

The bound is sharp asymptotically as N tends to infinity: take M=N and H=floor(aN/L_j) groups of weight precisely L_j, all others of weight zero (provided each group has at least L_j slots). The exact loss from the bound is less than 2^j-1. The constant tends to 3 as j increases, even for fixed a. Thus replacing the individual Markov inequalities by a sum retains an actual aggregate bound independent of the number of classes. More generally a proposed histogram is realizable with group size B<=2^j a iff the counts sum to M, every nonempty class has its lower threshold <=B, and sum_{k>=1} L_k N_k<=aN. Choose every group at its minimum weight. Under an exact total-weight equality, the further upper inequality using min(B,2^k a) is necessary and sufficient because sums of integer intervals fill integer intervals.

A second elementary sharpening of Bins.lean: if the bin holds 2^(j-kappa) equally sized source groups without overlap, the number of bins can be ceil(|Q|/2^(j-kappa)) rather than floor(...)+1. Use quotient and remainder to tag groups within each bin; for empty input take zero bins. This achieves the capacity lower bound for that unsplit fixed construction. Injectivity and neutral zero padding prove the same PairCheckIndicator product, independent of the ambient fields.

## Scope

The joint theorem bounds the number of *weighted group slots* before the prescribed routing and network check. It does not automatically produce a single shared dealing network with the source's stated resource bounds, because class flags and origin-specific pair checks must be transported consistently. A heterogeneous packing cannot discard active tags. Thus there is a potential logarithmic gain at the accounting layer; realizing it at the circuit layer is a separate obligation. No Lean replay or transitive axiom audit is claimed.

Transfer from the mesoscopic Hamilton energy: summing all even-run classes cancels the leading birthday defect, while a separate supremum per class would lose the gain. In both cases class identity and a joint resource constraint are essential, not a scalar coincidence.
