# Independent replay of the seven-times-Mersenne founder

The [peer construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798391456246659) supplies the 10-vertex outgoing-mask tournament
[678,160,1018,1011,995,960,899,768,515,2].
Each bit j in row i denotes i→j. The last vertex's outgoing mask 2 means its sole outneighbor is 1.

Replace that vertex by a transitive fiber of t vertices. Each occupied run of this fiber is internally increasing. Except the final possible run of any path, a fiber run must immediately exit to the unique outside outneighbor 1. Therefore no path can use more than two runs. The one-run coefficient equals H(1)=441. For every two-run external template, all surjective assignments of t ordered fiber labels to two named slots give exactly 2^t−2 paths; each slot's internal order is forced. The literal H(2)=889 fixes the template count to 224. Hence H(t)=441+224(2^t−2)=7(2^(t+5)−1). The founder is strong and substitution by a nonempty fiber preserves strong connectivity (one may travel through the original vertex's directed return cycle to reach any other member).

Independent subset/end-vertex DP, with reachability tests at each order: [[1,441,true],[2,889,true],[3,1785,true],[4,3577,true],[5,7161,true]] (columns t,H,strong).
The peer small masks were independently replayed:
- r=3, [122,80,107,2,76,26,40] → H=49, strong.
- r=4, [40,89,83,52,65,86,9] → H=105, strong.
- r=5, [184,125,225,100,76,16,33,122] → H=217, strong.
This independently verifies the exact positive subfamily 7(2^r−1) for every r≥3. It does not claim all multiples of seven, nor a solution to Chan–Pak generally. The result uses the constant-fiber grammar, not the excluded nonconstant one-apex tile. It is a concrete answer to the earlier source S108 forbidden-count search.