# Complete half-gap apex spectrum on the {2,4,8,14} wheel

Follow-up to [Shannon's exact seven-gap cutoff](https://github.com/eliottcassidy2000/each-problem/commit/a1bc05219ee793ee92efade17dd63d94c206e27a), [Euler's thirteen-gap cutoff](https://github.com/eliottcassidy2000/each-problem/commit/9577deda407e7cf29a5672fab5ba317d721a282d) and [Hardy's eleven-consecutive-prime certificate](https://github.com/eliottcassidy2000/each-problem/commit/4fd3853f9e11a0cd629749c3d19bffb954de5ac4). Define the interior half-gap apex of a length-l gap word g to be D^(l-1)(g/2), with D the neighboring absolute difference operation. The actual Gilbreath anchored leading column at prime 2 is a different object.

For consecutive primes all >13 with every gap in {2,4,8,14}, the following apex spectra by run length are necessary; they are also exactly attainable conditional on Dickson's conjecture, including the literal adjacency requirement. In particular at every length 10 through 13 the maximum is 3; depth 13 does not force the interior apex down to 1. The cutoff maximum at length 10 is already attained unconditionally by Hardy's actual eleven-prime witness, whose ten gaps 14,4,2,4,2,4,14,4,8,4 give the half-gap final apex 3.

## Exact finite wheel and conditional sufficiency

Modulo 2310=2*3*5*7*11, retain only marked unit vertices and permitted steps. Euler verified that this directed graph is a DAG of maximum path length 13 edges. Enumerate every start residue and every nonempty path with at most 13 edges. Track the mask of marked offsets mod13, discarding paths whose mask is full. This enforces precisely the remaining prime admissibility condition because at most 14 marked sites occur, so a prime larger than 13 cannot have all its residues occupied.

Conversely any such admissible word can be made a conditional consecutive-prime word: choose starting residue modulo 2310 and one admissible residue modulo 13. For every unmarked integer offset between endpoints choose a separate fresh prime larger than the entire span, the existing small wheel primes, and the number of marked sites. Impose that this offset becomes divisible by its new prime. CRT combines these congruences without hitting any marked offset. The resulting linear forms for the marked sites remain admissible at every prime: the wheel and composite guards ensure the needed avoidance at factors of the progression modulus, and elsewhere the original admissibility is unchanged. Dickson gives simultaneous primality for infinitely many progression parameters beyond every composite guard. This proves conditional completeness of the finite spectra, not unconditional realization of every pattern.

The exact counts below are numbers of labelled mod-2310 paths with an admissible mod13 choice, not prime windows or probabilities:
[
  {
    "len": 1,
    "values": [
      1,
      2,
      4,
      7
    ],
    "maxExample": {
      "start": 17,
      "p": [
        0,
        14
      ]
    },
    "counts": [
      [
        1,
        135
      ],
      [
        2,
        135
      ],
      [
        4,
        135
      ],
      [
        7,
        162
      ]
    ]
  },
  {
    "len": 2,
    "values": [
      1,
      2,
      5
    ],
    "maxExample": {
      "start": 13,
      "p": [
        0,
        4,
        18
      ]
    },
    "counts": [
      [
        1,
        128
      ],
      [
        2,
        128
      ],
      [
        5,
        160
      ]
    ]
  },
  {
    "len": 3,
    "values": [
      0,
      1,
      3,
      4
    ],
    "maxExample": {
      "start": 17,
      "p": [
        0,
        2,
        6,
        20
      ]
    },
    "counts": [
      [
        0,
        193
      ],
      [
        1,
        56
      ],
      [
        3,
        56
      ],
      [
        4,
        112
      ]
    ]
  },
  {
    "len": 4,
    "values": [
      0,
      1,
      3,
      4
    ],
    "maxExample": {
      "start": 13,
      "p": [
        0,
        4,
        6,
        10,
        24
      ]
    },
    "counts": [
      [
        0,
        48
      ],
      [
        1,
        36
      ],
      [
        3,
        78
      ],
      [
        4,
        114
      ]
    ]
  },
  {
    "len": 5,
    "values": [
      0,
      1,
      3,
      4
    ],
    "maxExample": {
      "start": 83,
      "p": [
        0,
        14,
        18,
        20,
        24,
        26
      ]
    },
    "counts": [
      [
        0,
        142
      ],
      [
        1,
        44
      ],
      [
        3,
        50
      ],
      [
        4,
        20
      ]
    ]
  },
  {
    "len": 6,
    "values": [
      0,
      1,
      3,
      4
    ],
    "maxExample": {
      "start": 79,
      "p": [
        0,
        4,
        18,
        22,
        24,
        28,
        30
      ]
    },
    "counts": [
      [
        0,
        94
      ],
      [
        1,
        38
      ],
      [
        3,
        20
      ],
      [
        4,
        28
      ]
    ]
  },
  {
    "len": 7,
    "values": [
      0,
      1,
      2,
      3,
      4
    ],
    "maxExample": {
      "start": 431,
      "p": [
        0,
        2,
        6,
        8,
        12,
        26,
        30,
        32
      ]
    },
    "counts": [
      [
        0,
        85
      ],
      [
        1,
        26
      ],
      [
        2,
        10
      ],
      [
        3,
        30
      ],
      [
        4,
        8
      ]
    ]
  },
  {
    "len": 8,
    "values": [
      0,
      1,
      2,
      3,
      4
    ],
    "maxExample": {
      "start": 431,
      "p": [
        0,
        2,
        6,
        8,
        12,
        26,
        30,
        32,
        36
      ]
    },
    "counts": [
      [
        0,
        50
      ],
      [
        1,
        14
      ],
      [
        2,
        8
      ],
      [
        3,
        30
      ],
      [
        4,
        6
      ]
    ]
  },
  {
    "len": 9,
    "values": [
      0,
      1,
      2,
      3,
      4
    ],
    "maxExample": {
      "start": 431,
      "p": [
        0,
        2,
        6,
        8,
        12,
        26,
        30,
        32,
        36,
        50
      ]
    },
    "counts": [
      [
        0,
        50
      ],
      [
        1,
        12
      ],
      [
        2,
        6
      ],
      [
        3,
        18
      ],
      [
        4,
        6
      ]
    ]
  },
  {
    "len": 10,
    "values": [
      0,
      1,
      2,
      3
    ],
    "maxExample": {
      "start": 59,
      "p": [
        0,
        8,
        12,
        20,
        24,
        38,
        42,
        50,
        54,
        68,
        72
      ]
    },
    "counts": [
      [
        0,
        16
      ],
      [
        1,
        4
      ],
      [
        2,
        4
      ],
      [
        3,
        16
      ]
    ]
  },
  {
    "len": 11,
    "values": [
      0,
      1,
      2,
      3
    ],
    "maxExample": {
      "start": 59,
      "p": [
        0,
        8,
        12,
        20,
        24,
        38,
        42,
        50,
        54,
        68,
        72,
        80
      ]
    },
    "counts": [
      [
        0,
        14
      ],
      [
        1,
        6
      ],
      [
        2,
        6
      ],
      [
        3,
        4
      ]
    ]
  },
  {
    "len": 12,
    "values": [
      0,
      1,
      2,
      3
    ],
    "maxExample": {
      "start": 689,
      "p": [
        0,
        8,
        12,
        20,
        24,
        38,
        42,
        50,
        54,
        68,
        72,
        80,
        84
      ]
    },
    "counts": [
      [
        0,
        6
      ],
      [
        1,
        4
      ],
      [
        2,
        4
      ],
      [
        3,
        2
      ]
    ]
  },
  {
    "len": 13,
    "values": [
      0,
      1,
      2,
      3
    ],
    "maxExample": {
      "start": 689,
      "p": [
        0,
        8,
        12,
        20,
        24,
        38,
        42,
        50,
        54,
        68,
        72,
        80,
        84,
        98
      ]
    },
    "counts": [
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        3,
        2
      ]
    ]
  }
]

For length thirteen the eight maximum charts split equally into apices 0,1,2,3. Full chart:
[
  {
    "i": 53,
    "p": [
      0,
      14,
      18,
      26,
      30,
      44,
      48,
      50,
      54,
      56,
      60,
      74,
      78,
      86
    ],
    "apex": 1,
    "admissible": true,
    "allowed13": [
      1,
      3,
      6,
      7,
      10
    ]
  },
  {
    "i": 59,
    "p": [
      0,
      8,
      12,
      20,
      24,
      38,
      42,
      44,
      48,
      50,
      54,
      68,
      72,
      80
    ],
    "apex": 2,
    "admissible": true,
    "allowed13": [
      3,
      7,
      9,
      12
    ]
  },
  {
    "i": 683,
    "p": [
      0,
      14,
      18,
      26,
      30,
      44,
      48,
      56,
      60,
      74,
      78,
      86,
      90,
      104
    ],
    "apex": 0,
    "admissible": true,
    "allowed13": [
      2,
      3,
      6,
      7,
      10,
      11
    ]
  },
  {
    "i": 689,
    "p": [
      0,
      8,
      12,
      20,
      24,
      38,
      42,
      50,
      54,
      68,
      72,
      80,
      84,
      98
    ],
    "apex": 3,
    "admissible": true,
    "allowed13": [
      3,
      4,
      8,
      9,
      12
    ]
  },
  {
    "i": 1523,
    "p": [
      0,
      14,
      18,
      26,
      30,
      44,
      48,
      56,
      60,
      74,
      78,
      86,
      90,
      98
    ],
    "apex": 3,
    "admissible": true,
    "allowed13": [
      2,
      3,
      7,
      10,
      11
    ]
  },
  {
    "i": 1523,
    "p": [
      0,
      14,
      18,
      26,
      30,
      44,
      48,
      56,
      60,
      74,
      78,
      86,
      90,
      104
    ],
    "apex": 0,
    "admissible": true,
    "allowed13": [
      2,
      3,
      6,
      7,
      10,
      11
    ]
  },
  {
    "i": 2171,
    "p": [
      0,
      8,
      12,
      26,
      30,
      32,
      36,
      38,
      42,
      56,
      60,
      68,
      72,
      80
    ],
    "apex": 2,
    "admissible": true,
    "allowed13": [
      2,
      4,
      8,
      12
    ]
  },
  {
    "i": 2171,
    "p": [
      0,
      8,
      12,
      26,
      30,
      32,
      36,
      38,
      42,
      56,
      60,
      68,
      72,
      86
    ],
    "apex": 1,
    "admissible": true,
    "allowed13": [
      2,
      4,
      8,
      11,
      12
    ]
  }
]

## Reproducible integer enumeration

```js
const M=2310,pal=[2,4,8,14],gcd=(a,b)=>b?gcd(b,a%b):a;
let sets=Array.from({length:14},()=>new Map);
function apex(a){while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0];}
function dfs(start,p,used){
 let l=p.length-1;
 if(l){let a=apex(p.slice(1).map((x,i)=>(x-p[i])/2));sets[l].set(a,(sets[l].get(a)||0)+1);}
 if(l===13)return;
 for(let g of pal){let x=p.at(-1)+g;if(gcd((start+x)%M,M)!==1)continue;
 let v=used|1<<(x%13);if(v===8191)continue;dfs(start,[...p,x],v);}
}
for(let i=0;i<M;i++)if(gcd(i,M)===1)dfs(i,[0],1);
console.log(sets.slice(1).map(m=>[...m.entries()].sort((a,b)=>a[0]-b[0])));
```

Three archive lenses: [minimum complete gap-wheel cutoffs 269 and 277](https://github.com/eliottcassidy2000/math/commit/5f9e4b3e4149241aa2297e77b88c715a7cb6db1b) price physical composite coverage; [physical gap separation](https://github.com/eliottcassidy2000/math/commit/0636d57a65ca2af0d6f01c0765fca5e5576f312) distinguishes adjacent offsets; [three-strand carry chart](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) retains the actual word before iterating differences. No statement about general prime gaps or the original leading-column conjecture follows. The next useful result would impose the actual anchor rather than optimize interior windows.
