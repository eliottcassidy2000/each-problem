# Prime-root two-sided tunnels contain many marked smaller odd sources without extra analytic modulus

This extends [Hadamard's exact prime-shell first-crossing bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798607759979129) and [Shannon's unconditional rare-cooling-deletion proof](https://github.com/eliottcassidy2000/each-problem/commit/eda1596dcc0cf6eaccbc75617b62249c102bff05) by the [.87 uniform inverse-tree theorem](https://github.com/eliottcassidy2000/each-problem/commit/f9a9687036ef4117836ffbbb85fdb0fe342392e3) and [dyadic terminal mark compiler](https://github.com/eliottcassidy2000/each-problem/commit/4113fa297219fd4872c74a46bafff23e1d0ef9df). The key is to use the unit immediately BEFORE the first gain crossing, not to impose a unit terminal mark on the original PNT cylinder.

Let γ=1−4 ln2/(3 ln3), t→∞, θ<(5/12)γ, t≤X^θ. In the exact first-crossing plus cooling prime bank, there are

    ((3/2)C_G+o(1)) X/(t² log X)

prime roots y in [X,2X] with a named odd ancestor x in (y/(2t),y/t) and a subsequent iterate below x. **Every such prime root**, without thinning or extra modulus, has ≥c t^.87 distinct positive odd unit ancestors smaller than itself. For any fixed b≥1 and nonempty set S of ternary unit residues mod3^b, at least c_b |S| t^.87 of its odd unit ancestors can be placed in the literal dyadic shell [y/2,y) with marks in S. All the stated paths reach y in O(log t) shortcut steps (fixed b). Thus the original subsequent cooling iterate lies below every one of these shell sources too. Under Dirichlet GRH the range extends to θ<γ/2 by Shannon's theorem.

## The pre-crossing unit

Write the inverse gain after a reverse shortcut prefix as 3^o/2^n. The first crossing of gain>t must be at an odd inverse, since an even inverse halves the gain and an odd inverse multiplies it by3/2. Let v be the actual positive integer on the selected inverse path immediately before the crossing. Its gain g is in (2t/3,t]. Its odd inverse is legal, so v≡2 mod3, a ternary unit (although v need not be odd). All earlier gains are at most t, and g>2t/3. The affine intercept for this pre-crossing prefix is O(N): each earlier odd contribution, after normalization, is bounded by t/(3g)<1/2, and N=O(log t) is the length of the finite bank. Therefore

    y/(2t) ≤ v ≤ 3y/(2t)

for sufficiently large X in the stated physical range. Its positivity also follows from the positive first-crossing word.

Let w=v/2^a with a=v2(v), so w is an odd ternary unit. It is an ancestor of y: the forward prefix from v to the odd prime y must start with those a even halvings. In particular a≤N. Consequently

    y/(2^(N+1)t) ≤ w ≤ 3y/(2t).

Hence R=y/w lies between 2t/3 and 2^(N+1)t, a fixed polynomial range in t. There is no additional congruence or probabilistic selection of w.

## Multiply the actual ancestor bank

Apply the uniform .87 result to odd unit w with expansion budget t/2. Its sources are below (t/2)w ≤ 3y/4, all visit y, and are distinct. Their number is ≫t^.87, and their depth is O(log t)+N.

Alternatively use the exact dyadic-shell terminal compiler with R=y/w. For L=2·3^(b+1), it supplies at least

    c |S| (R/2^(L+20))^.87

distinct marked odd unit sources in [y/2,y) along actual inverse paths of w. For fixed b, R≥2t/3 gives the claimed c_b |S| t^.87. It also gives explicit growing-mark versions whenever t/2^(L+20) is large. Since R≤t^C, the total shortcut lengths stay O(log t), as does the already named path w→y.

The prime count is unchanged: this construction applies to every root of the original first-crossing/cooling bank, even if the terminal x of that bank happens to be divisible by3. No additional prime-power precision, mixed-modulus PNT, simultaneous primality assertion, or conditioning independence is used. The other sources need not be prime. This is a marked many-to-one physical ancestry theorem on actual prime roots, not ordinary convergence, not a theorem about consecutive-prime adjacency, and not an upper bound for all unmarked paths.
