# GLn transfer mixing: optimal-order permutation budget

Pinned `constantterm/gln` commit 9924a353b78b2920c20fdf585ae0e302d6206451. Bounded source audit, Dec31 02:15 UTC: read all of [Boxes/Cycles.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Cycles.lean) (180 lines), [Boxes/Transfer.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer.lean), [Transfer/Assembly.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/Assembly.lean) (173 lines), [Transfer/Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer/Control.lean) (102 lines), and [CrossingsGadget/RemovalExchange.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/CrossingsGadget/RemovalExchange.lean) (18 lines). No Lean build or transitive axiom audit. This is a quantitative improvement to the literal finite mixing lemma, not to the abc conjecture itself.

## Exact finite bank and asymptotic order

For n=|J|>0 and integer Q>=2 put h=floor(n/Q)+1. A family of M permutations is mixing in the source's sense iff every h-by-h rectangle of J x J meets the graph of at least one permutation. Reduction to size h is exact: larger sets contain h-subsets. Let D=binom(n,h), E=binom(n-h,h), with impossible binomial coefficients zero. Then

    min { M>=1 : D^2 E^M < D^M }

is a sufficient family size, capped by n (use every cyclic shift). When 2h>n, E=0 and one permutation suffices. For a random permutation, the image of one fixed h-set is a uniform h-set. Its avoidance probability is exactly E/D, not a bound. With independently selected permutations, the expected number of empty named h-rectangles is D^2(E/D)^M. If this is less than one, an empty-rectangle-free family exists. No independence among rectangles is needed. Deterministic bounded enumeration over (n!)^M choices is primitive recursive in n,Q,M; the witness test enumerates D^2 rectangles. This is a finite combinatorial compiler, not a PR algorithm for rational cubic solubility.

Uniformly in n, replace 2Q^2 by ceil(2Q log(eQ)) (or the minimum of these two bounds). Indeed D<= (en/h)^h and E/D <= (1-h/n)^h <= exp(-h^2/n). With M>=2Q log(eQ), log E[bad] <= 2h log(en/h)-M h²/n <0, since h>n/Q. Also Q=2 needs only one permutation. An entirely integer uniform choice is 2Q(1+ceil(log_2 Q)); since ln Q <= log_2 Q, this exceeds the natural-log bound. For Q=1 the original implication is vacuous.

There is a matching order lower bound, even when arbitrary permutations are allowed. For a uniformly random h-set A and given right vertex b, the union of all its preimages has size at most M. Hence probability b is absent from every g_r(A) is at least binom(n-M,h)/D. Mixing implies every A leaves at most h-1 absent vertices, so necessarily

    n binom(n-M,h) <= (h-1)D.

For fixed Q>=2 and a bound M valid for arbitrarily large n, divide by nD and pass to the limit: (1-1/Q)^M <= 1/Q. It follows M >= ln Q / [-ln(1-1/Q)] ~ Q ln Q as Q grows. Therefore the optimal uniform order is Theta(Q log Q), not Theta(Q²). This lower bound does not assume independence or cyclicity. Finite n<=Q has h=1 and requires exactly n permutations; all cyclic shifts realize equality.

For Q=2000 the original bank is 8,000,000, whereas 34,404 suffices uniformly and any uniform bank needs at least 15,199 permutations. This is a literal resource interpretation of the archive's 2000 register, not a numerological identification.

## Downstream local consequence

`transfer` in Boxes/Transfer chooses Q=q(x+3), M=2Q², a=2^arity(M), C=10^5(x+1)a. The source's Control.arity(D)=(D+1)(4*6^D)+(D+1)+5. Assembly's lc_size and lc_cut take arbitrary g and M; transfer uses the mixing property hg to bound unmatched nodes. Replacing the mixing existence lemma and M by the new integer bound leaves the scalar price hypothesis unchanged, and reduces the scale of log log C from Theta(Q²) to Theta(Q log Q) (for fixed x, or x growing at most Q). More precisely log log C = M ln 6 + O(log(M+1)+1) under x<=Q. This is a mathematical interface improvement; no downstream Lean port is claimed. The independent [Shannon exact integer cut price](https://github.com/eliottcassidy2000/each-problem/commit/eb6acfd6ae731a97968b6a91bc3c55dc57a141b1) improves a different stage, the charge after matching. Its saving remains available if the new bank is used.

## Replay

Checked 4,900 (n,Q) pairs n=1..100, Q=2..50 using exact integer binomial products for sufficient and necessary bounds; each finite upper bound capped by n obeys both the lower bound and the uniform logarithmic bound. Also checked the exact avoidance probability by complete permutation enumeration for n=1..7 and every pair of sizes a,b=1..n (140 cases). At n=100, Q=3,5,7,11,13 the respective finite lower/upper pairs are 3/7, 7/18, 12/31, 21/56, 28/75. The integer replay is not a census of optimal intermediate families.

Archive connections (read these three source records): [parity-only exact uniform permutation cross clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-permutation-fence-cross-clock-parity-and-modular-mixing.md) separates exact support coverage from TV mixing; [two-star cover entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/singleton-two-star-cover-entropy-limits.md) keeps the binomial shape rather than all subsets; [1,040 optimal Selfridge banks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-selfridge-rectangle-optimal-clean-bank-census.md) keeps named rectangles rather than raw number of reports. Here the entropy saving comes from keeping exactly the minimum rectangle size, while the lower bound reads the missing-neighbor inventory of each named right vertex.

Open: determine the sharp uniform leading constant between 1 and 2, or find explicit efficient deterministic banks with the same order. The original source's finite existential result suffices for its qualitative interface. Neither this sharpening nor the source read verifies the global analytic or arithmetic-geometric claims.
