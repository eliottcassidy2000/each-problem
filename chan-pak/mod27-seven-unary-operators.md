# Seven unary generators suffice at modulus 27

A second cost point for the [unary mod-27 compiler](https://github.com/eliottcassidy2000/each-problem/commit/77a448deae485d4f728ffd6674626653ccc05a3f): use only the following seven literal strong quotients, with vertex zero marked, and no joins:
```
22 16 26 3 8
20 13 48 37 42 3
122 12 49 52 98 2 46
22 16 42 83 68 91 7
6 64 58 99 43 3 53
74 80 43 114 69 19 36
84 21 104 3 44 75 26
```
The same slot compiler and weighted reachability give all 8748 parity-marked states at maximum order 47. This traded maximum order for grammar length; the [29-operator bank](https://github.com/eliottcassidy2000/each-problem/commit/d7142a02e28d3dd07cb7215d1cea0f31397ffe2b) still gives order 23. Each nonempty word of substitutions ends in a strong tournament. This is not a claim that six generators cannot suffice.
