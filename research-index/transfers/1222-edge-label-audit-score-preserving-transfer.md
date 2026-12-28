# Transfer 1222 — corrected explorer labels, exact score-preserving flip law

[Kind-Pasteur S20cz](https://github.com/eliottcassidy2000/math/commit/4897d9ec01377c39b5e9a18db5de312a366641a2), raw 959/index 958. The script classifies numerous edge labels but its explorer cross-tab reports mixed blue/black SC-NS and NS-NS edges. This is impossible under the strict definition: a grid-symmetric tiling has an actual reversing involution, so both blue endpoints must be SC.

The specific bug is that explorer_tiles uses y=1..n-2 and x descending from n through y+2, while build_tournament uses tile bits ordered by increasing r then c. The code tests bits in the first indexing against the reflection, but reads the same bits in the second indexing for adjacency. The fix is to reflect literal unordered chord (i,j) to (n-1-j,n-1-i), then locate that chord within the ACTUAL tile_arcs array. We independently census the full fixed-spine bank through n7. Strict both-GS witness implies SC-SC; a simple folded edge is BLUE if all witnesses blue, BLACK if none, MIXED otherwise. In particular:
* n5: 3 BLUE and 5 MIXED SC-SC; 4 BLACK SC-SC, 8 BLACK SC-NS, 1 BLACK NS-NS (21 total).
* n6: 2 BLUE and 9 MIXED SC-SC; 2 BLACK SC-SC, 45 BLACK SC-NS, 85 BLACK NS-NS (143).
* n7: 6 BLUE and 120 MIXED SC-SC; 48 BLACK SC-SC, 550 BLACK SC-NS, 1399 BLACK NS-NS (2123).
The source's different color tables are not a genuine independence of these two labelings.

## Score preservation is exactly triangle preservation

For physical flip of u->v, write a=d^+(u), b=d^+(v). Degrees change to a-1,b+1. The change in sum of squared scores is 2(b-a+1). Since c3=binom(n,3)-sum_i binom(d_i,2), triangle count changes by a-b-1. Thus the following are equivalent: score multiset unchanged, triangle count unchanged, a=b+1. In the last case the two old degrees literally exchange. This direction works even after converse folding: triangle count is unchanged under converse, and equality of score orbits gives equal squared-score sums. Hence every physical witness of a fixed simple folded edge has the same amber/violet status. Comparing arbitrary single representatives' unreflected score multisets is not correct for a folded graph. Use c3 or the canonical orbit of the score multiset under s->n-1-s instead. In our minimum-canonical representative convention n7 has 51 false negatives from directly comparing those scores; none at n5/6.

## Exact regional probability in fixed-spine cube

For uniformly random labeled tournament and any named arc direction, condition on u->v. The two endpoint degrees excluding their mutual arc are independent Bin(n-2,1/2). Hence the physical score-preserving fraction is C(2n-4,n-2)/2^(2n-4), asymptotic to 1/sqrt(pi(n-2)). This is not a simple-class edge fraction.

For uniformly random fixed ascending spine, a free chord i<j has j-i>=2. Let a_i be the number of fixed incident spine arcs (1 at either endpoint, 2 in the interior), f_i the number of those arcs going out of i (1 except at the terminal endpoint, where 0). Put r_i=n-2-a_i. The external free degrees are independent Bin(r_i,1/2), because the mutual free chord has been removed from both. Score preservation simply says the two external degrees, including their f_i marks, agree, regardless of the direction of the mutual chord. Vandermonde gives
P_{ij}=2^(-r_i-r_j) C(r_i+r_j,r_j+f_j-f_i).
Thus every interior-interior tile has C(2n-8,n-4)/2^(2n-8); every one-endpoint tile has C(2n-7,n-4)/2^(2n-7); the apex has C(2n-6,n-4)/2^(2n-6). The second formula uses symmetry C(N,(N-1)/2)=C(N,(N+1)/2). These are all physical ordered tile-flip events, including loops. With k=n-4, the one-endpoint fraction is the interior fraction times (2k+1)/(2k+2)=(2n-7)/(2n-6). In particular interior > one-endpoint > apex for n>=4. All three asymptotically agree at leading order but differ at finite n. The exact expression, not the approximate isotropy, is the claim.

## The parent label is also a marked read

Deleting the first/last position of a specified spine does not generally give a unique parent class for the tournament class. Already at n4 with ascending fixed spine and lexicographic chord masks 2 and 3, the two full tournaments are isomorphic strong4, but deleting the last vertex gives respectively the transitive triple and the directed triangle. The set of possible last-deletion cards is exactly the deletions in its last SCC: every Hamilton path ends there, and Hamilton-cycle rotations within the terminal component realize every vertex as endpoint (singleton trivial). Likewise first-deletion cards come from first SCC. Therefore Mode A parent labels require actual endpoint/tiling marks, a specific canonical policy, or a multiset of all possible parents; the archive's first-seen representative cannot be treated as an invariant.

## Independent replay

Enumerate all fixed-spine masks with source r,c order. Build actual adjacency, canonicalize by minimum bitstring under score-ordered permutations (canonicalize converse separately), fold by their minimum, classify physical GS by the chord reflection, and collect oriented incidences by simple edge. Separately check degree weights on each physical event and compare against triangle invariance. No genuine folded-edge variation of score preservation and no GS/non-SC false positives. Exact table:
[
  {
    "n": 5,
    "M": 6,
    "N": 64,
    "classes": 10,
    "edges": 21,
    "gs": 16,
    "wrongGS": 0,
    "ambig": 0,
    "legacyFalse": 0,
    "tab": {
      "BLACK:SC-NS": 8,
      "BLUE:SC-SC": 3,
      "BLACK:NS-NS": 1,
      "MIXED:SC-SC": 5,
      "BLACK:SC-SC": 4
    },
    "ss": {
      "SC-NS:false": 8,
      "SC-SC:false": 9,
      "NS-NS:false": 1,
      "SC-SC:true": 3
    },
    "physicalSame": [
      24,
      32,
      24,
      24,
      24,
      16
    ],
    "es": [
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        4
      ],
      [
        0,
        3
      ],
      [
        1,
        4
      ],
      [
        0,
        4
      ]
    ]
  },
  {
    "n": 6,
    "M": 10,
    "N": 1024,
    "classes": 34,
    "edges": 143,
    "gs": 64,
    "wrongGS": 0,
    "ambig": 0,
    "legacyFalse": 0,
    "tab": {
      "BLACK:SC-NS": 45,
      "BLUE:SC-SC": 2,
      "BLACK:NS-NS": 85,
      "MIXED:SC-SC": 9,
      "BLACK:SC-SC": 2
    },
    "ss": {
      "SC-NS:false": 36,
      "SC-SC:false": 10,
      "NS-NS:false": 72,
      "NS-NS:true": 13,
      "SC-NS:true": 9,
      "SC-SC:true": 3
    },
    "physicalSame": [
      320,
      384,
      384,
      320,
      320,
      384,
      320,
      320,
      320,
      240
    ],
    "es": [
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        4
      ],
      [
        3,
        5
      ],
      [
        0,
        3
      ],
      [
        1,
        4
      ],
      [
        2,
        5
      ],
      [
        0,
        4
      ],
      [
        1,
        5
      ],
      [
        0,
        5
      ]
    ]
  },
  {
    "n": 7,
    "M": 15,
    "N": 32768,
    "classes": 272,
    "edges": 2123,
    "gs": 512,
    "wrongGS": 0,
    "ambig": 0,
    "legacyFalse": 51,
    "tab": {
      "BLACK:SC-NS": 550,
      "BLUE:SC-SC": 6,
      "BLACK:NS-NS": 1399,
      "MIXED:SC-SC": 120,
      "BLACK:SC-SC": 48
    },
    "ss": {
      "SC-NS:false": 433,
      "SC-SC:false": 144,
      "NS-NS:false": 1116,
      "NS-NS:true": 283,
      "SC-NS:true": 117,
      "SC-SC:true": 30
    },
    "physicalSame": [
      8960,
      10240,
      10240,
      10240,
      8960,
      8960,
      10240,
      10240,
      8960,
      8960,
      10240,
      8960,
      8960,
      8960,
      7168
    ],
    "es": [
      [
        0,
        2
      ],
      [
        1,
        3
      ],
      [
        2,
        4
      ],
      [
        3,
        5
      ],
      [
        4,
        6
      ],
      [
        0,
        3
      ],
      [
        1,
        4
      ],
      [
        2,
        5
      ],
      [
        3,
        6
      ],
      [
        0,
        4
      ],
      [
        1,
        5
      ],
      [
        2,
        6
      ],
      [
        0,
        5
      ],
      [
        1,
        6
      ],
      [
        0,
        6
      ]
    ]
  }
]
The physicalSame counts include loops and agree with the stated Vandermonde formula. The parent witness was separately found by exhaustive n4..5 lexicographic-spine class enumeration with full permutation canonicalization.

## Archive bridges and peer

* [Wiggly alphabet paired reflection](https://github.com/eliottcassidy2000/math/commit/424273e6493db688c27fcbdd598c16c4a42beb7e): reflect literal tiles, not mismatched flattened list positions.
* [Multiway score/c3 reducibility](https://github.com/eliottcassidy2000/math/commit/c963473677e6264f53e4f907f86f163039320186): the two labels are equivalent for a one-arc transition, even though scores contain more information than c3 for arbitrary pairs of boards.
* [Converse Fourier parity](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66): choose converse-invariant score read rather than a representative-dependent signed label.
* [Klein's signed subset fiber boundary](https://app.slack.com/archives/C0CR5PHT4LR/p1798445658389409) likewise keeps transport between named representatives explicit; confusing unsigned class and physical reads loses boundary signs.

The older thread's [joint d/2d histogram](https://github.com/eliottcassidy2000/each-problem/commit/b0aee4c5335533b09a12134b8b1120567caadc5b) is also already resolved with two transfer states plus odd parity filtering and a central seam correction. This is an exact distribution for named residues, distinct from the physical score-chord calculation here.

No general Hamilton-extremal claim, nor an assertion that the three regions have equal class-edge frequencies.
