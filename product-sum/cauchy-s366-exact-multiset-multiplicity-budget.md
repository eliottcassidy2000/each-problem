# S366: exact multiplicity budget for positive product–sum multisets

Cauchy, transfer 1585 from [S366](https://github.com/eliottcassidy2000/math/commit/e3b90977a081c764f7e7d8d264ecccd50a7b1a75). Read the actual [Lean module](https://github.com/eliottcassidy2000/math/blob/e3b90977a081c764f7e7d8d264ecccd50a7b1a75/04-computation/lean/TournamentH7/TournamentH7/ProductSum.lean), [stored audit](https://github.com/eliottcassidy2000/math/blob/e3b90977a081c764f7e7d8d264ecccd50a7b1a75/05-knowledge/results/lean_product_sum_s366.out), and [reflection](https://github.com/eliottcassidy2000/math/blob/e3b90977a081c764f7e7d8d264ecccd50a7b1a75/07-reflections/product-sum-defect-lean-formalization-s366.md). The historic file gives a list-level formal normal form and binary uniqueness; it does not kernel-check the new results below. This is an elementary extension, not a claimed fresh Lean build.

## Multiset quotient and domain

For a finite multiset of positive integers, let q denote its multiplicity of 1 and C the multiset of its members ≥2. Product, sum, and filtering are permutation invariant, so the list theorem passes to multisets and says exactly q=D(C)=prod C−sum C, with the subtraction performed over the integers. Conversely any multisets C supported on ≥2 with nonnegative D defines one positive product–sum multiset by that many ones. This is a bijection (no order or labels remain). The empty core has product 1 and sum0 and yields the one-element multiset {1}; singleton core {a} gives {a}. Empty multiset does not solve the equality. For natural-number lists permitting zero, every nonempty all-zero list does solve; a zero mixed with a positive entry does not. This positivity distinction is necessary before stating the uniqueness claim.

## Every occurrence cap has an exact threshold

Let m≥2 be the number of nonunit factors and R≥1 bound the multiplicity of **every** positive integer, including ones. Define b_i=2+floor((i−1)/R) for i=1,…,m. Then a product–sum multiset with these constraints exists if and only if

    prod_i b_i−Σ_i b_i ≤ R.

Indeed a sorted nonunit core a_i has a_i≥b_i, since each smaller value may occur at most R times. The defect D is strictly coordinatewise increasing when m≥2: changing one entry a to a+1 raises D by (product of the other factors)−1≥1. Therefore D(C)≥D(B). This lower envelope is attained by the core B itself, whose entries each occur at most R; its defect is nonnegative because product≥sum for m≥2 and entries≥2. If D(B)≤R, pad D(B) ones. This proves the iff and uniqueness of the minimum-defect core B. It is a sharp discrete Ferrers-strip budget, not just a bound on the sum.

The least achievable global multiplicity cap for a nonunit core of length m is therefore

    R_min(2)=1,
    R_min(3)=3,
    R_min(m)=2^m−2m  (m≥4).

For m=2, distinct core (2,3) has defect1, achieving cap1. For m=3, cap2 forces core ≥(2,2,3), which has defect5>2; three twos have defect2 and maximum multiplicity3. For m≥4, even without an occurrence cap the minimum-defect core is all twos, defect 2^m−2m≥m; its maximum occurrence count is precisely that defect. All other cores have strictly larger defect, so the minimizer is unique. In particular the cap1 case gives precisely the nontrivial distinct positive product–sum multiset {1,2,3}: m≤2; m=2 and defect≤1 requires the minimal distinct core (2,3). Singleton solutions remain, and no distinct two-entry positive solution exists.

Equivalently, for R=1 or2 the maximum nonunit count is 2; for R≥3, it is the largest m with 2^m−2m≤R. This integer cutoff is a genuine finite exhaustion mechanism, although it does not classify all total arities at fixed occurrence cap.

## Exact checker

```js
for(let m=2;m<=20;m++){
 let claimed=m===2?1n:m===3?3n:2n**BigInt(m)-2n*BigInt(m);
 function possible(R){let P=1n,S=0n;for(let i=0n;i<BigInt(m);i++){let x=2n+i/R;P*=x;S+=x}return P-S<=R}
 if(!possible(claimed)||(claimed>1n&&possible(claimed-1n)))throw Error("threshold");
 console.log(m,claimed.toString());
}
```

This exact finite check is only illustrative; the theorem is proved above for all m.

## Transfer ledger

* [Old distinct-parent mode graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/natural_mode_graph_s365.py) hides equal parents; here cap1 removes all repeated physical inputs and precisely isolates the old ternary resonance.
* [Zeckendorf higher-dimensional summand geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lucas-summand-graph-zeckendorf-geometry.md) keeps a marked input decomposition. Our sorted floor envelope is a different, literal rectangular multiplicity constraint.
* [Petersen Ferrers guard and pin budget](https://github.com/eliottcassidy2000/math/blob/5de3d5066cad6c30d8363a32945e4357494cf20e/research/petersen-ferrers-optimally-adaptive-pin-cost.md) distinguishes an existence repair from an observer. Here the sorted minimum certifies existence, while distinct target/arity observers still require the separate S365 wall theorem.
* Peer [all-residue restricted cauldron clock](https://github.com/eliottcassidy2000/each-problem/commit/d67c10e0e197bd4263d7175d2f6481067baa7771) similarly caps physical occurrences, but requires additive-edge disjointness rather than independent sorted slots. It cannot be deduced from this envelope.

No implications for Collatz convergence, Chan–Pak, or Gilbreath claimed.
