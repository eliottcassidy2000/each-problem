# Harmonic late-birth reserve on the exact 7/4 first-return tree

30 December 2026. This strengthens the [reciprocal-square physical late-birth budget](https://github.com/eliottcassidy2000/each-problem/commit/21ef5fa6c0d3d5ad29d3e3e3d58188ad24101069) to the harmonic currency relevant to Principia's [PowerBoundarySummable.open_steps_iff](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). It concerns first-7/4-return certificates, not the entire Collatz failure set or the actual boundary XOR.

For odd seed x, accelerated T(x)=(3x+1)/2^k with k=v₂(3x+1). Let K_m be the total exponents and D_m=7m−4K_m. Keep precisely the active finite words of length m with D_i>0 for every 1≤i≤m; the empty word is active. Each such word is one odd residue cylinder modulo M=2^(K_m+1) with odd least positive representative r<M. Write A_m for their collection, L_m=Σ_{(r,M)∈A_m}1/r, and P_m=Σ_{(r,M)∈A_m}2/M for their Haar conditional mass among odds. At each finite m the active collection is finite because K_m<7m/4.

**Theorem.** All newly born least representatives at depth m+1, distinct from inherited parent representatives, have total reciprocal weight at most 2P_m. Consequently the explicit reserve
    V_m = L_m + 200(99/100)^m
is nonincreasing and converges to the sum of reciprocals of the positive odd seeds that never make a 7/4 first return. In particular if V_m<1/N every odd positive seed≤N has a first return, or was already removed from the active tree. Strong induction combined with the first-return descent bound then certifies Collatz through N. This is a physical seed certificate, not a proof V_m→0.

## Exact harmonic sibling lemma

For a parent r mod M with cumulative K_m, the odd endpoint on a lift r+jM is T^m(r)+2·3^m j, valid for every integer j≥0. Thus the next valuation is
    k=1+v₂(c+aj),    c=(3T^m(r)+1)/2, a=3^(m+1) odd.
Put z=−c/a in Z₂. For k≥1 the exact child condition on j is v₂(j−z)=k−1, so its least nonnegative representative j_k is the first k−1 binary digits of z followed by the opposite of digit k−1 of z. The child least positive actual seed is r+j_k M. When j_k=0 it inherits r; otherwise it is a new birth. This description also covers any arbitrary 2-adic z. There is at most one k with j_k=0 (and for our positive r its next valuation is finite).

For the positions at which the digit of z is zero, the opposite bit is one: j_k≥2^(k−1), and the reciprocal sum of these positive j_k is at most 2. For positions where the digit of z is one, the opposite bit is zero. List the one positions p_1<p_2<… in zero-based indexing. The first occurrence has lower bits all zero and hence j=0. At p_i, i≥2, the lower prefix contains 2^p_(i−1), so j≥2^p_(i−1); their reciprocal sum is at most 2 as well. Therefore
    Σ_{k:j_k>0} 1/j_k ≤4.
The bound is uniform even for infinitely many sibling children; no guessed size cap and no assumption of independence along a fixed positive orbit. Restricting to active children can only decrease the sum. Each new representative costs 1/(r+j_k M)≤1/(j_kM). Sum over parents:
    birth(m+1)≤4Σ 1/M=2P_m.
This is the harmonic upgrade: a naive sum over all j≥1 diverges, whereas the exact sibling set is geometrically sparse.

## Explicit reserve and convergence

On finite odd parity cylinders the k's are iid with weights 2^-k. Using the endpoint condition K_m<7m/4 and Markov with q=7/6 gives P_m≤g^m where
    g=(3/4)(7/6)^(7/4)=0.982241… <99/100,
since E q^-k=3/4. The inequality g<99/100 is checked by fourth powers, i.e. (3/4)^4(7/6)^7 < (99/100)^4. Hence L_(m+1)≤L_m+2(99/100)^m. The explicit reserve 200(99/100)^m loses exactly that amount per step, proving monotonicity. The sharper [first-return survival polynomial factor](https://github.com/eliottcassidy2000/each-problem/blob/de9f47c823d96057624fe5468cbac74143016593/collatz/seven-four-first-return-periodic-leading-constants.md) gives instead an asymptotic reserve O(g^m/m^(3/2)); the simple rational formula needs no asymptotic constant.

A physical seed is the least representative of at most one cylinder at any depth, and its unique ancestor chain is determined by its actual valuations. Once born it is inherited at every later active depth until its first return; it cannot reappear after removal. Every seed having no first return eventually becomes a least representative since M≥2^(m+1)>seed at large m. Conversely every seed still live at arbitrarily late depths never returns. The sum of the initial weight and all new birth weights is finite by the bound just proved; hence dominated convergence of the countable marked birth list gives the asserted limit. If V_m<1/N then no never-return odd seed≤N can exist. At its first return K_j≥7j/4 on a positive odd seed x≥3, if the intermediate odd states never go below x then each odd step ratio is ≤(10/3)/2^k. The product is strictly <1 because (10/3)^4<2^7. Thus the first return produces a genuine earlier smaller odd state, enough for least-counterexample induction, with 1 the base case.

## What has and has not been paid

The potential has explicit vanishing *new-birth reserve*. Its inherited charge may survive. The exact limit is the harmonic measure of the physical no-first-return set and is finite, but finiteness of that set's harmonic measure alone does not make Collatz true: a sparse nonempty set can have finite reciprocal sum. Actual failed reachability transfers between 1+729u and 2+729u are a different set; proving they inject into the birth bank with uniformly bounded reciprocal-weight multiplicity would give the missing power-boundary criterion. A return on each arm separately does not imply agreement after returning to two different smaller seeds, except under a justified shared induction. No such global charging map is claimed.

The three archived mechanisms are [source-preserving run receipts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md), [the minimum-credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), and [the three-bit critical-flow register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_three_bits_critical_flow_20261005.md). 
