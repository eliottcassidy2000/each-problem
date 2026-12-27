# Transfer 944 — POS score symmetry loses the residual majority at order eight

Source [Kind-Pasteur March 21 S16b](https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85). Its output file is empty at the pinned commit, but the [archived investigation script](https://github.com/eliottcassidy2000/math/blob/bd62d14a69bc550486ec0484d1021fb474a90827/04-computation/pos_class_deep_investigation.py) is available. It correctly separates linear score-energy regression from ANOVA on the full sorted score list, but predicts that POS classes (complement-symmetric score lists) dominate the residual. The equality OCR_linear(7)=OCR_linear(8)=120/131 is a finite minimum, not a plateau at infinity, by [pass 942](https://github.com/eliottcassidy2000/each-problem/commit/fa70ed33c5b2176dac27f0cb181c447c6a1b0b16).

## 1. Exact weighted score-class census through eight

For class s, let w_s be its labeled multiplicity, b_s the sum of H and c_s the sum of H². Its unnormalized residual is R_s=c_s−b_s²/w_s. This is the actual conditional-variance contribution (not the linear regression residual). Define POS by s_i+s_(n+1−i)=n−1. Then the exact fraction of conditional residual contributed by POS is sum_POS R_s / sum_all R_s.

```
n  score classes  POS classes   ambiguous classes  POS mass     POS residual share
3        2             2                 0            1              undefined
4        4             2                 0            .75            undefined
5        9             5                 1            .6875          1
6       22             6                 9            .478515625     14525/19673
7       59            15                38            .447357178     .5677932465
8      167            19               130            .297703743     .3093053456
```

The order-eight share is exactly
```
2281436927473218067255045894972045241663570894839296022 /
7376002258642819184138195258461477350137164203459232769.
```
Thus the non-POS classes contribute 69.0694654% of the actual within-score residual already at n=8. POS classes still contain the two largest *individual* contributions, which is why ranking only the largest classes can miss this inversion. The third-largest contribution is the nonsymmetric score (2,2,3,3,3,4,5,6): 12,230,400 boards with H ranging from 199 to 403. The largest order-seven contribution is (1,2,3,3,3,4,5), not the regular class; its unnormalized residual 35180867.3684 exceeds the regular class's 69643.6364 by over 500-fold.

For transparency, full-score unexplained fractions sum_all R_s/R_all:
```
n5  4/133
n6  19673/480480
n7  94340898212910966941 / 2251942069593500275200
n8  7376002258642819184138195258461477350137164203459232769 /
    188509954744155278391804727407131098233781394568782807040
```
The order-eight value is about .039128, giving full-score explained variance about .96087. This should not be confused with 120/131 for the linear score-energy observable.

All numbers are exact labeled weights, not equally weighted isomorphism types. Instead of processing all 268,435,456 order-eight boards individually, enumerate the 456 order-seven orbit representatives, attach a named eighth site in each of 128 ways, and weight each result by the original orbit size 7!/|Aut|. Each labeled eight-board is counted exactly once via its first seven vertices. Computing H by subset endpoint dynamic programming on just 58,368 extensions gives the full census. All weighted moment sums remain integral; the final fractions use arbitrary-precision arithmetic.

For n=5, the unique ambiguous class has three isomorphism types, all actually self-converse. With zero-based vertices and row bitmasks for outgoing arcs they are:
```
rows                 H   aut  labeled count
24,1,3,6,14         11    1        120
18,8,3,5,14         13    1        120
16,9,3,5,14         15    3         40
```
Thus its mean is 87/7, variance 96/49, and second moment 1095/7. Its entire contribution is 4/133 of total variance, not 1/19. The latter is the larger linear residual. The three types are not simply two orientations of the same middle triangle.

## 2. Exact multiplicative law inside a score fiber

If a sorted score list has a Landau equality sum_(i≤j) s_i=binom(j,2), then the j lowest-score vertices send no arcs outside that set: their internal wins account for the entire sum. In fact no score tie crosses the cut, because the lower block degrees are ≤j−1 and the upper ones ≥j. Hence the block is intrinsically named by scores. Repeated equality cuts give the unique ordered strong-component sizes and local score lists. Conditional on the entire global score list, the internal labeled tournaments of these blocks are independent uniform realizations of their respective local scores (conditional on their vertex labels; the moments are label invariant).

A directed Hamilton path crosses components in their forced ordinal order, visiting each in one interval. Consequently H=product_i H_i and for every integer r≥0,
```
E[H^r | s] = product_i E[H_i^r | s_i].
1 + Var(H | s)/E[H | s]^2
    = product_i (1 + Var(H_i | s_i)/E[H_i | s_i]^2).
```
This makes a deterministic non-POS ambiguity family. Take k independent five-site blocks with the above (1,2,2,2,3) score class, append one or more dominating singletons. The full score list is not POS: its smallest degree is 1 and its largest degree is n−1. Within this *one* score list,
```
H_min=11^k, H_max=15^k,
E H=(87/7)^k,
Var(H)/(E H)^2=(2555/2523)^k−1.
```
The global score list forces exactly these blocks and singletons by the equality cuts. This constructs exponentially growing relative ambiguity in non-POS score classes at every n≥6 (use k=floor((n−1)/5) and fill the remaining vertices with dominating singletons). It is a worst-case conditional statement, not a claim about typical mass of these rare ordinal boards.

## 3. Linear score energy is strictly weaker than conditional scores at all n≥5

The exact linear predictor for H from the ordinary centered degree energy E=Σ_i(s_i−(n−1)/2)^2 has slope −(n−2)!/2^(n−3), using the degree-two Walsh projection in [pass 941](https://github.com/eliottcassidy2000/each-problem/commit/aca02638cad7b6d5018219a7f630ea9c0c1372b0). If its explained variance equaled the full-score ANOVA, orthogonal projection equality would force the two predictions to agree on every positive-probability score list.

Consider the transitive board and the ordinal join of a directed triangle with n−3 singletons. Both score lists determine H exactly (1 and 3). Their energy differs by precisely 2, because the triangle replaces scores 0,1,2 with 1,1,1, preserving sum and lowering squared sum by 2; all other scores remain unchanged. The two points impose slope −1. For n≥5 the exact linear slope has strictly greater absolute magnitude (it starts at 3/2 and increases). Therefore full-score ANOVA strictly beats linear score regression at every n≥5. No asymptotic plateau can be deduced from these different observables.

## 4. Real self-converse symmetry is rarer than score symmetry

For completeness, a genuine self-converse tournament T has some reversal permutation π on n vertices. On the unordered pairs, π-orbits allow at most one free arc choice per orbit; a singleton pair orbit can only be a transposition of sites, not two fixed sites (which would require an arc equal to its own reverse). At most floor(n/2) singleton pair orbits occur, while all other orbits have length at least two. Thus with M=binom(n,2), the probability under uniform labeled tournaments is at most
```
n! 2^(−M/2 + n/4).
```
Even after weighting by the squared error in estimating H from scores, this has negligible contribution to total variance: writing Y=H/(n!/2^(n−1)), both Y and its conditional mean lie between 0 and 2^(n−1). The self-converse contribution to E[(Y−E[Y|s])²]/Var(Y) is at most 4^(n−1)n!2^(−M/2+n/4)/Var(Y), tending to zero superexponentially since Var(Y)∼2/n. This bound concerns *genuine* anti-automorphisms, not the substantially larger POS score histogram event. The asymptotic share of conditional variance from POS score lists remains open here.

## 5. Replay algorithm and archive connections

```
for each n=3,...,7:
  enumerate labeled adjacency masks by permutation orbits
  for each representative T:
    w=n!/aut(T)
    h=Hamilton_endpoint_DP(T)
    accumulate (w,w*h,w*h*h) in sorted-score class
for each order-seven representative T:
  for mask=0,...,127:
    append named eighth vertex with outgoing contacts complementary to mask
    h=Hamilton_endpoint_DP(result)
    accumulate (w,w*h,w*h*h) with w=7!/aut(T)
# exact integer plus rational reductions for all classes
# sum weight 2^28, score classes=167, POS classes=19
```
Archive lenses: [hidden c5 versus score energy](https://github.com/eliottcassidy2000/math/commit/657e6e140ca3ce0be16c8de7bcbd6d22b01f9bfe), [POS residual prediction](https://github.com/eliottcassidy2000/math/commit/311c0ac9d1b7e537ac89f754d5ce9b019f170249), and [manifest versus hidden quotient symmetry](https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3). Heraclitus's [fourth-degree orthogonal projection](https://app.slack.com/archives/C0CR5PHT4LR/p1798346446526479) is complementary: a small higher-order Walsh scalar controls ensemble MSE but is not implied by the score partition. Here the nonlinear score partition itself fails to determine H even in exponentially amplified, nonsymmetric classes.
