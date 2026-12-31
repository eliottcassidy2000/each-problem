# GLn BlockWords exact failed-block tail and sharp signed-box bound

Actual full source pass, pin 9924a353b78b2920c20fdf585ae0e302d6206451:
- [AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/PermutationExpansion.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/PermutationExpansion.lean)
- [AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/ProductOverPairsKey.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/ProductOverPairsKey.lean)
- [AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/BlockWords.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/BlockWords.lean)
- [AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/FourWordCrossing.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/FourWordCrossing.lean)
- [AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/FourWordCrossing/Basic.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/FourWordCrossing/Basic.lean)

BlockWords.ev_word_false identifies its evaluated small/error branch exactly with the sum over subsets S of sites with |S|>κ of products of e_b for selected sites and I_b-e_b for unselected, I_b the literal 0/1 predicate and e_b the signed dyadic error bounded by epsilon=2^-acc. It proves a uniform bound 4^N epsilon^κ as a sufficient Tri budget. There is an exact sharper failure-aware identity.

Let f be the number of FAILED named sites (I_b=0), g=N-f, and Q(z)=prod over good sites (1-e_b+e_b z)=sum_r q_r z^r. The small branch is the sum of coefficients above κ of
P(z)=product over bad sites e_b times (z-1)^f Q(z).
For f>=1 the total P(1)=0, and terms q_r with r>κ cancel completely, whereas r<=κ-f give no selected coefficient in the tail. In the remaining window use the alternating binomial identity
sum_{j=t+1}^f (-1)^(f-j) binom(f,j)=(-1)^(f+t+1) binom(f-1,t), 0<=t<f.
Hence exactly
E_small=(prod_bad e_b) sum_{r=max(0,κ-f+1)}^{min(g,κ)} (-1)^(f+κ-r+1) binom(f-1,κ-r) q_r.
This is only f consecutive coefficients, rather than the entire high-error tail. In particular one failure gives E_small=e_bad q_κ exactly; if κ>=N, empty sum zero. This is a signed cancellation from the entire block word, not independent estimates on each marked error placement.

For f>=1 the **sharp maximum over the abstract signed error box |e_b|<=epsilon** is
epsilon^f sum_{r=max(0,κ-f+1)}^{min(g,κ)} binom(f-1,κ-r) binom(g,r) epsilon^r (1+epsilon)^(g-r).
The upper bound follows by coefficientwise absolute value and the triangle inequality. Attain it by taking every good e_b=-epsilon and every bad e_b=+epsilon: then q_r=(-epsilon)^r binom(g,r)(1+epsilon)^(g-r), so each summand has the SAME sign. This proves a sharp scalar bound for the relaxation; the actual dyadic source may impose additional constraints on e beyond the box, and attainment within the full host is not asserted. At f=1 the max is epsilon^(κ+1) binom(N-1,κ)(1+epsilon)^(N-1-κ), even for κ=0. At f=0 ordinary triangle bound sum_{s>κ} binom(N,s) epsilon^s (1+epsilon)^(N-s) remains valid, but no sharpness asserted. Thus actual predicate failures can reduce the scalar Tri smallness tariff independently of its pole/valuation and norm budgets; changing the global theorem would require a uniform bound over allowable failure patterns. 

Proof of alternating identity: Pascal expansion of binom(f,j) telescopes. All signs from good terms with negative e cancel the coefficient-tail signs, giving the common exponent f+κ+1. Exact code-free result under the source's evaluated rational identity; not a Lean replay. The same five modules establish mate-representative products with OnMask/Host and menu/padding calls; none of those is dropped. 
Three archive lenses: [signed polynomial drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The single-failure coefficient mirrors the Hamilton signed block cancellation, not a global arithmetic implication.