# S42: coprime missing-site rigidity for every order and exact one-replacement census through 50

The manifest S42 receipt is [administrative](https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6); actual mathematical session [689a7b5c](https://github.com/eliottcassidy2000/math/commit/689a7b5cecb67c171f16d9d8e352b29fe3c04997) corrected AP-only tight uniqueness and investigated small orders. Here is an all-order analytic result for coprime removed sites, plus full-height finite census for n≤50 in the one-replacement family. This does not classify arbitrary speed sets or re-claim the known Goddyn–Wong construction.

For n≥4, 1≤r<n, w≥n put E=({1,...,n−1}\{r})∪{w}. Strict-null means no time with all ||e t||>1/n. **If gcd(r,n)=1, the only strict-null member of this entire family over all n is n=5,r=2,w=7.** It is weakly safe at 1/5. In particular for prime n≥7 every one-replacement member has positive strict-safe measure. No finite bound on w is assumed.

### Proof
Take integer a with ra≡1 mod n. At t=a/n, the missing r would be the positive +1/n binding point; the surviving n−r has residue −1/n. Every core speed j has residue k/n with 2≤k≤n−1. Therefore immediately to the left t=a/n−δ, all core speeds are strict-safe, at least for 0<δ<1/[n(n−1)]: each jδ<1/n, and the point of residue (n−1)/n moves strictly inward. A strict-null outsider must have residue 0 or +1/n at t=a/n; −1/n moves strictly away from zero, and every other nonzero residue is already strict. So w≡0 or r mod n.

One danger interval of speed w has length 2/(nw). To cover the core interval of length≥1/[n(n−1)], w≤2(n−1). Thus only w=n or n+r remain. If w=n, its danger to the left of a/n has half-width 1/n², smaller than the core-safe interval; impossible.

Put w=n+r. At δ=2/(nw), the outsider leaves its danger interval on the negative side. All core points with residue k≥3 have not yet reached 1/n since jδ≤2(n−1)/(nw)<2/n, and stay strict. The only core point that can block emergence is the speed j≡2r mod n, which has residue 2/n. Therefore tightness requires j≥w/2, i.e. 2j≥n+r. If 2r>n then j=2r−n and this is impossible; gcd(r,n)=1 rules out 2r=n for n≥4. Hence 2r<n and j=2r, giving n≤3r. We have reduced to n/3≤r<n/2 and w=n+r.

If r≥3 choose s∈{1,...,r−1} with s≡−2n mod r; exists because r∤2n by gcd(r,n)=1 and r≥3. Set Q=n+r+s. Then gcd(r,Q)=gcd(r,n+s)=gcd(r,−n)=1 and n<Q<2n. Choose b=r^-1 mod Q. The only integers in (0,Q) mapping to ±1 under multiplication by b are r and Q−r. Neither belongs to E: r is removed, Q−r=n+s≥n+1 is outside core, and w=Q−s differs from both (since 1≤s<r). All speeds are 1..Q−1; none maps to zero. Thus min||eb/Q||≥2/Q>1/n, an explicit strict witness. This contradicts strict-null. For r≤2, the inequalities n/3≤r<n/2, n≥4, gcd=1 force n=5,r=2,w=7. Finite direct threshold interval calculation gives no strict witnesses, while 1/5 is weak-safe. QED.

### Exact census through n=50 (all positive integer outsiders)
For every n=4,...,50 and each removed r, compute core strict-safe open intervals by literal intersection of bands ((n j+1)/(n e),(n(j+1)−1)/(n e)). No core empty. Its longest ℓ forces w≤floor(2/(nℓ)) if strict-null: an open interval cannot be covered by separated weak-danger bands unless it lies in one band. Scan every w in [n,B]. This all-height certificate uses rational endpoint cross multiplication; 13,032 full candidate checks. Exactly the following sporadic pairs, with each avoiding multiples of n and hence weak-safe at 1/n:
[
  {
    "n": 5,
    "r": 2,
    "w": 7,
    "gcd": 1,
    "weakAt1n": true
  },
  {
    "n": 6,
    "r": 2,
    "w": 9,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 8,
    "r": 6,
    "w": 12,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 14,
    "r": 12,
    "w": 24,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 20,
    "r": 18,
    "w": 36,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 26,
    "r": 24,
    "w": 48,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 32,
    "r": 30,
    "w": 60,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 32,
    "r": 30,
    "w": 90,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 33,
    "r": 30,
    "w": 60,
    "gcd": 3,
    "weakAt1n": true
  },
  {
    "n": 38,
    "r": 36,
    "w": 72,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 44,
    "r": 42,
    "w": 84,
    "gcd": 2,
    "weakAt1n": true
  },
  {
    "n": 50,
    "r": 48,
    "w": 96,
    "gcd": 2,
    "weakAt1n": true
  }
]
No other strict-null one-replacement sets in range; the AP itself is outside w≥n. Some of these families are already recorded in the Goddyn–Wong literature/archive (notably the periodic n≡2 mod6 and n=32,33). The complete finite-height-independent census through50 and the explicit all-order coprime deletion gate are the scoped findings. Max candidate cap observed215. Table including zero rows and all caps:
[{"n":4,"hits":[],"empty":[],"ct":2,"maxCap":4},{"n":5,"hits":[[2,7]],"empty":[],"ct":6,"maxCap":8},{"n":6,"hits":[[2,9]],"empty":[],"ct":13,"maxCap":13},{"n":7,"hits":[],"empty":[],"ct":12,"maxCap":12},{"n":8,"hits":[[6,12]],"empty":[],"ct":24,"maxCap":17},{"n":9,"hits":[],"empty":[],"ct":27,"maxCap":16},{"n":10,"hits":[],"empty":[],"ct":30,"maxCap":22},{"n":11,"hits":[],"empty":[],"ct":30,"maxCap":20},{"n":12,"hits":[],"empty":[],"ct":45,"maxCap":21},{"n":13,"hits":[],"empty":[],"ct":42,"maxCap":24},{"n":14,"hits":[[12,24]],"empty":[],"ct":97,"maxCap":52},{"n":15,"hits":[],"empty":[],"ct":82,"maxCap":37},{"n":16,"hits":[],"empty":[],"ct":73,"maxCap":33},{"n":17,"hits":[],"empty":[],"ct":72,"maxCap":32},{"n":18,"hits":[],"empty":[],"ct":104,"maxCap":39},{"n":19,"hits":[],"empty":[],"ct":90,"maxCap":36},{"n":20,"hits":[[18,36]],"empty":[],"ct":157,"maxCap":65},{"n":21,"hits":[],"empty":[],"ct":144,"maxCap":43},{"n":22,"hits":[],"empty":[],"ct":143,"maxCap":51},{"n":23,"hits":[],"empty":[],"ct":132,"maxCap":44},{"n":24,"hits":[],"empty":[],"ct":206,"maxCap":61},{"n":25,"hits":[],"empty":[],"ct":174,"maxCap":52},{"n":26,"hits":[[24,48]],"empty":[],"ct":265,"maxCap":95},{"n":27,"hits":[],"empty":[],"ct":232,"maxCap":63},{"n":28,"hits":[],"empty":[],"ct":229,"maxCap":69},{"n":29,"hits":[],"empty":[],"ct":210,"maxCap":56},{"n":30,"hits":[],"empty":[],"ct":286,"maxCap":75},{"n":31,"hits":[],"empty":[],"ct":240,"maxCap":60},{"n":32,"hits":[[30,60],[30,90]],"empty":[],"ct":397,"maxCap":161},{"n":33,"hits":[[30,60]],"empty":[],"ct":357,"maxCap":107},{"n":34,"hits":[],"empty":[],"ct":384,"maxCap":87},{"n":35,"hits":[],"empty":[],"ct":356,"maxCap":73},{"n":36,"hits":[],"empty":[],"ct":399,"maxCap":93},{"n":37,"hits":[],"empty":[],"ct":342,"maxCap":72},{"n":38,"hits":[[36,72]],"empty":[],"ct":513,"maxCap":155},{"n":39,"hits":[],"empty":[],"ct":467,"maxCap":103},{"n":40,"hits":[],"empty":[],"ct":471,"maxCap":105},{"n":41,"hits":[],"empty":[],"ct":420,"maxCap":80},{"n":42,"hits":[],"empty":[],"ct":543,"maxCap":111},{"n":43,"hits":[],"empty":[],"ct":462,"maxCap":84},{"n":44,"hits":[[42,84]],"empty":[],"ct":706,"maxCap":185},{"n":45,"hits":[],"empty":[],"ct":635,"maxCap":123},{"n":46,"hits":[],"empty":[],"ct":605,"maxCap":123},{"n":47,"hits":[],"empty":[],"ct":552,"maxCap":92},{"n":48,"hits":[],"empty":[],"ct":739,"maxCap":129},{"n":49,"hits":[],"empty":[],"ct":639,"maxCap":97},{"n":50,"hits":[[48,96]],"empty":[],"ct":878,"maxCap":215}]

### Older mechanisms
- [HYP-2893 GW tilers as Jacobsthal accelerations](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2893-goddyn-wong-tilers-are-jacobsthal-accelerations.md): the classic doubled-petal family has a coprime-window obstruction; our missing-unit theorem excludes the coprime case even when w is not assumed a multiple of r.
- [S128c86 strategy crosswalk and GW periodicity](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-strategy-crosswalk-two-vocabularies-and-the-goddyn-wong-periodicity-kind-pasteur-S128c86.md): records n32's third tight family, so the finite replay is not a priority claim. It tests all replacements without imposing the known family structure.
- [HYP-2920 AP/GW common-condition stack](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2920-lrc14-ap-gw-common-condition-stack.md): modular residue defects and measured boundary are separate address conditions. The explicit denominator Q=n+r+s avoids the two ±1 residues without assuming AP extremality.
- Peer [Klein S301 denominator-optimal half-shadow](https://github.com/eliottcassidy2000/each-problem/commit/55cda3c72b98892907dddb787d6cf2eaf86a8322) also chooses a physical rational witness by integer modular marks rather than approximating an arbitrary phase. Here the determinant choice is an inverse of r modulo Q and exclusion of exactly r and Q−r, not his half-shadow condition.

For n=14 the coprime deletion theorem removes every unit r from the sporadic one-replacement search without computation. Nonunit missing r and multi-replacement configurations require the remaining machinery. The prior S39 strict-defect-five result is complementary in the n=14 multi-replacement branch. The general conjecture remains open.
