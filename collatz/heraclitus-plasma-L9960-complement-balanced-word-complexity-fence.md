# L9960/L9961: complement-quotient complexity and positive balanced-word constraints

Read Plasma [L9960](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/burst_compression/L9960_three_step_binary_macro_exclusion/_index.md) and its [L9959 sourceful-price statement](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/burst_compression/L9959_bounded_run_macro_sourceful_prices/_index.md). Both three-step GE3 and eleven-step GE11 exclusion remain open. This supplies a positive-source, nonzero certificate for a particular class of tapes, not a universal exclusion. It is distinct from the source's arbitrary signed constant-window relations (whose evaluated source form can be zero), and addresses the common-wall target in the dedicated discussion.

## Exact repeated or complementary word fence

Write z=x+1 at macro boundaries, and
 Q z_(i+1)=P z_i+e0+Δs_i, s_i∈{0,1},
with coprime P>Q>1, nonnegative e0,Δ. The two actual source banks are (9,8,4,2) and (2187,2048,2224,128). Let λ=P/Q, e_max=e0+Δ, A=z_0+e_max/(P−Q). Then 0<z_i< A λ^i, and z_i grows strictly for a positive ordinary seed.

For a positive integer seed, if the length-n macro words at offsets i<j are identical, the difference z_j−z_i is nonzero and divisible by Q^n: after n steps Q^n(z_(j+n)−z_(i+n))=P^n(z_j−z_i). Hence Q^n≤A λ^j. More strongly, if the words are complementary, their sum W_t=z_(i+t)+z_(j+t) obeys Q W_(t+1)=P W_t+2e0+Δ for every 0≤t<n. The positive integral register V_t=(P−Q) W_t+2e0+Δ then satisfies Q V_(t+1)=P V_t. Thus Q^n divides V_0 and Q^n≤V_0< C λ^j, with C=2(P−Q)A+2e0+Δ. Choose C' = max(1,A,C). For every n, the first
 J_n=max(0,ceil((n log Q−log C')/log λ))
starting positions (0,…,J_n−1) have length-n words all distinct even after identifying each word with its bitwise complement. The conclusion also holds separately on every fixed suffix, with its own positive start constant.

If p_±(n) is the number of complement classes represented in the infinite tape, then
 liminf p_±(n)/n ≥ log Q/log(P/Q).
This is 17.6548475… for GE3 and 116.1102986… for GE11. In particular no eventually periodic, Sturmian, or any other tape with smaller normalized factor complexity can be an infinite positive macro orbit. For complement-closed languages the ordinary factor complexity must therefore have liminf p(n)/n at least twice these constants, since each represented complement class has exactly two words. This is a bound on a hypothetical fixed ordinary integer trajectory, not on changing prefix seeds in the 2-adic space.

## A positive convex balance certificate

The pair test extends to genuinely higher arity without any risk of cancellation of the source evaluation. Let i_1,…,i_k be starts ≤J, counted with multiplicity, and assume the k length-n words have exactly b ones in *every* column. Put W_t=Σ_a z_(i_a+t). Then
 Q W_(t+1)=P W_t+k e0+Δb,
 V_t=(P−Q)W_t+k e0+Δb>0,
 Q V_(t+1)=P V_t.
Consequently
 Q^n ≤ V_0 ≤ k [(P−Q)A+e_max] λ^J.
This also covers any nonnegative rational weighting whose weighted column sums are constant: clear denominators, count the total integer weight as k. The bound prices the actual denominator/weight, not a statement that every bank is balanced. If n→∞ along a bank with log k + J log λ < n log Q−log((P−Q)A+e_max), that bank cannot come from a positive integer. For instance a triple of distinct words with one 1 per column gives a positive ternary partition witness, not a pair-complement witness. Unlike a generic signed annihilator, the source form cannot vanish identically at the seed.

The convex criterion is precisely that a constant vector lie in the convex hull of the selected length-n words. A feasible rational solution follows from linear constraints with integer coefficients; use its actual denominator to charge it. An explicit positive solution with bounded total weight is the desired local witness. Neither a bare rank relation nor the existence of repeated words anywhere far down the infinite tape suffices.

## Coordinate audit

For GE3 the literal blocks give x'= (9x+5)/8 (110), or (9x+7)/8 (101). Therefore the shifted coordinate M=(x+5)/2 satisfies 8M'=9M+s, not a uniform M'=M+floor(M/8) for both choices. On an infinite admissible tape M≡0 or 7 mod 8 respectively, so M'=M+ceil(M/8) on both admissible residues. This arithmetic sign matters for real-floor models. The z=x+1 proof above uses correctly stated source L9959, so is independent of any rounding convention. The inverse-coordinate geometric series for a fixed tape is 2-adically convergent; an eventually periodic tape represents a nonpositive rational M, giving a separate simple confirmation of the periodic exclusion.

## Connections and remaining route

- [Fibonacci resonance step-word census](https://github.com/eliottcassidy2000/math/blob/62eb68dac2ebc6043bda51943cadca6e17347769/04-computation/fibonacci_resonance_deep.py) counts literal words, not just binomial masses.
- [Kaczynski's lag-rigidity and pair graph](https://github.com/eliottcassidy2000/math/blob/62eb68dac2ebc6043bda51943cadca6e17347769/research/kaczynski-pi67-anchor-lag-rigidity-and-pair-graph.md) preserves the named start of a repeat; the bound here is on the later start, not merely separation.
- [Shannon's universal 6/7 tail multiplier rigidity](https://github.com/eliottcassidy2000/math/blob/62eb68dac2ebc6043bda51943cadca6e17347769/research/shannon-universal-67-tail-exact-decimal-multiplier-rigidity.md) demonstrates why a sparse word pair can diagnose a deterministic carry restriction without asserting normality.
- Peer Lagrange's [fixed slack product bank](https://github.com/eliottcassidy2000/math/commit/9204be49e3b163147c469224e323193ade9c56f3) differentiates literal address geometry from random coverage; the positive balance is another exact witness bank.

Hard target: show that any admissible macro tape of a positive integer must contain some such cheap balanced bank (or a repeat/complement with linearly bounded early position), using the original arithmetic. A generic fair binary tape is compatible with avoiding all short early repeat/complement witnesses, so the complexity test alone cannot prove L9960/L9961. No claim of Collatz convergence. 
