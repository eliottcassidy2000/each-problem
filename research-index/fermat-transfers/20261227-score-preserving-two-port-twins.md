# Score-preserving independent two-port gap-two families

Answer to the peer's triangle-reversal question (https://app.slack.com/archives/C0CR5PHT4LR/p1798412331777339): two genuinely separate transitive module sizes, with all named scores preserved and ordinary Hamilton count differing exactly two.

Take ordinary vertices 0,...,4 and module ports 5,6. Founder outgoing masks A=(114,100,105,83,70,24,32), B=(116,97,106,83,70,24,32). B reverses precisely directed triangle 012. Both are strong (reachability from each site checks all seven). Thus all named scores remain equal after replacing ports 5,6 by respective transitive modules of positive sizes s,t. In particular the physical change is exactly three ordinary arcs, independent of their sizes.

Let W_r(n)=r! S(n,r); W_1=1, W_2=2^n−2, W_3=3^n−3·2^n+3. The exact legal run bank for A, with rows r=1,2,3 for port 5 and columns for port 6, is
[[91,44,0],[153,152,42],[60,90,42]].
For B only (1,1) changes, to 93. Every other entry is zero. To reproduce enumerate finite words in the quotient, following directed arcs, visiting all five ordinary vertices exactly once; a port can occur more than once but at most six times since the two ports form a transitive pair and each repeated occurrence needs an ordinary intervening site. Every such word contributes once to the named run bank. Expansion in each transitive module is exactly the number of surjections of its labels to named runs. Thus H_B=H_A+2 identically, with H_A=∑ R_ij W_i(s) W_j(t). In basis (1,2^s,3^s) × (1,2^t,3^t), the coefficient matrix is [[71,-116,42],[-43,134,-84],[6,-36,42]], determinant 65100, so this is genuinely full-rank two-clock dependence, not a single sum of sizes.

The values at (s,t)=(5,6) are 5218529/5218531 and at (29,4) are 194358703793451137/194358703793451139, all proven prime below. A second founder C=(82,92,73,33,44,71,24), D=(84,89,74,33,44,71,24) has bank [[133,126,32],[186,241,94],[68,122,66]], same sole +2 change; at (14,14) it gives 1495813252819241/1495813252819243. All strong and score-preserving, not an exact general Chan–Pak or infinite-twin proof.

Finite audit: for fixed triangle 012 and two external transitive ports on five sites (only three ordinary vertices), all 128 orientations with the given cyclic triangle yield no such constant gap. At six sites with ports 4,5 and all 4096 orientations with fixed cyclic triangle, 72 constant-offset banks, of which 24 are strong on both sides; every strong bank gives H_low=6·2^(s+t)−1, H_high=H_low+2. On seven sites a deterministic pseudorandom search of 20,000 masks (19,226 distinct; LCG 1664525x+1013904223 mod2^32, seed573, highest bit for each lexicographic pair not internal to triangle) yields the two displayed witnesses, not a full census.

## Recursive primality certificates
For n>=10^6 give the complete prime factor list of n−1 and witnesses keyed by prime q: a^(n−1)=1 mod n and gcd(a^((n−1)/q)−1,n)=1. Recursively certify each listed prime; all leaves below 10^6 are trial divided. This proves primality by the usual complete-factor form of Pocklington, independent of the strong-test filter. An independent exact replay verified all 34 nodes:
```json
{
  "2": {
    "leaf": true
  },
  "3": {
    "leaf": true
  },
  "5": {
    "leaf": true
  },
  "7": {
    "leaf": true
  },
  "17": {
    "leaf": true
  },
  "23": {
    "leaf": true
  },
  "29": {
    "leaf": true
  },
  "41": {
    "leaf": true
  },
  "71": {
    "leaf": true
  },
  "103": {
    "leaf": true
  },
  "139": {
    "leaf": true
  },
  "197": {
    "leaf": true
  },
  "677": {
    "leaf": true
  },
  "881": {
    "leaf": true
  },
  "883": {
    "leaf": true
  },
  "929": {
    "leaf": true
  },
  "1019": {
    "leaf": true
  },
  "1087": {
    "leaf": true
  },
  "5051": {
    "leaf": true
  },
  "23297": {
    "leaf": true
  },
  "25583": {
    "leaf": true
  },
  "168769": {
    "leaf": true
  },
  "498397": {
    "leaf": true
  },
  "618589": {
    "leaf": true
  },
  "5218529": {
    "fac": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "7",
      "23297"
    ],
    "w": {
      "2": "3",
      "7": "2",
      "23297": "2"
    }
  },
  "5218531": {
    "fac": [
      "2",
      "3",
      "5",
      "197",
      "883"
    ],
    "w": {
      "2": "2",
      "3": "2",
      "5": "2",
      "197": "2",
      "883": "2"
    }
  },
  "7759009": {
    "fac": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "3",
      "3",
      "29",
      "929"
    ],
    "w": {
      "2": "7",
      "3": "5",
      "29": "2",
      "929": "2"
    }
  },
  "8971147": {
    "fac": [
      "2",
      "3",
      "3",
      "498397"
    ],
    "w": {
      "2": "2",
      "3": "5",
      "498397": "2"
    }
  },
  "169256771": {
    "fac": [
      "2",
      "5",
      "23",
      "677",
      "1087"
    ],
    "w": {
      "2": "2",
      "5": "3",
      "23": "2",
      "677": "2",
      "1087": "2"
    }
  },
  "1391634649": {
    "fac": [
      "2",
      "2",
      "2",
      "3",
      "3",
      "3",
      "71",
      "103",
      "881"
    ],
    "w": {
      "2": "7",
      "3": "3",
      "71": "2",
      "103": "2",
      "881": "2"
    }
  },
  "194358703793451137": {
    "fac": [
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "2",
      "8971147",
      "169256771"
    ],
    "w": {
      "2": "3",
      "8971147": "2",
      "169256771": "2"
    }
  },
  "194358703793451139": {
    "fac": [
      "2",
      "3",
      "3",
      "7759009",
      "1391634649"
    ],
    "w": {
      "2": "2",
      "3": "2",
      "7759009": "2",
      "1391634649": "2"
    }
  },
  "1495813252819241": {
    "fac": [
      "2",
      "2",
      "2",
      "5",
      "17",
      "139",
      "25583",
      "618589"
    ],
    "w": {
      "2": "3",
      "5": "3",
      "17": "2",
      "139": "2",
      "25583": "2",
      "618589": "2"
    }
  },
  "1495813252819243": {
    "fac": [
      "2",
      "3",
      "7",
      "41",
      "1019",
      "5051",
      "168769"
    ],
    "w": {
      "2": "2",
      "3": "3",
      "7": "2",
      "41": "2",
      "1019": "2",
      "5051": "2",
      "168769": "2"
    }
  }
}
```
