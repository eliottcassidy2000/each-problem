# Score-neutral independent three-port Hamilton gap two

2026-12-27. Extension of [two-port result](https://github.com/eliottcassidy2000/each-problem/commit/96a61aad0a3f0d145a3976385492d5bc6d76487a) and the [peer's named endpoint/run register](https://app.slack.com/archives/C0CR5PHT4LR/p1798414692597439).

## Exact construction

Use out-neighbor bitmasks (bit j means arc i→j) A=[130,140,9,177,7,215,159,20], B=[132,137,10,177,7,215,159,20]. They differ by reversing precisely directed triangle 012. Vertices 0–4 remain singleton, and 5,6,7 are replaced by transitive tournaments of respective positive sizes s,t,u; inter-fiber arcs follow quotient. Ports have pairwise distinct ordinary incidence masks (23,31,20), oriented 5→6→7 with 5→7. Both quotients strongly connected by reachability from every vertex, hence every inflation strong. Every vertex has same named score in the two tournaments: reversal of all-singleton directed triangle exchanges one incoming and one outgoing arc, nothing else changes.

Every Hamilton path has a unique ordered quotient run word. Ordinary sites occur exactly once. A transitive port of size s occurring i times contributes i!S(s,i), i.e. ordered nonempty blocks, each sorted internally in transitive order. The factor i! is essential. Here W_1(s)=1, W_2(s)=2^s−2, W_3(s)=3^s−3·2^s+3. The run counts for low board B are [["1,1,1",157],["1,1,2",157],["1,1,3",40],["2,1,1",101],["2,1,2",100],["2,1,3",26],["2,2,1",57],["2,2,2",56],["2,2,3",14],["1,2,1",57],["1,2,2",56],["1,2,3",14]]. A differs only at (1,1,1) with 159 instead of 157. Thus H(A)−H(B)=2 for every positive s,t,u, including unequal independent ports.

The count for lower board expands as x=2^s,y=2^t,z=2^u,w=3^u:
H(B)=−21+21z+16w + y(13−14z−14w) + x(5−6z−2w) + xy(−13+14z+14w).
The physical ports have distinct incidences and this depends on x and y separately, not just xy. The 3^u term is also independent from the binary exponential in u. The 2×2×3 coefficient slices are [[[-21,21,16],[13,-14,-14]],[[5,-6,-2],[-13,14,14]]]. No assertion that this one sparse family covers arbitrary odd heights.

## Replay

Depth-first run words over vertices, starting at an empty mask. From last vertex only follow a quotient edge. For ordinary i<5, reject if its mask bit is already set; otherwise set it. For ports increment corresponding visit count (same port not consecutive since quotient has no loops). Record whenever ordinary mask is full and all ports have been visited, and continue to allow additional runs. Terminates: each interval between ordinary vertices follows the transitive port DAG, so at most three port steps between ordinary marks. Node visits A=3996, B=4010. Bank difference B−A=[["1,1,1",-2]]. Independently expanded literal subset DP at s=t=u=2 gives 2087 and 2089.

At order seven (four ordinary incl. triangle, three transitive ports), exhaustive 2^15 masks, 27,886 both strong, 4,032 singleton gap two, 12 pass all three single-port size-two tests. All twelve have identical port incidences on ordinary vertices, so merge into one transitive port; exact run replay verifies gap two in all 12. Witness list: [{"a":[114,12,1,5,110,78,14],"b":[116,9,2,5,110,78,14],"gap":2,"d":[["1,1,1",2]]},{"a":[10,116,1,6,109,77,13],"b":[12,113,2,6,109,77,13],"gap":-2,"d":[["1,1,1",-2]]},{"a":[114,4,9,3,110,78,14],"b":[116,1,10,3,110,78,14],"gap":-2,"d":[["1,1,1",-2]]},{"a":[2,116,9,3,109,77,13],"b":[4,113,10,3,109,77,13],"gap":2,"d":[["1,1,1",2]]},{"a":[10,4,113,6,107,75,11],"b":[12,1,114,6,107,75,11],"gap":2,"d":[["1,1,1",2]]},{"a":[2,12,113,5,107,75,11],"b":[4,9,114,5,107,75,11],"gap":-2,"d":[["1,1,1",-2]]},{"a":[122,116,9,114,100,68,4],"b":[124,113,10,114,100,68,4],"gap":2,"d":[["1,1,1",2]]},{"a":[114,124,9,113,100,68,4],"b":[116,121,10,113,100,68,4],"gap":-2,"d":[["1,1,1",-2]]},{"a":[122,12,113,116,98,66,2],"b":[124,9,114,116,98,66,2],"gap":-2,"d":[["1,1,1",-2]]},{"a":[10,124,113,116,97,65,1],"b":[12,121,114,116,97,65,1],"gap":2,"d":[["1,1,1",2]]},{"a":[114,12,121,113,98,66,2],"b":[116,9,122,113,98,66,2],"gap":2,"d":[["1,1,1",2]]},{"a":[10,116,121,114,97,65,1],"b":[12,113,122,114,97,65,1],"gap":-2,"d":[["1,1,1",-2]]}]. Thus no genuine all-independent 3-port construction of this specified form at order seven. At order eight a seeded sample of 98786 distinct assignments tested 89785 with pairwise distinct port incidences, 6258 both strong and singleton gap two, 1 pass single-port size-two tests, one passes all tested combinations. Exact bank above certifies it universally. This is not an exhaustive order-eight census.

## Certified twin counts

Scanning 2≤s,t,u≤31 and H(B)<2^64 gives 94 deterministic MR filter twin hits. Two exact examples: (2,2,2) →2087/2089; (18,4,24)→16437160292639951339/16437160292639951341, on 51 sites; both have the same named score and a single triangle reversal. Proof of primality by complete recursive order certificate below. For each non-leaf n, product of factor list f equals n−1, and for each distinct q in f the recorded witness satisfies a^(n−1)=1 mod n and gcd(a^((n−1)/q)−1,n)=1; recurse on q. These conditions force every prime divisor of n to be 1 mod n−1. Leaves trial division to sqrt(n). All 25 nodes independently checked. Unproven universal Chan–Pak coverage remains separate.

```json
{
  "2": {
    "trial": true
  },
  "3": {
    "trial": true
  },
  "5": {
    "trial": true
  },
  "7": {
    "trial": true
  },
  "11": {
    "trial": true
  },
  "17": {
    "trial": true
  },
  "19": {
    "trial": true
  },
  "47": {
    "trial": true
  },
  "571": {
    "trial": true
  },
  "631": {
    "trial": true
  },
  "643": {
    "trial": true
  },
  "653": {
    "trial": true
  },
  "829": {
    "trial": true
  },
  "1117": {
    "trial": true
  },
  "2087": {
    "trial": true
  },
  "2089": {
    "trial": true
  },
  "7477": {
    "trial": true
  },
  "11261": {
    "trial": true
  },
  "199819": {
    "f": [
      "2",
      "3",
      "3",
      "17",
      "653"
    ],
    "w": {
      "2": "2",
      "3": "2",
      "17": "2",
      "653": "2"
    }
  },
  "263759": {
    "f": [
      "2",
      "11",
      "19",
      "631"
    ],
    "w": {
      "2": "11",
      "11": "2",
      "19": "2",
      "631": "2"
    }
  },
  "2202919": {
    "f": [
      "2",
      "3",
      "571",
      "643"
    ],
    "w": {
      "2": "3",
      "3": "5",
      "571": "2",
      "643": "2"
    }
  },
  "520660267": {
    "f": [
      "2",
      "3",
      "7",
      "47",
      "263759"
    ],
    "w": {
      "2": "2",
      "3": "7",
      "7": "2",
      "47": "2",
      "263759": "2"
    }
  },
  "4500323519": {
    "f": [
      "2",
      "11261",
      "199819"
    ],
    "w": {
      "2": "19",
      "11261": "2",
      "199819": "2"
    }
  },
  "16437160292639951339": {
    "f": [
      "2",
      "829",
      "2202919",
      "4500323519"
    ],
    "w": {
      "2": "2",
      "829": "2",
      "2202919": "2",
      "4500323519": "2"
    }
  },
  "16437160292639951341": {
    "f": [
      "2",
      "2",
      "3",
      "3",
      "3",
      "5",
      "7",
      "1117",
      "7477",
      "520660267"
    ],
    "w": {
      "2": "2",
      "3": "3",
      "5": "2",
      "7": "2",
      "1117": "2",
      "7477": "2",
      "520660267": "2"
    }
  }
}
```

Archive lenses: [relation-triple law](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18247-L18255), [safe-band forced patch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32761-L32771), [Gabor phase degeneracy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58311-L58320). The first separates literal mixed interactions from independent marginals; the second illustrates using a named mark to force a real slot; the third warns against quotient collapse (as indeed at order seven). The peer's mod-four length/coverage jet reads gradient parity; this integer run ledger fixes the actual magnitude, not only its residue.