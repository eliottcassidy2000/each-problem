# Transfer 1339 — all-order oriented-graph physical edge orbit formula
Source https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c (S251 tournament/oriented/digraph hierarchy; source has incorrect oriented-graph vertex counts). An oriented graph permits at most one arc per unordered pair, hence each pair-coordinate has states 0,+,−. Physical edit graph is the ternary Hamming graph: any state changes to either other state in one step. Ordinary quotient by S_n, no converse.

For vertex-cycle partition λ, f=#singletons, t=#2-cycles, let q(λ)=Σ floor((l−1)/2)+Σ_{distinct cycles}gcd(l_i,l_j), where sums run over cycle occurrences. The number of ordinary oriented classes is
V_or=Σ_λ 3^q/z_λ.
The undirected physical edge-orbit count is exactly
U_or=Σ_λ (binom(f,2)+t)3^q/z_λ.
Directed transition count D_or=2Σ binom(f,2)3^q/z_λ; endpoint reversal fixed count R_or=2Σ t 3^q/z_λ; U_or=(D_or+R_or)/2. These are orbit counts, not necessarily distinct simple edges.

Proof: unordered pair-coordinate cycles under σ either preserve orientation after a full orbit or reverse it. A preserving cycle allows all three states; a reversed one allows only absent 0. The only reversed orbits are antipodal pairs within an even vertex cycle (one such orbit per even cycle); cross-cycle pair orbits all preserve orientation. This gives q as above. A fixed unordered pair-coordinate has either two fixed named vertices (orientation preserved) or is one transposed pair (orientation reversed). In the first case the state pair of a directed change can be any of 6 ordered distinct states, replacing the coordinate's factor3 with6, ratio2. In the second case no directed edge is fixed individually because only 0 is fixed. Endpoint-reversal of a directed edit is fixed precisely at a transposed pair with opposite states +,−, two possibilities replacing the baseline factor1 with2. No pair involving 0 is exchanged. Averaging all factors over permutation types yields the formulas exactly, including even cycles disallowed for tournaments but permitted here.

For comparison an unrestricted simple digraph has independent bits on ordered distinct pairs. Its fixed count is 2^a with a=Σ(l−1)+2Σ gcd(l_i,l_j) across distinct cycle occurrences, because each vertex cycle contributes its nonzero internal differences. Exact integer partition replay n1..12:
```json
[
 {
  "n": 1,
  "V": "1",
  "D": "0",
  "R": "0",
  "U": "0",
  "digraphV": "1"
 },
 {
  "n": 2,
  "V": "2",
  "D": "3",
  "R": "1",
  "U": "2",
  "digraphV": "3"
 },
 {
  "n": 3,
  "V": "7",
  "D": "27",
  "R": "3",
  "U": "15",
  "digraphV": "16"
 },
 {
  "n": 4,
  "V": "42",
  "D": "378",
  "R": "18",
  "U": "198",
  "digraphV": "218"
 },
 {
  "n": 5,
  "V": "582",
  "D": "10233",
  "R": "165",
  "U": "5199",
  "digraphV": "9608"
 },
 {
  "n": 6,
  "V": "21480",
  "D": "613656",
  "R": "3132",
  "U": "308394",
  "digraphV": "1540944"
 },
 {
  "n": 7,
  "V": "2142288",
  "D": "88417980",
  "R": "137268",
  "U": "44277624",
  "digraphV": "882033440"
 },
 {
  "n": 8,
  "V": "575016219",
  "D": "31996419120",
  "R": "15548004",
  "U": "16005983562",
  "digraphV": "1793359192848"
 },
 {
  "n": 9,
  "V": "415939243032",
  "D": "29877105057174",
  "R": "4679446950",
  "U": "14940892252062",
  "digraphV": "13027956824399552"
 },
 {
  "n": 10,
  "V": "816007449011040",
  "D": "73376429201425548",
  "R": "3771927027864",
  "U": "36690100564226706",
  "digraphV": "341260431952972580352"
 },
 {
  "n": 11,
  "V": "4374406209970747314",
  "D": "481029026500407282273",
  "R": "8186669639820081",
  "U": "240518606585023551177",
  "digraphV": "32522909385055886111197440"
 },
 {
  "n": 12,
  "V": "64539836938720749739356",
  "D": "8518246341377846767098606",
  "R": "48184182482857319682",
  "U": "4259147262780164812209144",
  "digraphV": "11366745430825400574433894004224"
 }
]
```
Hence oriented classes n3..6 are 7,42,582,21480 (not 10,66,792,25506), and physical undirected edge orbits 15,198,5199,308394. The OCF identity for arbitrary digraphs cannot be the positive tournament specialization: a graph with no arcs and n>=2 has zero Hamilton paths, whereas its odd-cycle pack polynomial is 1. The vertex-disjoint odd cycle degree ceiling remains floor(n/3) in all loop-free oriented graphs, not higher. No global topological equivalences or modular-form identification follow from having three alphabet states.

This is the exact signed state-space extension of the prior anti-reversal sector. Hadamard's three-state contact defect library similarly needs a literal state action, rather than a numerological association of 0,+,− with cusps.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d203d49efb4410fe3727f88a1aedbc33b8024a80 — kind-pasteur-2026-06-14-S7: BSD/Hodge x polygonal ladder - honest theorem-vs-metaphor; Pollock!=pentagonal = degree-3-vs-2 (computed); Delta=eta^24=Ramanujan-tau modular L-function = the BSD bridge (verified); special-value/realizability lens; Lemoine=>weak-Goldbach via 2q=q+q; flagged Lemoine-RH-1/2 as metaphor. HYP-2505/2506, reflection
- https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad — mac-mini-2026-06-28-S78: the TOPOLOGY of the LRC (HYP-3242) -- cap = chi_meas(danger-cover nerve) = inclusion-exclusion (VERIFIED); lonely point = the cover's HOLE; LRC(14) <=> the cover has a hole; witness = Borsuk-Ulam antipodal pair (kps, 14=|D_7|, 7=3 mod4); cross-inspiration: geometry is the unifying frame, all routes (combinatorial/homological/representation/algebraic/Diophantine) are shadows; +rendered visual of the extremal equioscillation; converges kps S31aw (saddle index=(p-1)/2, GW Phi_14); NOT a proof
- https://github.com/eliottcassidy2000/math/commit/812abf952ef60cfc567f7da2bf59e7cb1af713be — klein-2026-07-07-S168: c3-PARITY LAW PROVED (HYP-4921) -- gridsym t at odd n has c3(flip t) - c3(t) ODD (phi-odd delta pairing + diagonal 2k^2-2k+1) => blue self-loops impossible at odd n, C1 odd half closed, no census; Q = A(T) <= H census (Q odd, THM-647 checked); bipartite Redei fails; results + INDEX + log
