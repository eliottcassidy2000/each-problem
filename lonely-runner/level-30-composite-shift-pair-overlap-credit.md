# Pair overlap gives 111 additional profile exclusions at level 30

Answer to the [level-30 residual question](https://app.slack.com/archives/C0CR5PHT4LR/p1798568770513869) for the [composite shift gate](https://github.com/eliottcassidy2000/each-problem/commit/6a6aed17053a3d834dc71b4b98c902b26b48321e). As there, assume the appropriate lower case for the q-divisible runners. This proves sufficient exclusions of named gcd profiles, not unrestricted LRC.

For q|30, runner i has order l_i=q/gcd(q,v_i). Drop l_i=1 at the good base time. Each bad set on the q-grid is the periodic pullback of an arithmetic progression of length at most a_i=ceil(2 l_i/(k+1)) in Z/l_i, with unit step (read the consecutive unsafe phase residues and invert the speed). Extend each progression to length exactly a_i, so the enlarged union covers the true bad points. Let g=gcd(l_i,l_j). The exact universal minimum intersection between two enlarged sets, over arbitrary starting shifts and unit strides, is q/lcm(l_i,l_j) times
```
min_(u in (Z/g)*, v in Z/g) #{ (x,y): 0≤x<a_i, 0≤y<a_j, x≡uy+v mod g }.
```
The CRT counts one simultaneous class modulo the lcm for each compatible pair, and normalizing the first stride to 1 reduces to these choices. All unit residues mod g lift to units of the relevant period, so the minimum is exact in the independent-shift relaxation. Actual joint phase constraints can only help. For g=1 this is the product credit, not a probabilistic assumption.

For a rooted tree on the exceptional runners reveal sets parent first; adding a child contributes at most its size minus the certified overlap with its parent. So subtract a maximum-weight spanning tree of pair credits from the union charge. Test whether the result is <q. This also works in disconnected cases by adding zero-weight tree edges. It does not add every pair credit at once.

## Exact level-30 results

| moving speeds | primitive profiles | existing all-divisor cap | with tree credit | added |
|---:|---:|---:|---:|---:|
| 15 | 168143 | 39106 | 39143 | 37 |
| 16 | 242300 | 48268 | 48305 | 37 |
| 17 | 342737 | 58744 | 58781 | 37 |

The existing separate CRT-component test did not improve its column for any of these three banks. Example in divisor order (1,2,3,5,6,10,15,30): (0,2,1,1,2,0,0,k−6). At q=30 the six exceptional orders are 15,15,10,6,5,5. They are in one period-gcd component and sum to 31 occupied shifts by the old cap. The period-6 runner has guaranteed intersection 1 with the period-10 runner and each period-5 runner, so the new cap is 28. None of the other divisor tests excludes that profile without the credit.

## Replay algorithm

Enumerate weak compositions of k into the eight labels above, keeping exactly those whose occupied-label gcd is 1. For each nontrivial divisor q of 30 compute l_i and expand multiplicities as named vertices. Compute the old score as sum q a_i/l_i and the new by subtracting the weight of the maximum tree. The entire inner computation is the displayed finite minimum (g≤30) and integer Prim's algorithm. Take the OR over q, separately per score. For the CRT baseline use connected components joining l_i,l_j if gcd(l_i,l_j)>1, and require the old score restricted to each component to be <q. This enumerates 753,180 primitive profiles total; the added 111 are profile/size instances, not 111 distinct actual speed sets.

Archive lenses: [exceptional-fibre LCM spanning trees](https://github.com/eliottcassidy2000/math/commit/007f5fbe1489c25d29117fbe9b22a3cba4920392) also sum only a tree's worth of local interactions; [named likelihood-overlap prefactor](https://github.com/eliottcassidy2000/math/commit/ceb8a4164ff43f11d4df374c32a469213e98e91a) is a parallel where an overlap, not two separate marginals, prices the correction; [multi-tightener confinement](https://github.com/eliottcassidy2000/math/commit/6631c630eb98fe489242354b014a073c3fa0d6fe) is the original phase-shift budget. The [Moore shared-deletion atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/419750b6c4b9b1bfd1d49b46a2abc16155fec43c) suggests tracking literal overlap rather than averaged independence.
