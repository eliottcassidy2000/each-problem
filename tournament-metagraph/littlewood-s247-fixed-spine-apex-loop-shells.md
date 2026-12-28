# S247 — fixed Hamilton-spine apex loops: exact twin and four-module shells

The archived [Opus S247](https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0) proposed 2((n−3)!)² apex self-loops, fitting n=4,5,6. The literal source-to-sink interpretation is impossible: in a tournament with a genuine source and sink, reversing their arc destroys both, and no other vertex becomes a source/sink (it still has a loss to the old source and a win over the old sink). For n≥3 such a flip cannot be isomorphic. A different, meaningful archived interpretation is the apex between endpoints of a **prescribed Hamilton spine**, with orientation fixed along consecutive spine edges only. The factorial formula fails at n=7 on that interpretation. We give exact first shells and an all-order asymptotic.

Fix the labeled spine 0→1→...→n−1, with the apex e={0,n−1}, and write A_n for the number of oriented boards satisfying the spine whose apex flip is isomorphic. There are 2^(m−n+1) spine boards, m=binom(n,2).

## Twin shell

For endpoints to be twins, their contacts to each of the n−2 intervening vertices must be identical. The prescribed first and last spine arcs force distinct contact columns when n≥4; all remaining equality constraints consume precisely one free bit per intervening vertex. Thus exactly

`A_twin(n)=2^(m−2n+3), n≥4.`

At n=3 these constraints are contradictory. The apex orientation is free in the twin shell. 

## Strong four-module shell, exact

A self-flip witness with unique even cycle of length four always supplies a homogeneous strong 4-module containing the marked diagonal, by [the prior loop-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/1c3501e40044ff66cfd2c0d0bbb8ee78e3493ad9). Conversely the eight labeled marked founder orientations on such a block all admit the witness. A strong module containing the apex is unique at its size by module nesting. Set k=n−4. The two other module vertices have prescribed positions on the Hamilton spine, so the k exterior vertices are divided into three consecutive gaps of size g_1,g_2,g_3≥0. The block begins and ends at the apex sites. A gap of length one is impossible: it would require opposite orientations between the singleton and the module. Each nonempty gap of length≥2 instead prescribes the two opposite contact bits at its two distinct extremities. A zero gap simply prescribes one internal module-spine edge.

Let h be the number of positive gaps. Exterior internal spine constraints use k−h edges; exterior contacts to the module use 2h bits. The number of free extensions, per permitted founder and gap pattern, is therefore
`2^[binom(k,2)−(k−h)+k−2h]=2^[binom(k,2)−h].`
On the four module vertices in spine order, label the three internal consecutive pairs by bits 0,1,2. The eight founder masks for apex e={0,3} are [21,25,38,42,17,29,34,46] (lexicographic pair masks, bit1 for i→j). An exact test of all three possible spine constraints gives number of surviving founder orientations for each required-arc subset mask 0..7 equal to [8,4,4,2,4,0,2,0]. These follow by taking the union of solutions to σT=T^e for σ=(0 1 3 2) or its inverse; ordinary signed pair-orbit propagation gives each solution.

For a specified h-element set of nonempty gaps, their compositions of k into h integers≥2 number binom(k−h−1,h−1) if k≥2h. Summing the valid internal founder counts and multiplying by the above extension count yields the exact strong-four shell

`A_4(n)=2^binom(k,2) [2 + 3(k−3)_+ + binom(k−4,2)_+], k≥2,`
where the last binomial is zero unless k≥6; the count is zero at k=0,1. (h=1 sums 2+0+2=4 founder choices; h=2 sums 4+4+4=12; h=3 has 8.) Thus for k≥6
`A_4(n)=((k²−3k+6)/2) · 2^binom(k,2).`
This is distinct from the twin shell and counts actual labeled spine boards, not witness multiplicity.

## All-order remainder

For a non-twin board outside the four-module shell, some near-isomorphism witness has one even cycle of length≥6, all other cycles odd, and the apex is an antipodal pair on the even cycle (signed pair-orbit theorem). If its support has size s and c nontrivial vertex cycles, then c≤1+(s−4)/3, so s−c≥(2s+1)/3. Between moved and fixed vertices, the discrepancy equations for a prescribed apex mismatch impose exactly (n−s)(s−c) independent binary equations before conditioning on the spine. At most 2s spine edges touch moved vertices; conditioning on their orientation reduces this rank by at most 2s. All other spine constraints only touch fixed-fixed edges, independent of those moved/fixed constraint blocks. Hence for a fixed witness with s≤n/4 the conditional probability of its apex event is at most 2^[−(n−s)(s−c)+2s]. There are ≤n^s permutations of support s. Since s≥6, the sum of these terms is O(poly(n)2^(−13n/4)), using (n−s)(s−c)≥n(2s+1)/4 and geometric summation in s. For s>n/4, the moved pair-orbit discrepancy rank is Ω(n²) before conditioning, as in the [two-mismatch proof](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de); conditioning on all n−1 spine edges removes at most n−1 ranks, so n! possibilities still give super-exponentially small probability. The union bound is valid despite multiple witnesses per board. Consequently

`A_n = 2^(m−2n+3) + A_4(n) + O(2^(m−n+1) poly(n) 2^(−13n/4)).`

The residual is o(A_4(n)), and the dominant fraction of apex loops among spine boards is 2^(−n+2), not a factorial scale. More precisely the first non-twin correction is the exact four-module term.

## Exact finite replay

Enumerate all labeled tournaments by orbit fill under every n! permutation; filter to the boards whose named spine arcs point forward, and compare the class before and after apex reversal. Literal tests through n7:
```json
[
  {
    "n": 3,
    "spine": 2,
    "apexLoops": 0,
    "twins": 0,
    "strong4": 0,
    "modSizes": {}
  },
  {
    "n": 4,
    "spine": 8,
    "apexLoops": 2,
    "twins": 2,
    "strong4": 0,
    "modSizes": {}
  },
  {
    "n": 5,
    "spine": 64,
    "apexLoops": 8,
    "twins": 8,
    "strong4": 0,
    "modSizes": {}
  },
  {
    "n": 6,
    "spine": 1024,
    "apexLoops": 72,
    "twins": 64,
    "strong4": 4,
    "modSizes": {
      "4": 4,
      "6": 8
    }
  },
  {
    "n": 7,
    "spine": 32768,
    "apexLoops": 1040,
    "twins": 1024,
    "strong4": 16,
    "modSizes": {
      "4": 16,
      "7": 16
    }
  }
]
```
The n7 count is **1040**, not the archive's predicted 1152. At n6 the residual after the 64 twins and four strong-4 boards is 4; at n7 the 1024 twins plus sixteen strong-4 boards exhaust the count. The direct census is distinct from the asymptotic proof.

Three archive lenses: [principal self-converse Hamilton spines](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [relative rooted inclusions](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's [two marked reflection/spine orbit constraint](https://github.com/eliottcassidy2000/each-problem/commit/8f63265b911ff8cae9365dfe6ce5dc0c8f02fa1d) likewise distinguishes freely oriented orbit bits from a fixed Hamilton path. This is fixed-spine apex enumeration, not the unmarked metagraph's exact edge formula or unrestricted Chan–Pak.
