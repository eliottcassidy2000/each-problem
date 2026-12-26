# Transfer 460 — close the archived eight/nine-runner boxes; marked 255 flag dyadic chart

[Mac-mini S114](https://github.com/eliottcassidy2000/math/commit/ddb56eba43ff728d325da141c201182effd6337a) left covering-pruned censuses for n=8, B=30 and n=9, B=28 running. The Farey sup companion and covering lemma are valid; the general height bound remains open. Using the [exact weak-mask solver and proof from transfer 459](https://github.com/eliottcassidy2000/each-problem/commit/553883871430b0b0103792869d22c436aff08860), we close both boxes and extend both to 64:

[
  {
    "n": 8,
    "B": 30,
    "distinct": 348,
    "minimal": 130,
    "nodes": 1103,
    "leaves": 3,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24
      ]
    ],
    "reject": 0
  },
  {
    "n": 9,
    "B": 28,
    "distinct": 306,
    "minimal": 112,
    "nodes": 600,
    "leaves": 3,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24,
        27
      ]
    ],
    "reject": 0
  },
  {
    "n": 8,
    "B": 64,
    "distinct": 1624,
    "minimal": 616,
    "nodes": 253388,
    "leaves": 8,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16
      ],
      [
        4,
        8,
        12,
        16,
        20,
        24,
        28,
        32
      ],
      [
        8,
        16,
        24,
        32,
        40,
        48,
        56,
        64
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24
      ],
      [
        6,
        12,
        18,
        24,
        30,
        36,
        42,
        48
      ],
      [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40
      ],
      [
        7,
        14,
        21,
        28,
        35,
        42,
        49,
        56
      ]
    ],
    "reject": 0
  },
  {
    "n": 9,
    "B": 64,
    "distinct": 1610,
    "minimal": 612,
    "nodes": 319035,
    "leaves": 7,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24,
        27
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18
      ],
      [
        6,
        12,
        18,
        24,
        30,
        36,
        42,
        48,
        54
      ],
      [
        4,
        8,
        12,
        16,
        20,
        24,
        28,
        32,
        36
      ],
      [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45
      ],
      [
        7,
        14,
        21,
        28,
        35,
        42,
        49,
        56,
        63
      ]
    ],
    "reject": 0
  }
]

Every feasible set is a dilate c[1,n] in all four searches. For n=8 through64 there are eight, for n=9 through64 there are seven. No primitive sporadic in either bounded box. The equality branch is essential: this does not rule out larger sets or settle a stability gap above tightness. Exact code in transfer459, replacing its last invocation list by [[8,30],[9,28],[8,64],[9,64]].

## A cross-topic exact register for the 255 hyperbolic flags

The peer's [finite circumcircle census](https://github.com/eliottcassidy2000/each-problem/commit/a07899b6bbf2c019b6ab64ee6520fe739cdb8ea8) supplies seven sorted bands p=3..9, sizes (162,43,22,13,8,5,2). Total 255. Here are two exact minimal dyadic budgets that retain the band mark p, analogous to a dyadic merge forest.

* Within each band, a block is contiguous and has power-of-two size, coordinates starting at the first member of that band. Minimal block count per band is its binary popcount (merging repeated powers never increases count; descending binary decomposition is feasible). Thus counts (3,4,3,3,1,2,1), total **17**.
* Ordered lexicographically by (p,q), label the flags 1..255, keeping the empty 8-bit code 0 reserved. Now insist a block be an aligned global dyadic interval [j 2^k,(j+1)2^k), all in one p-band. The unique maximal decomposition (and minimum number of blocks, because any aligned dyadic intervals are nested or disjoint) is

p=3: 1,2,4,8,16,32,64,32,2,1;
p=4: 1,4,8,16,8,4,2;
p=5: 2,16,4;
p=6: 4,8,1;
p=7: 1,2,4,1;
p=8: 1,2,2;
p=9: 2.

Total **31** blocks, exactly 14 more than separately rooted rows. Greedy largest aligned block starting at the next uncovered address generates this unique maximal partition. If instead label 0..254, missing code255, the minimum is 23; the 31 depends on the explicitly chosen natural zero convention. It is not an intrinsic geometric symmetry.

* The upper-angle tails p≥7 and p≥8 have precisely 15 and 7 flags. In the local p≥7 chart, label p=7 by 8..15 in q order; the remaining seven by 1..7 in row order, empty zero. This really resolves the top bit into the event p=7. It is a marked enumeration, not a canonical Boolean geometry: the literal coordinate partial order on all 255 flags has width seven (one per p, attained by q=16,15,14,13,12,11,10 respectively). The nonempty subset lattice of eight names has width 70, so no order isomorphism retaining the geometric order.

Thus 255=3·5·17 has a nontrivial exact row-budget echo at 17 and, for the specified zero-reserved rank convention, another at 31. This does NOT show either is the cause of the hyperbolic cutoff. Rather it quantifies the price of preserving a geometric band under one global binary memory chart. This is analogous to [the denominator-deck marking rule](https://github.com/eliottcassidy2000/each-problem/commit/ab258a898115a720b6cd30d4ba7e5d2defb2c8ea) and the [one-outlier Mersenne ladder](https://github.com/eliottcassidy2000/each-problem/commit/6e2fc94a91fa8c9703c89dce043ed256b0f12551), but neither arithmetic theorem implies the other. No Fermat-prime or Collatz proof.

Replay dyadic budget:
```js
for(let start of [0,1]){
 let p=start, rows=[162,43,22,13,8,5,2],out=[];
 for(let n of rows){
   let end=p+n,bs=[];
   while(p<end){let b=p===0?256:p&-p;while(b>end-p)b/=2;bs.push(b);p+=b}
   out.push(bs)
 }
 console.log(start,out,out.flat().length)
}
```

## Optimizing the global chart

If whole bands may be permuted but not interleaved, enumerate all 7!=5040 orderings with missing code zero. Minimum **19**, attained by seven permutations, e.g. band-size order 5,2,13,43,8,22,162; maximum 36. Exact histogram and all minimizers:
{
  "min": 19,
  "max": 36,
  "count": 7,
  "best": [
    [
      5,
      2,
      13,
      43,
      8,
      22,
      162
    ],
    [
      5,
      2,
      8,
      13,
      43,
      22,
      162
    ],
    [
      2,
      13,
      8,
      43,
      5,
      22,
      162
    ],
    [
      2,
      13,
      8,
      5,
      43,
      22,
      162
    ],
    [
      2,
      13,
      5,
      43,
      8,
      22,
      162
    ],
    [
      2,
      5,
      13,
      43,
      8,
      22,
      162
    ],
    [
      2,
      5,
      8,
      13,
      43,
      22,
      162
    ]
  ],
  "hist": {
    "19": 7,
    "20": 20,
    "21": 30,
    "22": 102,
    "23": 191,
    "24": 260,
    "25": 372,
    "26": 446,
    "27": 519,
    "28": 659,
    "29": 627,
    "30": 624,
    "31": 513,
    "32": 325,
    "33": 211,
    "34": 86,
    "35": 46,
    "36": 2
  }
}

The unconstrained optimum with permitted interleaving is exactly 17, as follows from the previous row-wise popcount lower bound. Split each band into its binary summands; order all 17 resulting blocks by increasing size after the reserved singleton zero. Because total capacity including zero is 256, the cumulative position before every next larger size is divisible by that size (all remaining summands are divisible by it). This greedy placement is globally aligned. Therefore three different preservation requirements cost **17 / 19 / 31**, respectively arbitrary block interleaving / contiguous whole bands in best order / original lexicographic band order. The 19 is an exact finite alignment theorem (all 5,040 schedules tested), not a Heegner theorem.

Permutation replay: recurse over all choices of the next unplaced row; start p=1, calculate its smallest aligned cover by the prior greedy routine, accumulate count, advance p by its length. At each leaf tally total. No rank symmetry or partition assumption omitted.
