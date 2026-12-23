# One noisy hyperbolic distance decodes both weighted distance and comparability

Rotation 26 / base 1259. Source [perpendicular refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/perpendicular_refinement_20261116/README.md), DISTANCE.md and its exact thirds/fifths decoder. The source already decodes weighted distance with a uniform error allowance and comparability by the sign of the noiseless residual. Here the comparable case has a uniform strictly positive gap. Consequently the same noisy measurement margin for the actual weighted-thirds grammar also recovers comparability, even without a known ancestor or fork type.

## General outer-interval theorem

Use the source's outer-edge placement at base b>=3: child with integer edge weight e takes its outer fraction b^(-e) of the parent's interval. Let e_min>=1, s=b^(-e_min), and assume incomparable branches separate at a sibling gap at least gamma>0 in their least common ancestor interval. Write D for their weighted tree distance; if normalized lengths are A,B, midpoint distance u, Q=u²+A²+B², then

    exp(d_H-D log b) = (Q + sqrt(Q²-4 A² B²))/2.

For incomparable pairs the inherited bounds are gamma² <= exp(error)<1. For distinct comparable pairs normalize the ancestor length to A=1, the descendant length B<=1/3. The descendant lies in an outer first-child interval of length <=s, so its midpoint is separated from the ancestor midpoint by

    u >= 1/2-s+B/2.

Let h=1/2-s>0 and lambda=exp(error), the larger root of lambda+B²/lambda=1+B²+u². Since lambda>=1 and the function x+B²/x increases for x>=1,

    (1+h²)+B²/(1+h²) <= 1+h²+B² <= 1+B²+u²

proves

    log(1+h²) <= error < log(5/4)

(the upper bound is inherited and also follows from u <= (1-B)/2). Crucially the positive lower gap does not decay with weighted distance or the depth of either vertex.

Define two ordered bins for each positive integer D:

    incomparable: [D log b + 2 log gamma, D log b]
    comparable:   [D log b + log(1+h²), D log b + log(5/4)].

When b gamma²>5/4, these intervals are all disjoint, both across types and across successive integer D. Any measurement error of magnitude less than

    epsilon_joint = (1/2) min{log(1+h²), log(b gamma²/(5/4))}

allows recovery of the unique bin after expanding each interval by the error budget. Self-distance D=0 can be handled separately since distinct bins are separated from zero by more than twice the budget in both applications below. Type and depth are inferred together, without any branch label.

## Actual weighted-thirds fork grammar

The source's four possible sibling gaps are 7/9,71/81,53/81,77/81. Take gamma=53/81, b=3, e_min=1. The new lower comparable error is log(37/36), and

    epsilon_joint = 1/2 min{log(37/36),log(33708/32805)}
                  = 1/2 log(33708/32805) = 0.0135771275566...

because 33708/32805<37/36. This is exactly the source's guaranteed noise radius for weighted-distance decoding alone. Thus adding the comparability bit costs no further distance precision. Once three noisy distances to/from a fixed root are decoded, least-common-ancestor depth is exactly (D(root,x)+D(root,y)-D(x,y))/2 and the direction of comparison follows from the two root depths. This reconstructs the marked weighted tree on its named skeleton if the pairwise distance budget is met. It is not an inference about unknown branches outside the observed skeleton.

## Unweighted fifths

For the full unweighted outer-fifths binary tree, b=5, gamma=3/5, e_min=1. The distance-only margin is 1/2 log(36/25), but the joint margin is the smaller 1/2 log(109/100): the type read, rather than weighted-distance read, controls the noise budget.

This latter radius is sharp for a uniform one-distance joint decoder on the full unweighted tree. For comparable pairs at depth D, take descendants tending to the inner boundary of the ancestor's first left child; B=5^-D and u tends to 3/10. Their error tends to log(109/100). For incomparable pairs with least common ancestor normalized to unit length and total weighted distance D, let the two branch depths tend to infinity with sum D and choose descendants approaching opposite external endpoints. Both lengths tend to zero, u tends to one, and their error tends to zero from below. These two families have the same D, arbitrarily large, and residual separation tending to log(109/100), so for any larger noise radius some expanded measurement intervals overlap. This proves sharpness for full unweighted fifths, not necessarily for every restricted grammar with missing lengths.

## Archive comparisons

- The p²qr 3->5->7 divisor ladder needs a fixed midpoint on each wing to make a faithful vertical reflection; the extra coordinate here is comparison type, and its noise gap rather than cardinality protects it.
- The uniform order-6m blue-centered metagraph star has an actual guarded vertical swap commuting with sigma and tau. It is an exact move on framed presentations, unlike a geometric observer of the Collatz fork hexagon.
- The mod27 live-fork hexagon reflection preserves the delay bit but not next odd destinations. Metric comparability likewise gives direction and depth only after reading the root distances; it need not recover an unknown branch's continuation or decide convergence.
- Littlewood's [sharp feedback-type occupancy bound](https://github.com/eliottcassidy2000/each-problem/commit/ac0e45fdf1ab3a32c464f269a654d865cf43fc21) also prices a named constraint that survives compression. The present exact metric gap is a different physical information budget, not a transfer of tournament path counts.

Status: deterministic joint noisy decoder on the specified interval-embedded weighted trees. No general Collatz convergence theorem or absolute shtuka construction.
