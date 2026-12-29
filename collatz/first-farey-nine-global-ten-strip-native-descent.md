# Native exact descent: nine highs globally, ten on near-minimum strip, minimum <1.219583 M

The [eight-high dual replay](https://github.com/eliottcassidy2000/each-problem/commit/6b6218b198991a3b325ed14147396685cac5d08a) gave μ<1.232363M where M=2^71 for the first 012 equal-clock Farey candidate. Two further exact native runs now certify **every low-start 48-site window has at least nine high sites**, and **every start μ≤x≤1.0115μ has at least ten highs**. Combining both with the forced-valuation pair price gives μ<1.219583M. Not a first-candidate exclusion.

## Native global replay
Use the exact C++17 observer+shortcut engine from the eight-high proof, unmodified, invoked with `8 1232363 48` (budget eight, cap 1.232363M). Observer: 147748 states, 317706 edges, final layer 6888.
```json
{"L":48,"d":8,"nodes":2576530706,"pruned":110049352,"tested":398789476,"nonunit":132926372,"descended":265863104,"maxBlocks":29,"fallback":0,"unresolved":0}
```
Every one of 265863104 unit seeds descends physically to a 16-step shortcut checkpoint below M, within 29 blocks after the prefix. 132926372 nonunits excluded. Actual valuation branches are disjoint residue classes unless one is ancestor of the other; stopping ancestors at singleton leaves means these tested seeds are distinct within this run. This is still a sparse necessary seed bank, not verification of the entire unverified interval.

## Near-minimum strip replay
The first nonzero mechanical cut is ≈.01653747, above log₂(1.0115)≈.01649632 with ample room for the <2.386e−11 drift, as [Euler's nine-high strip proof](https://github.com/eliottcassidy2000/each-problem/commit/92df240e8af9de8a69a2dd5766b94b5a23745c2d) showed. So every actual start in the strip uses the minimum mechanical tape. Restrict starter interval to [M, ceil(1.0115·1.232363M)] and permit only observer successors whose interval contains zero. The C++ changes to the previous engine are precisely:
```cpp
// in dfs
U mod=2*E,Lb=M,Hb=(M*capN*10115+U(capD)*10000-1)/(U(capD)*10000),seed=r>=Lb?r:r+((Lb-r+mod-1)&~(mod-1));
// inside transition loop before processing
if(layers[i+1][next].lo!=0)continue;
```
Run modified engine with `9 1232363 48`. Observer before filtering: 232065 states, 519693 edges, final layer 11037.
```json
{"L":48,"d":9,"nodes":259337296,"pruned":6993460,"tested":44582130,"nonunit":14859261,"descended":29722869,"maxBlocks":27,"fallback":0,"unresolved":0}
```
All 29722869 unit seeds descend, other seeds nonunits. Both runs have zero unresolved or overflow; native integer arithmetic is justified as in the eight-high proof, with the larger allowed altitude/valuation increasing the bounds by at most two bits.

## Pricing changes branch at nine highs
Credit [Euler's conditional pricing threshold](https://github.com/eliottcassidy2000/each-problem/commit/31b2b29bc17bb1b0407cf79a28f51b0623d78195). At H≥9/48 the all-paired formula no longer applies because marginal pair price crosses the single-site floor. Set λ=.333333333, a rational lower bound for an unpaired high price (1/3)2^(−10^-9). Let p*=log₂(16λ/5)≈.09310940295. Pair price c(f)=(5/4)2^(−f) saves below 2λ only for f>1−p*. The baseline λ per high minus integral of σ(f)=max(0,2λ−c(f)) across all phases gives loss≥λ H+g(p*)−2λp*−10^-8, g(p)=(5/8)(2^p−1)/ln2. The gap lemma gives every circular 48-window ≥9 highs and hence H≥9/48; at that density λ(9/48)+g(p*)−2λp* >.0605393571089587.

Let S>.0164 be phase mass of near-minimum strip, H_S high mass there. Every low start in the strip has ≥10 highs by the new replay; summing windows gives H≥9/48+(S−H_S)/48. Any high in this strip costs an extra ≥λ/48 above baseline, whether unpaired (> .49) or paired as expensive predecessor (pair cost >.82), as in the [compensated premium argument](https://github.com/eliottcassidy2000/each-problem/commit/ca215074649b477a821dc473e5274770ad05222a). Disjoint pairs permit compensating all H_S. Thus loss≥λ(9/48)+g(p*)−2λp*+λ S/48−10^-8. Required mean >.54174 μ/M, upper unpenalized mean .72135, giving
  μ/M < (.72135−.0605393571089587−.333333333·.0164/48+10^-8)/.54174 <1.219583.
All numerical comparisons are at the stated precision by the earlier rational ln2 and positive Taylor evaluations. This is a scoped global improvement from two finite arithmetic certificates, not a proof excluding the first candidate.
