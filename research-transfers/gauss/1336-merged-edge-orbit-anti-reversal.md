# Transfer 1336 — merged undirected edge-orbit Burnside formula with anti-reversal
Source https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418 (S248 binary/ternary interpretation). Correct distinction: unordering a physical flip is a C2 action, distinct from global tournament converse. An ordinary endpoint swap carrying one outside triple cycle has order 6, not order3. The merged formula has a separate anti-reversal term, computable at every n.

Put k=n−2. For an exterior partition λ write c=#parts, a_1=#ones, o=Σ floor(l/2)+Σ_{pairs of cycles}gcd(l_i,l_j), z=prod l^a_l a_l!. Ordinary quantities D,R as in 1327 are sums over odd partitions of k of 2^(o+2c)/z, 2^(o+c)/z. Let D^- be the signed-complement Burnside term for directed transitions and R^- the signed-complement term for endpoint reversal. Then:
D^- = sum_{λ parts ≡2 mod4 or 1, a_1≤1} 2^(o+2c−a_1)/z;
R^- = sum_{λ parts ≡2 mod4} 2^(o+2c)/z.
Merged directed and endpoint-reversal fixed orbit counts are D'=(D+D^-)/2 and R'=(R+R^-)/2, giving merged undirected U'=(D+D^-+R+R^-)/4.

Proof. Directed transitions fixed by converse∘σ require anti-automorphism σ, fixing marked unordered pair by swapping its endpoints, because two fixed names would contradict their arc. On outside vertex cycles odd length>1 makes an odd orbit of pair coordinates with orientation sign + and hence inconsistent after complement. Even length 2l has an antipodal pair orbit of length l and orientation sign −; consistency requires l odd. At most one singleton allowed. Conversely these conditions suffice: every non-antipodal within-cycle pair orbit is even with orientation sign +; between different cycles the least common multiple is even unless both are singleton (excluded), and sign +. Thus all remaining unordered pair orbits have a free bit. For endpoints swap, between the two marked labels and an even outside cycle there are two pair orbits, while a singleton gives one; the marked pair itself gives one. After summing over choices of endpoints and dividing by n! the marked bit factor2 cancels the pair choice divisor2, leaving exponent o+2c−a_1. This proves D^-.

For reverse-directed-transition fixed by converse∘σ, we require converse∘σ T=T^e, σ fixes e as an unordered pair. On the marked pair the combined action must reverse its orientation, so σ fixes both endpoints individually. Every outside cycle must be even (its contacts to a fixed endpoint have sign + after one cycle, so an odd cycle violates the anti condition), with lengths ≡2 mod4 by the same antipodal condition. Every such outside cycle contributes one pair orbit per endpoint, two total. The marked pair again gives one free bit and no restriction, canceled by the endpoint choice factor2. This gives R^-. For odd n the sum R^- vanishes; at even n R^-=D^-. This is a literal distinct anti-reversal sector.

Finally complement and endpoint reversal commute on directed orbit classes. Projection onto complement invariants is (1+C)/2, so reversal trace there is (tr R+tr RC)/2, giving the formula for R'. This remains valid when some orbits are already converse fixed. Integer cycle-index replay n3..12, agrees with the independently enumerated n3..7 in transfer 1334:
```json
[
 {
  "n": 3,
  "D": "4",
  "R": "2",
  "Danti": "2",
  "Ranti": "0",
  "mergedD": "3",
  "mergedR": "1",
  "mergedU": "2"
 },
 {
  "n": 4,
  "D": "16",
  "R": "4",
  "Danti": "4",
  "Ranti": "4",
  "mergedD": "10",
  "mergedR": "4",
  "mergedU": "7"
 },
 {
  "n": 5,
  "D": "88",
  "R": "12",
  "Danti": "16",
  "Ranti": "0",
  "mergedD": "52",
  "mergedR": "6",
  "mergedU": "29"
 },
 {
  "n": 6,
  "D": "704",
  "R": "48",
  "Danti": "32",
  "Ranti": "32",
  "mergedD": "368",
  "mergedR": "40",
  "mergedU": "204"
 },
 {
  "n": 7,
  "D": "8912",
  "R": "296",
  "Danti": "256",
  "Ranti": "0",
  "mergedD": "4584",
  "mergedR": "148",
  "mergedU": "2366"
 },
 {
  "n": 8,
  "D": "188288",
  "R": "3040",
  "Danti": "688",
  "Ranti": "688",
  "mergedD": "94488",
  "mergedR": "1864",
  "mergedU": "48176"
 },
 {
  "n": 9,
  "D": "6847200",
  "R": "54256",
  "Danti": "10944",
  "Ranti": "0",
  "mergedD": "3429072",
  "mergedR": "27128",
  "mergedU": "1728100"
 },
 {
  "n": 10,
  "D": "437069312",
  "R": "1716608",
  "Danti": "43776",
  "Ranti": "43776",
  "mergedD": "218556544",
  "mergedR": "880192",
  "mergedU": "109718368"
 },
 {
  "n": 11,
  "D": "49674860096",
  "R": "97213472",
  "Danti": "1398784",
  "Ranti": "0",
  "mergedD": "24838129440",
  "mergedR": "48606736",
  "mergedU": "12443368088"
 },
 {
  "n": 12,
  "D": "10169189235712",
  "R": "9937755904",
  "Danti": "8950592",
  "Ranti": "8950592",
  "mergedD": "5084599093152",
  "mergedR": "4973353248",
  "mergedU": "2544786223200"
 }
]
```
The first large n8 merged count U'=48176 (physical undirected orbits not simple edges). No identification of these C2 operations with modular-group order-three generators is claimed. This is a concrete parity phase split, in the same sense as Heraclitus's ring anti-reflection counting and distinct from ordinary self-loop excess.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473 — opus-2026-03-22-S167: session close — G_n universal theorems, spectral gap = 2/n
- https://github.com/eliottcassidy2000/math/commit/f5df87454ac1aa2382d9c0bc7c45f3b3270b62f6 — kind-pasteur-2026-07-02-S24: consolidate - session log + HYP-3981 INDEX + memory + reflection the-c7-trichotomy.md + OPEN-Q-110 (the c=7 trichotomy: A clustered-huge CLOSED, B spread reduced to one floor, C near-equal-small OPEN)
- https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff — opus-2026-03-08-S45: β₂=0 proof strategy — DT coverage, arc-flip, LES reduction
