# Third-fold zero runs as paths in a reflection quotient

This extends the [second-fold residue language](https://github.com/eliottcassidy2000/math/blob/0607140df252873e74b6729cf0ec209997bfd0ff/research/gilbreath_row_two_sign_free_residue_transition_graph.md) by one fold without assuming a law of prime gaps or signs. At modulus 5, the exact sign-relaxed third-fold zero-run probability under iid unit residues is Θ(0.6869529225^m), with an explicit 64-state transfer and an exact word-count rule. The exponent here refers to a residue model, not to consecutive primes.

## Row projection by reflection orbits

Write [u]={u,−u} over any cyclic residue ring. Suppose a row's orbit word is given and its signs are free. An orbit word v for the next row is achievable iff for each adjacent pair of row representatives a,b,
```
 v_i ∈ { [b−a], [b+a] }.
```
Necessity is immediate. For sufficiency fix any representative at the first site. For a desired next edge, an available representative exists from every representative in the left orbit: if a witness uses the other sign, simultaneously negate both endpoints. Thus a greedy pass lifts the whole edge word. Signs of the new row values are then free within their respective orbits, allowing iteration. Hence the local orbit rule gives the exact full sign-relaxed language at any depth; any *fixed* orbit tableau can be lifted, though finding a tableau at large depth is still a constraint problem.

For a word x₀,…,x_(m+3) of unit prime-position residues in odd characteristic, put b_i=x_(i+2)−2x_(i+1)+x_i, 0≤i≤m+1. Full gaps are used for the residue calculation; half-gaps just multiply by a fixed unit. The orbit word in row one is [b_i]. A run of m zeros in row three is possible iff there is a single c such that every adjacent pair of b-orbits is adjacent in the *reflection quotient of the step-c graph* on the residue ring. Indeed row two must be constant c, and the orbit rule lets us choose row-one signs so that all its differences land in [c]; row-two signs can then all set c. This condition is sufficient on a positive integer gap tape: realize the chosen finite strict sign pattern by backward signed integration and large constants, then dilate and perturb raw gaps to the required residues. The gaps remain positive and the finite sign pattern does not change. The translated partial sums then have the marked prime-position residues. This does not realize them by primes.

## Exact count at five

Use orbit labels 0,1,2 for 0,±1,±2. For c=1 the allowed undirected edges are 0–1, 1–2 and the loop 2–2. For c=2 the labels 1 and 2 are exchanged. For c=0 all pairs must be equal. The two nonzero languages intersect exactly on alternating 1,2 strings. The constant-1 and constant-2 orbit words already belong to the nonzero union. Constant-zero orbits mean x is an arithmetic progression; for word length at least five it must be constant to avoid 0, contributing four more words.

For a 64-state transfer, take states (a,b,c) in {1,2,3,4}³ and send (a,b,c) to (b,c,d) iff the two orbits [c−2b+a] and [d−2c+b] are an allowed pair. Let A be this matrix for step 1, and B for only the alternation edge 1–2. Put W_j(s)=1ᵀj^s1. The exact number of words for m≥1 is
```
 2 W_A(m+1) − W_B(m+1) + 4.
```
The first counts at m=1,2,3,4,5 are 768,2248,6396,17928,49808. Every row of B has at most two arrows. A is strongly connected (from (1,1,1) both outgoing and incoming graph searches reach all 64 states). Its Perron root lies in [2.747811690179, 2.747811690180], certified by taking v=A^150 1 and bounding every exact rational ratio (Av)_i/v_i. Dividing the word count by 4^(m+4) gives the stated exponential rate. With a residue-only conditional atom bound θ, the same counting gives O((θ·ρ(A))^m); in particular a θ strictly below 1/ρ(A)≈0.364 suffices without conditioning on gap shapes.

For every odd p≥7 and fixed nonzero c, the triple transfer has outdegree at most four: the permitted next second difference has at most the four signed residues ±u±c. The c=0 case has outdegree at most two. Thus under iid unit residues the sign-relaxed third-fold rate is bounded above by a constant times (4/(p−1))^m. The result leaves open arithmetic entropy at every fixed p for actual consecutive primes, and does not supplant the [unconditional short-prime-string bound](https://github.com/eliottcassidy2000/math/blob/fbed1b65a566e184ef1840ac1a6ac7c3513e77ee/research/gilbreath_fixed_modulus_uniform_run_bound_via_short_prime_strings.md) or address the wall from 2.
