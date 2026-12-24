# S218 — The recurring 12 has an exact deletion matching, but no natural converse-equivariant bijection

[Source S218](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45767) distinguishes the first deficit 8 from the recurring 12: U(5)=SC(6)=12. We obtain an exact signed-half object for every self-converse class, prove equality U(2m−1)=SC(2m) holds only m=1,2,3, and at the 12-point coincidence compute the entire induced-deletion matching problem.

## Self-converse classes are literal signed tournaments on half as many vertices

By [S216](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad), every self-converse tournament admits an anti-involution J (paired vertices, possible single fixed point). The extended group of ordinary and converse automorphisms has order 2|Aut T|, with |Aut T| odd. All involutions are conjugate by Sylow's theorem; the conjugator can be chosen ordinary, because an anti conjugator composed with the source involution gives an ordinary one with the same effect. Therefore every self-converse isomorphism type has EXACTLY ONE ordinary conjugacy class of anti-involution.

Normalize each exchanged pair as (u_i,v_i) with u_i→v_i. In the ± pair coordinate basis of S216, the half matrix B has diagonal −1. Every off-diagonal pair has exactly one zero and one ±2. Interpret which position is nonzero as the ordinary orientation of an edge on the m pair names, and its sign as an independent binary decoration. If the order is odd, the singleton-to-pair contacts give an additional binary color at each pair name. Any isomorphism respecting J must permute pairs preserving the normalized u/v roles (otherwise reverse an actual internal arc), and every simultaneous relabeling of the half chart lifts to an isomorphism respecting J. Combined with unique conjugacy class of J, this proves **bijection**:
* ordinary self-converse tournament types on 2m ↔ binary EDGE-DECORATED tournament types on m;
* types on 2m+1 ↔ binary edge- AND vertex-decorated tournaments on m.
The weighted odd partition formula of S216 now has a direct object-level interpretation (4 choices per edge orbit,2 per vertex orbit). In particular m3: TT3 has trivial Aut so8 edge decorations; C3 has C3 rotations so four binary necklaces. Thus SC6=8+4=12. This is not an arbitrary square-matrix count and not a 1–1 identification with the user's independent size5 tilings.

## Equality of counts never recurs past 12

The normalized half chart gives upper bound SC(2m)≤2^[m(m−1)]. Ordinary U(2m−1)≥2^[(2m−1)(m−1)]/(2m−1)!, so strict U>SC whenever 2^[(m−1)²]>(2m−1)!. At m7 this is true (2^36>13!), and the ratio increases thereafter since factor 2^(2m−1)/[(2m)(2m+1)]>1 for m≥7. The m4,5,6 exact Burnside comparisons are 456>176,191536>8784,903753248>1492288. The m1,2,3 small equalities are 1=1,2=2,12=12. Thus even converse count and previous odd unrooted count coincide EXACTLY there. Asymptotically by S211/S216 their ratio shrinks with exponent roughly −m², not merely constant discrepancy.

## The actual 12×12 deletion graph

At m3 put the twelve ordinary size5 types on one shore and the twelve self-converse size6 types on the other. Join child C to parent P iff deleting some vertex of C yields P. Canonical type masks use lexicographic bit order on unordered pairs (forward arrow bit1). Weighted row gives number of actual deleted vertices producing that parent. Exact data:
```json
[
  {
    "m": 0,
    "type": "TT3",
    "decorated": 21,
    "counts": {
      "0": 6
    }
  },
  {
    "m": 9,
    "type": "TT3",
    "decorated": 15,
    "counts": {
      "0": 2,
      "4": 1,
      "5": 2,
      "9": 1
    }
  },
  {
    "m": 16,
    "type": "TT3",
    "decorated": 1,
    "counts": {
      "0": 2,
      "8": 4
    }
  },
  {
    "m": 83,
    "type": "C3",
    "decorated": 13,
    "counts": {
      "2": 1,
      "4": 1,
      "9": 1,
      "10": 2,
      "11": 1
    }
  },
  {
    "m": 87,
    "type": "C3",
    "decorated": 29,
    "counts": {
      "2": 3,
      "11": 3
    }
  },
  {
    "m": 144,
    "type": "TT3",
    "decorated": 0,
    "counts": {
      "4": 1,
      "8": 2,
      "9": 1,
      "40": 2
    }
  },
  {
    "m": 145,
    "type": "TT3",
    "decorated": 5,
    "counts": {
      "4": 1,
      "8": 2,
      "9": 1,
      "41": 2
    }
  },
  {
    "m": 153,
    "type": "TT3",
    "decorated": 7,
    "counts": {
      "4": 1,
      "9": 1,
      "10": 2,
      "12": 2
    }
  },
  {
    "m": 154,
    "type": "C3",
    "decorated": 9,
    "counts": {
      "4": 1,
      "9": 1,
      "10": 2,
      "41": 2
    }
  },
  {
    "m": 280,
    "type": "TT3",
    "decorated": 4,
    "counts": {
      "8": 2,
      "12": 2,
      "76": 2
    }
  },
  {
    "m": 408,
    "type": "TT3",
    "decorated": 6,
    "counts": {
      "12": 6
    }
  },
  {
    "m": 1332,
    "type": "C3",
    "decorated": 8,
    "counts": {
      "41": 6
    }
  }
]
```

The incidence matrix has **exactly EIGHT perfect matchings**, so there genuinely exist deletion-respecting bijections for this tiny coincidence. Seven assignments are forced:
0→0, 9→5, 16→8, 144→40, 280→76, 408→12, 1332→41.
Then children 83,87 can use parents2,11 in either order. The remaining children145,153,154 must use4,9,10 with child145 unable to use10: four assignments. This gives 2·4=8, and includes a Hall certificate (explicit matching). Structural reason for forcing: parent5 appears only in child9, parent40 only child144, parent76 only child280; initially child0,408,1332 have singleton neighborhoods. After these forced choices, child16 has only8. Residual two/three-cell splitting follows directly from rows. Every one of the eight matchings is noncanonical under converse: all six-children fixed as ordinary isomorphism types by converse, while among five-parents there are two genuinely non-self-converse pairs (2,11) and (4,9). A converse-equivariant bijection would have image consisting solely of self-converse parents, impossible.

The weighted permanent using actual deleted vertex multiplicity is331776; using marked deletion vertex ORBITS instead is12288. To see the ratio, only the nontrivial automorphisms in rows87 (order9) and408,1332 (order3) affect the chosen deletion orbit counts, each reducing corresponding weight by factor3. The factor27 between totals is not an automorphism order of one special type. Each bijection contributes actual vertex weight41472 or vertex-orbit weight1536, hence eight times those constants. The complete marked count table is:
```json
[
  {
    "m": 0,
    "aut": 1,
    "orbits": {
      "0": 6
    }
  },
  {
    "m": 9,
    "aut": 1,
    "orbits": {
      "0": 2,
      "4": 1,
      "5": 2,
      "9": 1
    }
  },
  {
    "m": 16,
    "aut": 1,
    "orbits": {
      "0": 2,
      "8": 4
    }
  },
  {
    "m": 83,
    "aut": 1,
    "orbits": {
      "2": 1,
      "4": 1,
      "9": 1,
      "10": 2,
      "11": 1
    }
  },
  {
    "m": 87,
    "aut": 9,
    "orbits": {
      "2": 1,
      "11": 1
    }
  },
  {
    "m": 144,
    "aut": 1,
    "orbits": {
      "4": 1,
      "8": 2,
      "9": 1,
      "40": 2
    }
  },
  {
    "m": 145,
    "aut": 1,
    "orbits": {
      "4": 1,
      "8": 2,
      "9": 1,
      "41": 2
    }
  },
  {
    "m": 153,
    "aut": 1,
    "orbits": {
      "4": 1,
      "9": 1,
      "10": 2,
      "12": 2
    }
  },
  {
    "m": 154,
    "aut": 1,
    "orbits": {
      "4": 1,
      "9": 1,
      "10": 2,
      "41": 2
    }
  },
  {
    "m": 280,
    "aut": 1,
    "orbits": {
      "8": 2,
      "12": 2,
      "76": 2
    }
  },
  {
    "m": 408,
    "aut": 3,
    "orbits": {
      "12": 2
    }
  },
  {
    "m": 1332,
    "aut": 3,
    "orbits": {
      "41": 2
    }
  }
]
```

Replay for matching/weighted permanent given rows above:
```js
let parents=[0,2,4,5,8,9,10,11,12,40,41,76];
function permWeight(rows,key){let dp=Array(1<<12).fill(0n);dp[0]=1n;
 for(let row of rows){let nd=Array(1<<12).fill(0n);for(let s=0;s<dp.length;s++)if(dp[s])for(let [p,v]of Object.entries(row[key])){let b=1<<parents.indexOf(+p);if(!(s&b))nd[s|b]+=dp[s]*BigInt(key==='incidence'?1:v)}dp=nd}
 return String(dp.at(-1));
}
// Use concatenated actual counts and orbit rows by child mask;
// for incidence, set row.incidence=row.counts.
```
The complete table was independently generated by canonicalizing all 2^10 five-vertex and 2^15 six-vertex masks via ordinary permutations representative-by-representative; for each self-converse six representative check every one of its six literal deletions and orbit collapse. All 72 deletion incidences accounted for. Signed half representatives give distinct 8 transitive and4 cyclic decorated types. Unlike a fitted number relation, exact child-parent adjacency is retained.

## Cross-carrier roots

[S211 first defect decomposed](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S213 64 chart/fivefold twins](https://github.com/eliottcassidy2000/each-problem/commit/31f228da962f8d218ea21eb2a7d150a9f02599ee), [S216 anti-Pfaffian matrix branch](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad), [S217 fixed path presentation](https://github.com/eliottcassidy2000/each-problem/commit/b70e974b46079291a0c3d658b2a015acb31005e7) identify the 8,12,16,64 mechanisms on their actual domains. Shannon S194 rooted block gluing supplies the named-deletion viewpoint; Abel's S217 second moment illustrates the difference between labeled fibers and uniform-class law. The correct interpretation of the old 12 echo is therefore richer than a numerological coincidence, yet not a successor recurrence. Next test if every smaller self-converse child has a distinct deletion parent at larger m (rectangular Hall matching), and characterize the signed half configurations whose deletions collide. No open Erdős conjecture is solved by this finite correspondence.
