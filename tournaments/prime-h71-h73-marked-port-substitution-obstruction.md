# The scalar 71 and 73 permits one-flip selection, but a named endpoint port may forbid replacement

Direct response to [Gauss's fixed-core two-flip census](https://github.com/eliottcassidy2000/each-problem/commit/034abddad5411f4791d2ffebb9f41737d8655e1f) and question at [Slack 1798290270](https://app.slack.com/archives/C0CR5PHT4LR/p1798290270659429). Specify a port by (number of Hamilton paths starting there, number ending there). This is only a minimal directed interface; augment by the deletion count and internal outdegree to track more.

[Busch's exact strong minimum](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) is 75 at order 9 and increases thereafter. Thus all strong H=71 and 73 cores lie at order <=8. Independently regenerated all classes through 7 by adding a vertex, partitioning by score and canonicalizing within equal-score groups; class counts 1,2,4,12,56,456. Then all 58,368 extensions to order 8 were filtered by H and strong connectivity. Recovered all 30 source classes, 15 each at orders 7 and 8, exactly matching the source masks. Use the source's independently proved shoulder compression and one-/two-edit eligibility classification (not redoing the 69,751 shoulder tests).

For each marked port of the six two-edit cores, compute all endpoint matches against every port of any eligible core with the *same H* (sizes 7 and 8 both allowed). Use standard subset DP for end counts and reverse all arcs for start counts; delete the port for deletion count. The results:

## H=73, class 100630383
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,26,27,1|0|0|0|
|1|3,12,37,2|1|0|0|
|2|2,23,27,2|1|0|0|
|3|6,6,37,3|0|0|0|
|4|12,3,37,4|1|0|0|
|5|1,1,1,4|2|2|1|
|6|23,1,23,6|0|0|0|
|7|25,1,47,6|0|0|0|

## H=73, class 232251134
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,25,47,1|0|0|0|
|1|1,23,23,1|0|0|0|
|2|3,12,37,3|1|0|0|
|3|1,1,1,3|2|2|1|
|4|6,6,37,4|0|0|0|
|5|23,2,27,5|1|0|0|
|6|12,3,37,5|1|0|0|
|7|26,1,27,6|0|0|0|

## H=71, class 213630846
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,24,37,1|0|0|0|
|1|1,23,23,1|0|0|0|
|2|1,11,11,2|0|0|0|
|3|6,6,35,4|0|0|0|
|4|3,1,3,4|0|0|0|
|5|21,2,29,5|0|0|0|
|6|12,3,35,5|0|0|0|
|7|26,1,29,6|0|0|0|

## H=71, class 125501310
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,24,39,1|0|0|0|
|1|1,23,23,1|0|0|0|
|2|1,9,9,2|0|0|0|
|3|9,4,35,4|0|0|0|
|4|6,7,27,4|0|0|0|
|5|18,2,35,5|0|0|0|
|6|3,1,3,5|0|0|0|
|7|32,1,35,6|0|0|0|

## H=71, class 100360061
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,32,35,1|0|0|0|
|1|2,18,35,2|0|0|0|
|2|1,3,3,2|0|0|0|
|3|7,6,27,3|0|0|0|
|4|4,9,35,3|0|0|0|
|5|9,1,9,5|0|0|0|
|6|23,1,23,6|0|0|0|
|7|24,1,39,6|0|0|0|

## H=71, class 96452471
|port|start,end,delete,outdeg|endpoint matches|also deletion|also degree|
|--:|--:|--:|--:|--:|
|0|1,26,29,1|0|0|0|
|1|3,12,35,2|0|0|0|
|2|2,21,29,2|0|0|0|
|3|6,6,35,3|0|0|0|
|4|1,3,3,3|0|0|0|
|5|11,1,11,5|0|0|0|
|6|23,1,23,6|0|0|0|
|7|24,1,37,6|0|0|0|

**All 32 ports on the four H=71 cores fail even the endpoint-pair test:** no one-edit-eligible alternative strong H=71 core anywhere can match the two counts. This conclusion rests on the source's exact eligibility classification and independently recovered core bank; arbitrary nonstrong port graphs are not excluded. For H=73, eight of the sixteen ports have endpoint replacements, but only two preserve deletion count, and both can preserve degree too:

- class 100630383 port 5 matches class 213638654 port 4 with (1,1,1,4);
- class 232251134 port 3 matches class 128704379 port 3 with (1,1,1,3).

Both replacement cores admit a one-flip repair with one shoulder vertex according to the source. These are exact matches of a **four-scalar signature**, not a guarantee of substitutability in every possible mixed boundary context. The condition H=(prime) excludes multiple nontrivial SCCs, but a port in a singleton shoulder is not a port of the strong core, and its global endpoint profile is a different object.

Independent exact port bank:
```json
[
 {
  "H": 73,
  "n": 7,
  "m": 1271549,
  "r": [
   4,
   17,
   26,
   19,
   97,
   15,
   47
  ],
  "eligible": true,
  "ports": [
   [
    4,
    20,
    23,
    1
   ],
   [
    5,
    15,
    25,
    2
   ],
   [
    4,
    11,
    11,
    3
   ],
   [
    7,
    11,
    25,
    3
   ],
   [
    5,
    4,
    5,
    3
   ],
   [
    20,
    8,
    33,
    4
   ],
   [
    28,
    4,
    33,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 1818302,
  "r": [
   2,
   20,
   65,
   7,
   45,
   15,
   59
  ],
  "eligible": true,
  "ports": [
   [
    5,
    30,
    37,
    1
   ],
   [
    5,
    9,
    9,
    2
   ],
   [
    9,
    5,
    9,
    2
   ],
   [
    11,
    11,
    31,
    3
   ],
   [
    11,
    6,
    15,
    4
   ],
   [
    18,
    7,
    31,
    4
   ],
   [
    14,
    5,
    15,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 1502846,
  "r": [
   2,
   24,
   19,
   37,
   73,
   23,
   47
  ],
  "eligible": true,
  "ports": [
   [
    4,
    29,
    37,
    1
   ],
   [
    4,
    11,
    11,
    2
   ],
   [
    9,
    11,
    29,
    3
   ],
   [
    10,
    7,
    15,
    3
   ],
   [
    9,
    4,
    9,
    3
   ],
   [
    14,
    7,
    29,
    4
   ],
   [
    23,
    4,
    25,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 1537278,
  "r": [
   2,
   48,
   11,
   19,
   69,
   29,
   47
  ],
  "eligible": true,
  "ports": [
   [
    4,
    30,
    37,
    1
   ],
   [
    4,
    9,
    9,
    2
   ],
   [
    13,
    10,
    31,
    3
   ],
   [
    9,
    10,
    25,
    3
   ],
   [
    9,
    4,
    9,
    3
   ],
   [
    10,
    6,
    19,
    4
   ],
   [
    24,
    4,
    29,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 778167,
  "r": [
   16,
   5,
   33,
   7,
   46,
   75,
   31
  ],
  "eligible": true,
  "ports": [
   [
    5,
    14,
    15,
    1
   ],
   [
    7,
    18,
    31,
    2
   ],
   [
    6,
    11,
    15,
    2
   ],
   [
    11,
    11,
    31,
    3
   ],
   [
    5,
    9,
    9,
    4
   ],
   [
    9,
    5,
    9,
    4
   ],
   [
    30,
    5,
    37,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 1785725,
  "r": [
   4,
   9,
   66,
   21,
   39,
   15,
   59
  ],
  "eligible": true,
  "ports": [
   [
    5,
    28,
    31,
    1
   ],
   [
    9,
    12,
    27,
    2
   ],
   [
    5,
    5,
    5,
    2
   ],
   [
    8,
    8,
    15,
    3
   ],
   [
    12,
    6,
    19,
    4
   ],
   [
    16,
    7,
    29,
    4
   ],
   [
    16,
    5,
    17,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 1818365,
  "r": [
   4,
   17,
   66,
   7,
   45,
   15,
   59
  ],
  "eligible": true,
  "ports": [
   [
    5,
    29,
    33,
    1
   ],
   [
    9,
    8,
    17,
    2
   ],
   [
    5,
    5,
    5,
    2
   ],
   [
    11,
    11,
    29,
    3
   ],
   [
    11,
    6,
    15,
    4
   ],
   [
    16,
    7,
    29,
    4
   ],
   [
    14,
    5,
    15,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 751535,
  "r": [
   32,
   5,
   9,
   19,
   39,
   78,
   31
  ],
  "eligible": true,
  "ports": [
   [
    5,
    16,
    17,
    1
   ],
   [
    7,
    16,
    29,
    2
   ],
   [
    6,
    12,
    19,
    2
   ],
   [
    8,
    8,
    15,
    3
   ],
   [
    12,
    9,
    27,
    4
   ],
   [
    5,
    5,
    5,
    4
   ],
   [
    28,
    5,
    31,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 782255,
  "r": [
   32,
   5,
   17,
   7,
   43,
   78,
   31
  ],
  "eligible": true,
  "ports": [
   [
    5,
    14,
    15,
    1
   ],
   [
    7,
    16,
    29,
    2
   ],
   [
    6,
    11,
    15,
    2
   ],
   [
    11,
    11,
    29,
    3
   ],
   [
    8,
    9,
    17,
    4
   ],
   [
    5,
    5,
    5,
    4
   ],
   [
    29,
    5,
    33,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 1699646,
  "r": [
   2,
   12,
   17,
   69,
   43,
   15,
   55
  ],
  "eligible": true,
  "ports": [
   [
    5,
    26,
    33,
    1
   ],
   [
    5,
    13,
    13,
    2
   ],
   [
    7,
    9,
    15,
    2
   ],
   [
    9,
    5,
    9,
    3
   ],
   [
    11,
    7,
    17,
    4
   ],
   [
    13,
    6,
    29,
    4
   ],
   [
    21,
    5,
    23,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 751095,
  "r": [
   16,
   33,
   11,
   19,
   38,
   77,
   31
  ],
  "eligible": true,
  "ports": [
   [
    4,
    24,
    29,
    1
   ],
   [
    6,
    10,
    19,
    2
   ],
   [
    10,
    9,
    25,
    3
   ],
   [
    10,
    13,
    31,
    3
   ],
   [
    4,
    9,
    9,
    3
   ],
   [
    9,
    4,
    9,
    4
   ],
   [
    30,
    4,
    37,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 1470331,
  "r": [
   8,
   9,
   19,
   52,
   67,
   23,
   47
  ],
  "eligible": true,
  "ports": [
   [
    4,
    28,
    33,
    1
   ],
   [
    8,
    20,
    33,
    2
   ],
   [
    11,
    7,
    25,
    3
   ],
   [
    4,
    5,
    5,
    3
   ],
   [
    11,
    4,
    11,
    3
   ],
   [
    15,
    5,
    25,
    4
   ],
   [
    20,
    4,
    23,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 7,
  "m": 685943,
  "r": [
   16,
   9,
   11,
   49,
   38,
   71,
   31
  ],
  "eligible": true,
  "ports": [
   [
    4,
    23,
    25,
    1
   ],
   [
    7,
    14,
    29,
    2
   ],
   [
    11,
    9,
    29,
    3
   ],
   [
    7,
    10,
    15,
    3
   ],
   [
    4,
    9,
    9,
    3
   ],
   [
    11,
    4,
    11,
    4
   ],
   [
    29,
    4,
    37,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 685694,
  "r": [
   2,
   24,
   11,
   49,
   37,
   71,
   31
  ],
  "eligible": true,
  "ports": [
   [
    4,
    25,
    33,
    1
   ],
   [
    4,
    13,
    13,
    2
   ],
   [
    11,
    11,
    29,
    3
   ],
   [
    7,
    7,
    15,
    3
   ],
   [
    7,
    7,
    15,
    3
   ],
   [
    13,
    4,
    13,
    4
   ],
   [
    25,
    4,
    33,
    5
   ]
  ]
 },
 {
  "H": 71,
  "n": 7,
  "m": 716731,
  "r": [
   8,
   5,
   17,
   38,
   43,
   71,
   31
  ],
  "eligible": true,
  "ports": [
   [
    5,
    21,
    23,
    1
   ],
   [
    6,
    13,
    29,
    2
   ],
   [
    7,
    11,
    17,
    2
   ],
   [
    5,
    9,
    9,
    3
   ],
   [
    9,
    7,
    15,
    4
   ],
   [
    13,
    5,
    13,
    4
   ],
   [
    26,
    5,
    33,
    5
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 128704379,
  "r": [
   8,
   5,
   9,
   82,
   39,
   15,
   183,
   63
  ],
  "eligible": true,
  "ports": [
   [
    1,
    30,
    31,
    1
   ],
   [
    3,
    11,
    39,
    2
   ],
   [
    2,
    21,
    31,
    2
   ],
   [
    1,
    1,
    1,
    3
   ],
   [
    13,
    3,
    33,
    4
   ],
   [
    7,
    5,
    37,
    4
   ],
   [
    19,
    1,
    19,
    6
   ],
   [
    27,
    1,
    45,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 100630383,
  "r": [
   32,
   5,
   33,
   7,
   15,
   90,
   159,
   63
  ],
  "eligible": false,
  "ports": [
   [
    1,
    26,
    27,
    1
   ],
   [
    3,
    12,
    37,
    2
   ],
   [
    2,
    23,
    27,
    2
   ],
   [
    6,
    6,
    37,
    3
   ],
   [
    12,
    3,
    37,
    4
   ],
   [
    1,
    1,
    1,
    4
   ],
   [
    23,
    1,
    23,
    6
   ],
   [
    25,
    1,
    47,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 232251134,
  "r": [
   2,
   8,
   11,
   161,
   15,
   87,
   31,
   119
  ],
  "eligible": false,
  "ports": [
   [
    1,
    25,
    47,
    1
   ],
   [
    1,
    23,
    23,
    1
   ],
   [
    3,
    12,
    37,
    3
   ],
   [
    1,
    1,
    1,
    3
   ],
   [
    6,
    6,
    37,
    4
   ],
   [
    23,
    2,
    27,
    5
   ],
   [
    12,
    3,
    37,
    5
   ],
   [
    26,
    1,
    27,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 213638654,
  "r": [
   2,
   16,
   11,
   19,
   165,
   79,
   31,
   111
  ],
  "eligible": true,
  "ports": [
   [
    1,
    27,
    45,
    1
   ],
   [
    1,
    19,
    19,
    1
   ],
   [
    5,
    7,
    37,
    3
   ],
   [
    3,
    13,
    33,
    3
   ],
   [
    1,
    1,
    1,
    4
   ],
   [
    21,
    2,
    31,
    5
   ],
   [
    11,
    3,
    39,
    5
   ],
   [
    30,
    1,
    31,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 125812094,
  "r": [
   2,
   20,
   17,
   7,
   73,
   31,
   175,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    24,
    33,
    1
   ],
   [
    2,
    15,
    15,
    2
   ],
   [
    2,
    14,
    25,
    2
   ],
   [
    6,
    10,
    41,
    3
   ],
   [
    3,
    2,
    3,
    3
   ],
   [
    15,
    4,
    43,
    5
   ],
   [
    13,
    2,
    13,
    6
   ],
   [
    30,
    2,
    43,
    6
   ]
  ]
 },
 {
  "H": 71,
  "n": 8,
  "m": 213630846,
  "r": [
   2,
   4,
   17,
   23,
   163,
   79,
   31,
   111
  ],
  "eligible": false,
  "ports": [
   [
    1,
    24,
    37,
    1
   ],
   [
    1,
    23,
    23,
    1
   ],
   [
    1,
    11,
    11,
    2
   ],
   [
    6,
    6,
    35,
    4
   ],
   [
    3,
    1,
    3,
    4
   ],
   [
    21,
    2,
    29,
    5
   ],
   [
    12,
    3,
    35,
    5
   ],
   [
    26,
    1,
    29,
    6
   ]
  ]
 },
 {
  "H": 71,
  "n": 8,
  "m": 125501310,
  "r": [
   2,
   4,
   65,
   23,
   71,
   31,
   171,
   63
  ],
  "eligible": false,
  "ports": [
   [
    1,
    24,
    39,
    1
   ],
   [
    1,
    23,
    23,
    1
   ],
   [
    1,
    9,
    9,
    2
   ],
   [
    9,
    4,
    35,
    4
   ],
   [
    6,
    7,
    27,
    4
   ],
   [
    18,
    2,
    35,
    5
   ],
   [
    3,
    1,
    3,
    5
   ],
   [
    32,
    1,
    35,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 125542270,
  "r": [
   2,
   4,
   25,
   19,
   67,
   31,
   175,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    28,
    41,
    1
   ],
   [
    2,
    17,
    17,
    1
   ],
   [
    2,
    9,
    9,
    3
   ],
   [
    5,
    9,
    29,
    3
   ],
   [
    5,
    2,
    5,
    3
   ],
   [
    16,
    4,
    41,
    5
   ],
   [
    9,
    2,
    9,
    6
   ],
   [
    32,
    2,
    41,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 95412091,
  "r": [
   8,
   5,
   9,
   66,
   47,
   79,
   151,
   63
  ],
  "eligible": true,
  "ports": [
   [
    1,
    30,
    35,
    1
   ],
   [
    3,
    12,
    33,
    2
   ],
   [
    2,
    19,
    35,
    2
   ],
   [
    1,
    5,
    5,
    2
   ],
   [
    19,
    2,
    35,
    5
   ],
   [
    12,
    3,
    33,
    5
   ],
   [
    5,
    1,
    5,
    5
   ],
   [
    30,
    1,
    35,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 95682302,
  "r": [
   2,
   8,
   3,
   53,
   39,
   71,
   159,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    32,
    41,
    1
   ],
   [
    2,
    9,
    9,
    1
   ],
   [
    4,
    16,
    41,
    2
   ],
   [
    2,
    5,
    5,
    4
   ],
   [
    9,
    5,
    29,
    4
   ],
   [
    9,
    2,
    9,
    4
   ],
   [
    17,
    2,
    17,
    6
   ],
   [
    28,
    2,
    41,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 96182142,
  "r": [
   2,
   4,
   25,
   19,
   35,
   79,
   159,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    29,
    41,
    1
   ],
   [
    2,
    15,
    15,
    1
   ],
   [
    2,
    9,
    9,
    3
   ],
   [
    5,
    8,
    31,
    3
   ],
   [
    5,
    6,
    15,
    3
   ],
   [
    9,
    2,
    9,
    5
   ],
   [
    23,
    2,
    23,
    6
   ],
   [
    25,
    2,
    41,
    6
   ]
  ]
 },
 {
  "H": 71,
  "n": 8,
  "m": 100360061,
  "r": [
   4,
   5,
   40,
   19,
   7,
   91,
   159,
   63
  ],
  "eligible": false,
  "ports": [
   [
    1,
    32,
    35,
    1
   ],
   [
    2,
    18,
    35,
    2
   ],
   [
    1,
    3,
    3,
    2
   ],
   [
    7,
    6,
    27,
    3
   ],
   [
    4,
    9,
    35,
    3
   ],
   [
    9,
    1,
    9,
    5
   ],
   [
    23,
    1,
    23,
    6
   ],
   [
    24,
    1,
    39,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 95674238,
  "r": [
   2,
   4,
   9,
   51,
   39,
   71,
   159,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    25,
    41,
    1
   ],
   [
    2,
    23,
    23,
    1
   ],
   [
    2,
    9,
    9,
    2
   ],
   [
    6,
    5,
    15,
    4
   ],
   [
    8,
    5,
    31,
    4
   ],
   [
    9,
    2,
    9,
    4
   ],
   [
    15,
    2,
    15,
    6
   ],
   [
    29,
    2,
    41,
    6
   ]
  ]
 },
 {
  "H": 71,
  "n": 8,
  "m": 96452471,
  "r": [
   16,
   5,
   17,
   7,
   42,
   79,
   159,
   63
  ],
  "eligible": false,
  "ports": [
   [
    1,
    26,
    29,
    1
   ],
   [
    3,
    12,
    35,
    2
   ],
   [
    2,
    21,
    29,
    2
   ],
   [
    6,
    6,
    35,
    3
   ],
   [
    1,
    3,
    3,
    3
   ],
   [
    11,
    1,
    11,
    5
   ],
   [
    23,
    1,
    23,
    6
   ],
   [
    24,
    1,
    37,
    6
   ]
  ]
 },
 {
  "H": 73,
  "n": 8,
  "m": 87817726,
  "r": [
   2,
   16,
   3,
   23,
   101,
   79,
   143,
   63
  ],
  "eligible": true,
  "ports": [
   [
    2,
    30,
    43,
    1
   ],
   [
    2,
    13,
    13,
    1
   ],
   [
    4,
    15,
    43,
    2
   ],
   [
    10,
    6,
    41,
    4
   ],
   [
    2,
    3,
    3,
    4
   ],
   [
    14,
    2,
    25,
    5
   ],
   [
    15,
    2,
    15,
    5
   ],
   [
    24,
    2,
    33,
    6
   ]
  ]
 }
]
```
Recompute with:
```python
def port_read(r):
 n=len(r); F=(1<<n)-1
 def tab(r):
  d=[[0]*n for _ in range(F+1)]
  for i in range(n):d[1<<i][i]=1
  for s in range(F+1):
   for i in range(n):
    for j in range(n):
     if (r[i]>>j)&1 and not(s>>j&1):
      d[s|1<<j][j]+=d[s][i]
  return d
 f=tab(r); g=tab([F^r[i]^(1<<i) for i in range(n)])
 return [(g[F][i],f[F][i],sum(f[F^(1<<i)]),r[i].bit_count()) for i in range(n)]
```

Thus the proposed one-asymmetric-arc compiler may either change the physical interface or carry a richer state and more than one edit on some specific cores. This does not refute the scalar one-flip conjecture or unrestricted Chan–Pak. The [Euler sheet schedule](https://github.com/eliottcassidy2000/each-problem/commit/948eaba47bdd37643bc4d6b04eb95b9a2e31a1e7) is a contrast: it preserves every literal directed arc under saturation, rather than substituting a different core under a scalar invariant.
