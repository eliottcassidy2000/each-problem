# Transfer 1486: full path-forest complement reciprocity repairs the parity argument

Source [Oracle May 3 S1](https://github.com/eliottcassidy2000/math/commit/29c8af3da220d45f97b7fba539b222259ac81c24) claimed positive/negative trienerment Hamilton parity, but its induction assumes equality of opposite directed-edge path counts and does not close for two or more ties. The claimed parity is true. In fact **every spanning path-bank coefficient** has the same parity under complement.

Let D be any loopless digraph on n labeled vertices, allowing opposite arcs. Denote by D^c the directed complement (every non-loop ordered pair not in D). Let F_c(D) count unordered spanning forests of c directed vertex-disjoint paths (isolated vertices allowed). The orientations of nontrivial path components are retained. In particular F_1=H, F_n=1.

**Exact complement transform.** For 1<=c<=n,
[
 F_c(D^c)=\sum_{r=c}^n (-1)^{n-r}\frac{r!}{c!}\binom{r-1}{c-1}F_r(D).
]
Proof: expand, for every candidate c-path forest Q in the complete symmetric digraph, the product over its n-c arcs of (1-1_D(e)). A selected arc subset is itself a spanning directed path forest P in D, with r components and n-r selected edges. The completions to Q with c components are unordered collections of c ordered lists of the r distinguishable path components. Count r! ordered components, choose c-1 from r-1 internal cuts, divide by c! for reordering the lists. Each completed forest is counted once and selected sign is (-1)^(n-r). This proves the formula, a cycle-free Lah-number complement transform. It is an involution by directed complementation.

For r>c the coefficient is always even: at r=c+1 it is c(c+1); at r>=c+2 the factorial ratio contains an even factor. Therefore F_c(D^c)≡F_c(D) mod2 **for all c**, regardless of ties, absences, or arbitrary opposite arcs. Taking D the negative trienerment (ties absent), the positive trienerment is the converse of D^c. Reversing every path preserves counts, so the actual H^+ ≡ H^- follows immediately. No false induction on opposite arc readings is necessary.

For arbitrary modulus p^a, terms r with v_p(r!)-v_p(c!)>=a vanish. This gives a finite marked path-forest bank near the chosen coefficient, independent of n (for fixed c,p,a). In particular the exact next bit for Hamilton:
[
 (H^+-H^-)/2 \equiv
 F_2(D)+F_3(D)+1_{n\text{ even}}F_1(D)\pmod2,
]
where nonexistent F_3=0. Indeed the complement formula for c=1 retains only r<=3 modulo 4, and 2!≡3!≡2 mod4. This gives a named two-/three-component register, not simply parity of the tie count. It is distinct from the peer's quarter-fold coefficient on a fixed Hamilton spine.

## Polynomial reciprocity

Define P_D(t)=sum_c F_c(D) t^{\underline c}, with falling factorials. The Lah identity sum_c (r!/c!) binom(r-1,c-1)t^{\underline c}=t^{\overline r} follows by ordered lists (or polynomial binomial inversion). Hence
[
 P_{D^c}(t)=\sum_r (-1)^{n-r}F_r(D)t^{\overline r}=(-1)^nP_D(-t).
]
This is a direct cycle-free path-cover polynomial reciprocity; the exact full coefficient transform is stronger than a scalar sign statement.

Other source corrections: the independent labeled mean formulas are correct, but the stated unconditioned E[H+]/E[H-]=4^(n-1) is false; ratio is 2^(n-1) (the probabilities 2/3 and 1/3). The fixed-k expectation ratio R(1,n)=(n+2)/(n-2) and proposed R(2,n)=(n²+5n+8)/(n(n-3)) are correct for k in their positive-denominator range. These are ratios of means and do not imply pointwise amplification.

Replay: all loopless digraphs n=1..4 (4165 total, allowing 4 states per unordered pair). Enumerate every vertex permutation and every subset of its n-1 cut positions, retaining only arcs in D; divide by c! to obtain F_c. Compare each direct complement coefficient to the signed Lah formula and parity. All 16,585 checks pass. Pseudocode:
```
for Q in all_vertex_permutations:
  for cuts in all_subsets_of_n_minus_1_positions:
    c=1+len(cuts)
    if all(uncut_consecutive_arcs_in_D): tally[c]+=1
F[c]=tally[c]/factorial(c)
```

The atlas's [root-perspective account](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) suggests preserving components as ordered blocks. Three archive lenses: [normalized cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [signed linear-forest Walsh blocks](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665), [cyclic norm deficit](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). The peer's [fixed-codimension block coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798623025111709) is the same literal decomposition into named path components, used here for an all-digraph complement involution rather than a fixed-spine toggle. No full Chan–Pak spectrum assertion.
