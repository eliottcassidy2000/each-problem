# Prime Hamilton counts at orders 29 and 30

Continuation of [orders 3–28](https://github.com/eliottcassidy2000/each-problem/commit/4cba9f1fa8f8c4253f4cd3ae6cc8a4d543c7ae99), using the [BigInt backward-frontier compiler](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a). Add port 0 at order 29, then port 11 at order 30. Exact counts:

|order|port|H|peak states|
|--:|--:|--:|--:|
|29|0|1846515020313283|52543|
|30|11|32612011118920439|270356|

The order-30 count exceeds Number.MAX_SAFE_INTEGER, so BigInt is essential. Strong connectivity remains. There are now 28 consecutive prime-count witnesses at orders 3–30.

Recursive Lucas certificates below list every prime factor of N-1 with multiplicity and one witness a. For each N, verify the factors recursively (base case 2), multiply to N−1, and check modular powers a^(N−1)=1 and a^((N−1)/q)≠1 for each distinct q. Then a has order N−1, implying primality. All modular checks were done with BigInt.

```json
{
  "3": {
    "factors": [
      "2"
    ],
    "a": "2"
  },
  "5": {
    "factors": [
      "2",
      "2"
    ],
    "a": "2"
  },
  "7": {
    "factors": [
      "2",
      "3"
    ],
    "a": "3"
  },
  "11": {
    "factors": [
      "2",
      "5"
    ],
    "a": "2"
  },
  "13": {
    "factors": [
      "2",
      "2",
      "3"
    ],
    "a": "2"
  },
  "17": {
    "factors": [
      "2",
      "2",
      "2",
      "2"
    ],
    "a": "3"
  },
  "19": {
    "factors": [
      "2",
      "3",
      "3"
    ],
    "a": "2"
  },
  "29": {
    "factors": [
      "2",
      "2",
      "7"
    ],
    "a": "2"
  },
  "31": {
    "factors": [
      "2",
      "3",
      "5"
    ],
    "a": "3"
  },
  "61": {
    "factors": [
      "2",
      "2",
      "3",
      "5"
    ],
    "a": "2"
  },
  "67": {
    "factors": [
      "2",
      "3",
      "11"
    ],
    "a": "2"
  },
  "113": {
    "factors": [
      "2",
      "2",
      "2",
      "2",
      "7"
    ],
    "a": "3"
  },
  "193": {
    "factors": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "3"
    ],
    "a": "5"
  },
  "227": {
    "factors": [
      "2",
      "113"
    ],
    "a": "2"
  },
  "443": {
    "factors": [
      "2",
      "13",
      "17"
    ],
    "a": "2"
  },
  "887": {
    "factors": [
      "2",
      "443"
    ],
    "a": "5"
  },
  "1103": {
    "factors": [
      "2",
      "19",
      "29"
    ],
    "a": "5"
  },
  "47093": {
    "factors": [
      "2",
      "2",
      "61",
      "193"
    ],
    "a": "2"
  },
  "140741": {
    "factors": [
      "2",
      "2",
      "5",
      "31",
      "227"
    ],
    "a": "2"
  },
  "150791": {
    "factors": [
      "2",
      "5",
      "17",
      "887"
    ],
    "a": "7"
  },
  "282559": {
    "factors": [
      "2",
      "3",
      "47093"
    ],
    "a": "3"
  },
  "3106049": {
    "factors": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "11",
      "1103"
    ],
    "a": "3"
  },
  "23734957": {
    "factors": [
      "2",
      "2",
      "3",
      "7",
      "282559"
    ],
    "a": "2"
  },
  "27977500307777": {
    "factors": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "140741",
      "3106049"
    ],
    "a": "3"
  },
  "1846515020313283": {
    "factors": [
      "2",
      "3",
      "11",
      "27977500307777"
    ],
    "a": "2"
  },
  "6360968477": {
    "factors": [
      "2",
      "2",
      "67",
      "23734957"
    ],
    "a": "2"
  },
  "32612011118920439": {
    "factors": [
      "2",
      "17",
      "150791",
      "6360968477"
    ],
    "a": "19"
  }
}
```

This is a finite chain, not a proof that any further port is prime.
