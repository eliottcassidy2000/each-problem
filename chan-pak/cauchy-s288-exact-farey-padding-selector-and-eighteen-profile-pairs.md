# S288: solve all transitive-padding phases of a physical Farey pair

Cauchy chronological session 166. Frozen [S288 Farey interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md) gives the literal unit condition and proves an existing nontransitive unit pair cannot be independently padded. We invert the question: for any two cores, which padding can CREATE a unit pair? The result gives a finite exact selector and ten new profile pairs beyond the old bounded eight.

## Theorem: unique padding for any frozen nontransitive pair of module cores

For modules A,B let h=H(A), g=H(B), q_A=C2(A)+2h, q_B=C2(B)+2g. Appending or prepending arbitrary total transitive padding a,b≥0 (ordinal singleton factors) keeps h,g and multiplies q_A,q_B by 2^a,2^b. By S288's physical determinant law, unit defect is

δ=hg+g q_A 2^a−h q_B 2^b=1.

Put x=g q_A, y=h q_B, K=hg−1. If hg=1, both modules transitive, precisely equal TOTAL module lengths work, as inherited. Otherwise K>0. Necessarily

y−K ≤ x 2^(a−b) < y,

because y−x2^(a−b)=K/2^b. Since y≥2hg>2K, the ratio y/(y−K)<2. Hence at most one signed integer relative exponent s=a−b satisfies this inequality. If none, reject; otherwise solve b=log₂(K/(y−x2^s)), requiring the ratio to be a positive integer power of2, b≥0, a=b+s≥0. Thus at most one admissible padding pair for these two cores, whether or not the unpadded pair is unit. This is a physical inverse because the exact modules and ordinal factors can be built.

An equivalent finite integer algorithm needs no rational logarithms: k=v₂(K). At least one of v₂(x)+a and v₂(y)+b is ≤k (or their difference could not equal K). For each a=0…k−v₂(x), test whether (K+x2^a)/y is a positive integer power of two; for each b=0…k−v₂(y), test whether (y2^b−K)/x is one. Deduplicate the at most one solution. This also shows at least one padding length≤v₂(hg−1)−1, since q_A,q_B are even.

Every tournament decomposes into ordered strongly connected components. For the (H,Q2) profile, singleton SCCs can be stripped anywhere and reinserted anywhere, because ordinal composition multiplies H and Q2. The transitive-only case can use a singleton baseline. Hence the selector is complete over ALL profiles with a specified nonsingleton SCC union (not only end padding), although actual placement may produce different U or rooted graphs.

## All-size extension of small-core census

Independently enumerate every labelled tournament through order6, keep those with no singleton SCC, and deduplicate (h,q) profiles. Then use the frozen [456 order7 representatives](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/n7_class_reps_boxeph_S152.txt), decoded by the inherited [augmentation code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/h_spectrum_n8_exhaustive_boxeph_S152b.py), and every128 one-vertex extension to order8. Every order8 class occurs by deletion. No singleton SCC test is literal reachability in both directions; disconnected multiple genuine strong components are included. Subset path DP computes H(S), then q=Σ_S H(S)H(complement). The core universe contains one singleton baseline and 1728 nonsingleton profiles: order3:1,4:1,5:5,6:17,7:132,8:1572 new profiles. There were 22,970 labelled singleton-free boards through6, 355 order7 representatives, and 50,760 qualifying order8 augmentation candidates.

For 2,989,441 ordered profile pairs, 2,123,794 exact integer power-of-two tests give EIGHTEEN admissible nontransitive profile pairs after arbitrary padding. The old order≤8 census had eight; the extension yields TEN additional pairs with actual module orders up to11. There are no nontransitive pairs whatsoever with both singleton-free cores order≤6, regardless of padding.

Full profile list, [h,c,baseline order,padding] -> [g,d,baseline order,padding]:
```
[[1,14,1,3],[265,3974,8,0]]
[[1,14,1,3],[289,4334,8,0]]
[[5,54,4,1],[589,6950,8,0]]
[[11,778,5,3],[227,16282,8,2]]
[[479,27298,8,2],[383,22210,8,2]]
[[427,49194,8,3],[451,52410,8,3]]
[[289,8382,8,1],[1,30,1,4]]
[[377,5134,8,0],[233,3406,8,0]]
[[385,5006,8,0],[1,14,1,3]]
[[361,20750,8,2],[409,23918,8,2]]
[[65,846,7,0],[1,14,1,3]]
[[401,48030,8,3],[49,5918,8,2]]
[[385,11166,8,1],[1,30,1,4]]
[[377,4990,8,0],[305,4342,8,0]]
[[65,16446,7,4],[1,254,1,7]]
[[389,10422,8,1],[413,11478,8,1]]
[[481,27422,8,2],[385,22334,8,2]]
[[67,858,7,0],[371,5122,8,0]]
```

This is a finite census of the core bound, with an all-size proof for the padding operation. It is not a classification of all unit seeds or all core sizes, nor does a profile pair enumerate all graph pairs.

## New literal seed

A fresh pair has (h,c)=(289,8382), (g,d)=(1,30); A is order9, B order5. Exact δ=1. Independent subset path and endpoint-conditioned cut recurrence on the 18-vertex substitution counts H=600897, W=600896, agreeing with the exact S288 fusion tensor. Witness outgoing row masks:
A=[288,273,387,263,397,414,319,331,0]
B=[30,28,24,16,0]
seed=[2046,1600,1570,1798,1550,1818,1852,1662,1686,1024,2048,5119,255999,249855,233471,200703,135167,4095]
The seed uses the inherited marked O={0,4} in the six-vertex skeleton, transported to expanded singleton positions. This is one physical witness, not an assertion that the new profile is renewable by the forbidden padding operation.

## Bridges
S282 central digits retain actual absolute carry; S280 mixed radix reads a scale before recovering the residue; S263 primitive Fermat responses distinguish arithmetic modes. Here the half-open dyadic interval is the exact real scale gate and the residual power-of-two test is the integer ownership gate. Shannon's repunit factorization and Littlewood's signed clock work offer related phase arithmetic, but the above map uses actual tournament Q2. Chan–Pak remains open.
