# S107: the order-seven near-regular residual prediction fails

The [archive](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490) correctly highlights the n=6 self-complementary score fiber 122334. Its weighted within-score residual is 137280, about 69.963% of the total 15108864/77. It predicts that for n=7 the nearest-regular self-complementary fiber 2333334 dominates. An exact labeled census of all 2,097,152 tournaments gives 59 distinct sorted score fibers and rejects that prediction.

Fields below are sorted score digits, labeled multiplicity a, path-count sum b, squared path-count sum c, minimum, maximum. Its physical residual is the rational c−b²/a.
1233345,223440,17685360,1434983760,51,123
1223445,206640,13471920,905995440,45,93
2223345,183120,17614800,1711820880,69,117
1233444,183120,17614800,1711820880,69,117
2233344,233520,31454640,4244491440,121,145
Predicted near-regular fiber: 2333334,72240,11103120,1707476400,147,159.
Regular fiber: 3333333,2640,458640,79747920,171,189.

The largest weighted fiber is 1233345, not 2333334. Its range is 51–123, and even the regular fiber has counts from 171 to189, so the stronger old claim of an exact count on regular boards also fails. The near-regular predicted fiber supplies only about 0.673% of the total residual, versus about 24.843% for the actual leading fiber. Converse symmetry alone is not a minimizer of the score norm and does not predict the physical residual mass.

Replay: run subset/endpoint DP for each labeled orientation, extending by a directed arc to an absent vertex; compute and sort the outdegrees separately and add each count and square to its fiber. Compare residuals by integer cross-products. No asymptotic shape of the dominant score fibers is asserted.