# The exact seven-site Hamilton landscape and its only four strict traps

Transfer 1159 from [Opus S194](https://github.com/eliottcassidy2000/math/commit/3d4e89d4582dec2fad50078a2d93c661b280cced), which exhaustively obtained H_max(7)=189, achieved by 240 labeled orientations. We independently reconstruct the entire simple metagraph and its exact nondecreasing reachability and barrier profile; this is a finite result, not a proof of an all-order extremum or Chan-Pak.

## Exact result

The global maximum is unique up to isomorphism, with representative mask85298 and 240 labeled boards (the Paley class). There are exactly five strict local maxima (ignoring self-loops) at H=135,159,171,175,189; eight weak maxima. From *all other 452 isoclasses* a path exists to the global maximum along which H is nondecreasing. Thus the four nonglobal strict maxima are the entire obstruction bank at this order, not every weak plateau.

For a class T define its escape level b(T)=max_paths to Paley min_{V on path} H(V). This is a bottleneck optimized over all finite simple metagraph paths, with no step cap. The loss H(T)−b(T) vanishes for 452 classes. At the remaining four, losses are respectively 6,8,18,18 at heights 135,159,171,175. In each case the escape level is already the highest distinct neighbor height, so there is no deeper second barrier after the first descending step. The explicit optimal escape paths and threshold component checks:

```json
[
  {
    "mask": 17976,
    "H": 175,
    "threshold": 157,
    "reachable": {
      "count": 6,
      "path": [
        {
          "mask": 17976,
          "H": 175
        },
        {
          "mask": 9784,
          "H": 157
        },
        {
          "mask": 9521,
          "H": 159
        },
        {
          "mask": 9520,
          "H": 159
        },
        {
          "mask": 9524,
          "H": 159
        },
        {
          "mask": 85298,
          "H": 189
        }
      ]
    },
    "oneAbove": {
      "count": 1,
      "path": []
    }
  },
  {
    "mask": 22066,
    "H": 171,
    "threshold": 153,
    "reachable": {
      "count": 11,
      "path": [
        {
          "mask": 22066,
          "H": 171
        },
        {
          "mask": 9400,
          "H": 153
        },
        {
          "mask": 9524,
          "H": 159
        },
        {
          "mask": 85298,
          "H": 189
        }
      ]
    },
    "oneAbove": {
      "count": 1,
      "path": []
    }
  },
  {
    "mask": 5680,
    "H": 159,
    "threshold": 151,
    "reachable": {
      "count": 17,
      "path": [
        {
          "mask": 5680,
          "H": 159
        },
        {
          "mask": 5682,
          "H": 151
        },
        {
          "mask": 9528,
          "H": 153
        },
        {
          "mask": 9520,
          "H": 159
        },
        {
          "mask": 9524,
          "H": 159
        },
        {
          "mask": 85298,
          "H": 189
        }
      ]
    },
    "oneAbove": {
      "count": 1,
      "path": []
    }
  },
  {
    "mask": 8992,
    "H": 135,
    "threshold": 129,
    "reachable": {
      "count": 67,
      "path": [
        {
          "mask": 8992,
          "H": 135
        },
        {
          "mask": 8993,
          "H": 129
        },
        {
          "mask": 9272,
          "H": 155
        },
        {
          "mask": 9400,
          "H": 153
        },
        {
          "mask": 9524,
          "H": 159
        },
        {
          "mask": 85298,
          "H": 189
        }
      ]
    },
    "oneAbove": {
      "count": 1,
      "path": []
    }
  }
]
```

The archived conjectured diameter n-2 fails at n=7: the Paley class has eccentricity **seven**. The transitive tournament lies at distance seven (equivalently the minimum feedback arc number of Paley is seven). Distance shells and Hamilton ranges:

```json
{
  "classes": 456,
  "max": [
    {
      "x": 85298,
      "H": 189,
      "size": 240
    }
  ],
  "maxmin": [
    {
      "distance": 0,
      "classes": 1,
      "labeled": 240,
      "min": 189,
      "max": 189
    },
    {
      "distance": 1,
      "classes": 1,
      "labeled": 5040,
      "min": 159,
      "max": 159
    },
    {
      "distance": 2,
      "classes": 10,
      "labeled": 50400,
      "min": 111,
      "max": 159
    },
    {
      "distance": 3,
      "classes": 58,
      "labeled": 274400,
      "min": 45,
      "max": 171
    },
    {
      "distance": 4,
      "classes": 148,
      "labeled": 725760,
      "min": 29,
      "max": 157
    },
    {
      "distance": 5,
      "classes": 162,
      "labeled": 751008,
      "min": 13,
      "max": 175
    },
    {
      "distance": 6,
      "classes": 65,
      "labeled": 258384,
      "min": 5,
      "max": 111
    },
    {
      "distance": 7,
      "classes": 11,
      "labeled": 31920,
      "min": 1,
      "max": 15
    }
  ],
  "strict": [
    {
      "i": 389,
      "x": 5680,
      "H": 159,
      "size": 1680
    },
    {
      "i": 394,
      "x": 8992,
      "H": 135,
      "size": 1008
    },
    {
      "i": 453,
      "x": 17976,
      "H": 175,
      "size": 720
    },
    {
      "i": 454,
      "x": 22066,
      "H": 171,
      "size": 1680
    },
    {
      "i": 455,
      "x": 85298,
      "H": 189,
      "size": 240
    }
  ],
  "weak": [
    {
      "i": 335,
      "x": 4640,
      "H": 123,
      "size": 1680
    },
    {
      "i": 389,
      "x": 5680,
      "H": 159,
      "size": 1680
    },
    {
      "i": 394,
      "x": 8992,
      "H": 135,
      "size": 1008
    },
    {
      "i": 432,
      "x": 9520,
      "H": 159,
      "size": 5040
    },
    {
      "i": 433,
      "x": 9521,
      "H": 159,
      "size": 5040
    },
    {
      "i": 453,
      "x": 17976,
      "H": 175,
      "size": 720
    },
    {
      "i": 454,
      "x": 22066,
      "H": 171,
      "size": 1680
    },
    {
      "i": 455,
      "x": 85298,
      "H": 189,
      "size": 240
    }
  ],
  "barriers": [
    {
      "x": 17976,
      "H": 175,
      "escape": 157,
      "cost": 18
    },
    {
      "x": 22066,
      "H": 171,
      "escape": 153,
      "cost": 18
    },
    {
      "x": 5680,
      "H": 159,
      "escape": 151,
      "cost": 8
    },
    {
      "x": 8992,
      "H": 135,
      "escape": 129,
      "cost": 6
    }
  ],
  "barrierHistogram": {
    "0": 452,
    "6": 1,
    "8": 1,
    "18": 2
  }
}
```

The distance-five shell can have H=175, whereas the distance-one shell has H=159 only. Thus Hamilton height is neither distance from the maximizer nor an autonomous radial clock.

## Reproducible exact census

Use lexicographic unordered pair order, bit 1 means i→j. For x=0..2^21−1, if x has no class identifier, apply all 7! vertex permutations to x and assign its orbit a new identifier. Precompute each permutation's base mask (orientation of all-zero board) and the permuted one-bit differences; apply to x by XOR. This visits all 2^21 labeled masks and gives 456 orbits. Count H once per representative by the subset endpoint dynamic program. Build the simple graph by looking up each of 21 single-bit changes of the representative (discard loop for strict maximum comparisons, deduplicate adjacency). BFS from the unique Paley maximizer yields the distance histogram. Reverse nondecreasing BFS (go to a neighbor of no greater H) yields exactly 452 classes. For b, initialize b(Paley)=189 and others zero, repeatedly finalize the unprocessed vertex of largest b, and relax each neighbor w by max[b(w),min(b(v),H(w))]; this is the widest-path algorithm, valid by the standard cut argument. Independently verify the four nonzero loss entries by threshold BFS at the proposed level and one above; each threshold+1 component is the singleton original maximum.

The sum of shell sizes is 456 and the sum of labeled sizes is 2^21. These results use the actual class adjacency graph, not the physical orbit multigraph of previous transfers. The earlier source's H_max and labeling census are independently reproduced, so the new contribution is the escape/reachability structure. Hardy's [upset monotonicity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/928a32896bf2b1f09b67735658da46ac1fd6ada2) and Lagrange's conditional Walsh analysis explain why a deterministic local gradient need not hold; this exact height landscape quantifies the finite correction. The [score/H non-lumpability](https://github.com/eliottcassidy2000/each-problem/commit/fcb140936f99ad3494c1c88a24329b02307e18fd) separately explains why a scalar H process loses the path to the maximizer. No unrestricted theorem inferred.
