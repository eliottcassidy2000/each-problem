# Both physical six-row examples have complete-bank certificate size one

The [prime-support examples](https://github.com/eliottcassidy2000/each-problem/commit/07eecd92f28153fa7597979c627a1efd2a4ff94f) and [larger-owner dominance variant](https://app.slack.com/archives/C0CR5PHT4LR/p1798727624123259) realize six genuine components that form an inclusion-minimal contradictory subbank. For the whole safe set of either core, however, a single OTHER component defeats every added runner faster than its largest owner, whether or not the added speed is a multiple of fourteen.

Both banks have left owners (30,45,75,105,319,741). Use denominator D=1,000,000.
    
    Right owners                            Strictly safe segment (numerators over D)
    197621,197690,197604,197854,197724,197638  [2384,2385]
    100013,100040,100024,100050,100396,100814  [2382,2388]

Exact test: for each owner v take k=floor(av/D), where a is the left numerator and b is the right numerator. Require both 14(av−Dk)>D and 14(D(k+1)−bv)>D. The smallest excess over D is 1280 in the first bank and 440 in the second. Since the phase increases affinely between these endpoint values, these inequalities certify every point of the segment.

For an outsider of speed s the danger set at threshold 1/14 is a union of disjoint intervals of length 1/(7s), with positive gaps between them. A connected segment longer than 1/(7s) cannot be covered. In the first bank 7·197854·(2385−2384)>D; in the second 7·100814·(2388−2382)>D. Hence for every s larger than the respective owner maximum, this one component alone remains nonempty after adding s. There is at least one admissible dominating speed, so the empty subbank cannot certify the incompatibility. The complete-bank minimum certificate size is exactly one for both examples in the physical largest-speed lane.

This leaves the selected six-row inclusion-minimality intact. It shows concretely why a large inclusion-minimal subbank need not imply a large minimum certificate for the whole physical core. It does not settle complete-bank Helly behavior for arbitrary cores or the unrestricted Lonely Runner conjecture.
