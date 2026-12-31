# Seven teeth really are necessary

This is a sharpness example for both the [seven-index compiler](https://github.com/eliottcassidy2000/each-problem/commit/9332139de40a392cbd1f314955f14cf998a5790f) and the independent [relative-center CRT chart](https://github.com/eliottcassidy2000/each-problem/commit/04acb61b96b56342db95e0dd3765387997eacc20).

At threshold 2/25, take speeds (4,21,125). In units of 1/262500, the component containing 1/2 is (123732,138768). Its only protruding teeth and its one slow tooth are these open intervals, in order:

| Speed and index | Left | Right |
|---|---:|---:|
| 125,59 | 123732 | 124068 |
| 21,10 | 124000 | 126000 |
| 125,60 | 125832 | 126168 |
| 4,2 | 126000 | 136500 |
| 125,65 | 136332 | 136668 |
| 21,11 | 136500 | 138500 |
| 125,66 | 138432 | 138768 |

Adjacent intervals overlap; no nonconsecutive pair overlaps. The remaining four fast teeth in the component (indices 61–64) lie within the slow tooth, so no alternate shortcut can bypass a listed tooth. The immediately preceding and following fast teeth and middle teeth are disjoint from the indicated component, as are the other slow teeth. Thus every cover of this component requires the seven displayed teeth. A sweep of the unit period (integer merge on strict overlap) also gives 15036/262500 as the global longest length; among maximizing components the minimum number of teeth is seven. The component centered at 1/2 already proves the sharp obstruction without the sweep.

The triple is primitive, and this verifies sharpness at the physical threshold 2/25, not only at an easier threshold or with arbitrary phases. No claim of minimum possible maximum speed across triples, or of unrestricted Lonely Runner.