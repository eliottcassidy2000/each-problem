# Hardy's independent thirteen-extra bank, full 16M verification

Hardy's proposed extras 11,17,23,29,31,47,53,83,131,401,463,479,827, over base 3,5,7, completed the same explicit guard scanner used for the [eleven-extra bank](https://github.com/eliottcassidy2000/each-problem/commit/5bb4f6ae5e38324a38eeab085a62c4b3f8ca83ca), without final endpoint pin. The scan used cap 400, and the **maximum observed nonzero depth was 237**, at index 10655497, so the intrinsic binary row238 is certified.

    ./scanner 16777216 400 11 17 23 29 31 47 53 83 131 401 463 479 827
    16777216 400 310248343 237 10655497 557237 802663371 557237 945406188

The 400 is a computational cap, not the observed depth. This is a different sufficient bank, not an improvement on the eleven-extra count or the maximum added prime. Full final record/hash:
```
a036a988a046517d72cfc3172effef47a9fe193f269db633fc9d6a3707a27947  /tmp/cauchy_hardy13_16m.out
RECORD 5187968 218
RECORD 10655460 222
RECORD 10655461 223
RECORD 10655468 224
RECORD 10655469 225
RECORD 10655492 227
RECORD 10655492 234
RECORD 10655495 235
RECORD 10655496 236
RECORD 10655497 237
147 /tmp/cauchy_hardy13_16m.out
```

Actual sharp lower witness independently re-sieved in [the original 16M verification](https://github.com/eliottcassidy2000/each-problem/commit/f80552cafd7f4fe4c22a946b8110f41c5d45b7b7). No infinite conclusion.
