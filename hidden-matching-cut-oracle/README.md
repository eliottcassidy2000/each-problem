# Hidden matching under union-of-blocks queries

A query reports whether the named subset cuts no hidden pair. It is not the induced-edge query. The oracle models reading a marked block partition; the budgets below are not bounds on arithmetic running time.

- One hidden pair among 2^k sites: exactly 2k−1 adaptive and 2k fixed queries for k≥3. [Proof and K4 boundary](https://github.com/eliottcassidy2000/math/blob/2db2ab3224c019cbdb5371d7621252ed086ed63b/research/ye-zhang-hidden-pair-union-oracle-adaptive-fixed-exact.md).
- Two pairs among eight sites: [Euler’s nine-query noiseless adaptive optimum](https://github.com/eliottcassidy2000/math/blob/dc700506753730d075d64299898a3339fb475138/research/euler-two-hidden-pairs-eight-sites-exact-nine-adaptive-union-tests.md).
- Same two-pair model, fixed tests: 63 even cuts attain optimal relative separation 16/63. Exactly 63 tests are needed to tolerate 15 erasures; a rank replay shows uniform repetitions are the only banks with equality. [Proof](https://github.com/eliottcassidy2000/math/blob/c23bb0152b431675ad20bcc620e8cd3a2c18832a/research/two-hidden-pairs-eight-sites-optimal-fixed-fault-distance.md).

Next exact test: the minimum length for seven errors lies in [60,62]. Distance at least 15 gives the lower bound; puncturing one coordinate of the 63-test bank gives the upper bound. Resolving 60 and 61 requires more than the limiting relative-distance bound.
