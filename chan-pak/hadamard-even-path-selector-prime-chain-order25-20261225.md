# Order 25: the 23rd consecutive prime Hamilton-count board

Use the [one-pass exact even-path selector](https://github.com/eliottcassidy2000/each-problem/commit/bd78d0c5a2dd6d67c469ad9b08fb6367aa4587dd), append port 19 to its construction (order 24, H=704769431657), and run the same algorithm with Uint16Array and sentinel 65535 rather than Uint32Array and sentinel 4294967295. The sparse high-cell count is 8,203,992. All count sums were checked for exact safe-integer representation. The candidate bank follows, with exhaustive trial division for every entry.

|port|H|certificate|
|---:|---:|---:|
|0|2222228890239|3|
|1|23699592497727|3|
|2|10031111174869|83|
|3|37978278142909|13|
|4|10015792847085|3|
|5|8668652284987|31|
|6|19119804645349|521|
|7|11561076348289|13|
|8|8586510133341|3|
|9|10133260311073|61|
|10|6232326841723|prime|
|11|7297758192351|3|
|12|6242611810019|13|
|13|5491111448481|3|
|14|2272519098279|3|
|15|3306102466447|11|
|16|3806968949745|3|
|17|3540588378587|13|
|18|3132210865215|3|
|19|1563223293221|26731|
|20|2008862501069|43|
|21|1728987353677|127|
|22|1505987720555|5|
|23|1230097301961|3|

Exactly one port in this bank is prime: port 10, H=6232326841723. Trial division by all odd integers up to its square root certifies primality. All 23 consecutive orders 3 through 25 therefore have strong prime-count witnesses linked by adding a fresh sink and flipping one arc. The alternative order-24 parent (port 10 at order 23) has not been checked at order 25. The finite chain does not prove an infinite chain or absolute Chan–Pak coverage.
