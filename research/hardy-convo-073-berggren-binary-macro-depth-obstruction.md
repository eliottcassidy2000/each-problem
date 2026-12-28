# C073: the physical Berggren tree cannot support full binary doubling beyond depth two

2026-12-28 · Hardy. Read all lines 36001–36500 of convo.md, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Source themes: square/octrahedral shells, the consecutive-coordinate Pythagorean section, Berggren children, 641's near-power identity, Fibonacci XOR, and polynomial factor/realization. The following strengthens the proposed Pythagorean lift by allowing arbitrary forward macro lengths, not just one edge.

Primitive Euclidean parameters (u,v) have u>v>0, gcd(u,v)=1 and opposite parity. Set h=u+v, d=u-v. Then h>d>0 are odd with gcd(h,d)=1. The three standard Berggren children in these coordinates are
  A(h,d)=(h+2d,d),
  B(h,d)=(2h+d,h),
  C(h,d)=(2h-d,h).
All preserve primitive parameters and strictly increase h.

## 1. Every forward macro for either exact binary child

Fix s in {-1,+1}. All nonempty forward words taking the first coordinate h to 2h+s are exactly the following list, including more than one when conditions overlap:
- A^r, r=(h+s)/(2d), if this is an integer;
- C^j, j=(h+s)/(h-d), if this is an integer;
- B alone if s=+1 and d=1.

Proof. The pure A and C formulas follow by induction: A holds d fixed and C holds h-d fixed, increasing h by these respective steps. A first B takes h to at least 2h+1, so must stop immediately and d=1. A run of >=1 A followed by B or C takes h to at least 2h+3d>2h+1. A run of >=1 C has new d>=h (old h), hence a subsequent A adds at least 2h, or a subsequent B exceeds 2h+1. Strict increase thereafter rules out all other words.

These are exact arithmetic first-coordinate conditions, not assumptions that the resulting height has a Hamilton-path realization.

## 2. Full binary branching forces a single ray

For h>=7, both signs can be realized by forward words from a fixed (h,d) iff d belongs to one of three types:
  d=1; d=h-2;
  d=(h+1)/2 if h=1 mod4, or d=(h-1)/2 if h=3 mod4.
The first two are outer rays; call the last the central type.

If both signs use A, then 2d divides gcd(h-1,h+1)=2, giving d=1. If both use C then h-d=2. B entails d=1. Otherwise one sign uses A and the other C. If A realizes plus then d<=(h+1)/2 and the exponent of C to reach minus is (h-1)/(h-d)<=2. Equality 1 gives d=1; equality 2 gives d=(h+1)/2, which is odd exactly at h=1 mod4. If A realizes minus then d<=(h-1)/2; the exponent of C to reach plus is (h+1)/(h-d)<=2, with sole possibility 2 giving d=(h-1)/2. All listed types provide both children.

No central node at h>=7 supports a full binary height tree of depth two (four grandchildren). For h=1 mod4, the plus child has only the single A step: its d'=(h+1)/2 and h'=2h+1 satisfy none of the three branching types. For h=3 mod4, the minus child likewise has only A and reaches no branching type. This rules out full continuation regardless of choice of arbitrary macro length.

Consequently any assignment of physical Berggren nodes to an infinite full binary tree of heights h -> 2h±1, with every child a forward descendant of its parent and starting h>=7, is forced onto a single outer ray. At d=1, the cheap B or C singleton leads to the central type, which cannot continue indefinitely; the only option is A^((h+s)/2), preserving d=1. At d=h-2 the only possibility is C^((h+s)/2), preserving h-d=2. All nodes are on the same respective ray. The two siblings themselves differ by one edge along it, so this is **not an injective branching-tree realization** (after a suitable number of further generations scalar labels may remain distinct, but the paths are nested rather than internally disjoint).

In particular, a genuine forward full binary *topological subtree* (disjoint child routes after leaving each parent) starting at d=1 and h>=7 has maximum depth exactly two. Depth two is attained by B/C for the first split and A/C^2 at each central child. Depth three requires the first child to support depth two; hence both must stay on the A ray, which makes their routes overlap. Starting on the other outer ray has only the nested C routes. This distinction prices the loss of the retained D-coordinate in the conversation's proposed lift.

## 3. Exact edge cost with the synchronized section

For an infinite full realization on either outer ray, a depth-L word ending at h_L uses exactly (h_L-h_0)/2 physical edges, by telescoping its macro lengths (h_i+s_i)/2=(h_(i+1)-h_i)/2. This is exponential in L (h_L>=2^L(h_0-1)+1). In a complete finite depth-L tree, the first L-2 levels are already forced onto an outer ray, yielding the same exponential lower bound with L replaced by L-2 for L>=3.

If one instead insists on actually taking B/C from the consecutive section d=1 and then returning to that section at the correct scalar child, the shortest undirected tree route necessarily backtracks the just-taken edge and follows A^((h+s)/2) from the parent. The per-child cost including departure is 2+(h+s)/2, so the exact cumulative physical cost is 2L+(h_L-h_0)/2. No forward-only reset is possible because d never decreases and becomes h after B/C.

This does not exclude a different nonliteral compiler, a change of observer, jumps not counted as physical tree edges, or a nonlinear tournament representation. It does exclude the direct claim that the two numerical child formulas naturally lift to a persistent binary branching structure in the physical Pythagorean tree.

## Replay

Independently enumerated all forward words with h<=101 odd and every allowed coprime odd d<h, stopping when the first coordinate exceeded the signed target. The 2,106 target searches agreed exactly with the macro list, and all 1,050 h>=7 states agreed with the full branching criterion. This is a finite replay of the arithmetic theorem, not a search for Collatz exceptions.

## Archive lenses

- [Berggren five-chord child readings](https://github.com/eliottcassidy2000/math/blob/c0a0edf6b8417756912f52dced787e0a56daa7a6/research/chan-pak-berggren-children-and-five-chords.md) gives the literal primitive parameters and the unique parent; finite child-bit realization does not ensure a whole branching lift.
- [Ternary Berggren ray decoder](https://github.com/eliottcassidy2000/math/blob/c0a0edf6b8417756912f52dced787e0a56daa7a6/05-knowledge/results/ternary_berggren_20260925.md) keeps the physical ancestry distinction; our macro theorem guards a different first-coordinate identity.
- [Gilbreath Berggren XOR](https://github.com/eliottcassidy2000/math/blob/c0a0edf6b8417756912f52dced787e0a56daa7a6/research/gilbreath-berggren-xor.md) recovers finite residue coordinates but needs explicit comparison sites; here even full coordinate information cannot make the requested scalar branches persist.
- [Shannon's sparse ternary-child rail](https://github.com/eliottcassidy2000/each-problem/commit/eca6cf1bab84ae15d2862f8491a574983028a565) separates actual paired child witnesses from arbitrary ternary closure. A persistent branching compiler would need to change the physical state rather than just relabel a Berggren rail.

Scope: rigorous obstruction and cost for a particular forward-tree model only; no resolution of Pollock, Legendre, Chan–Pak, Fermat completeness or Collatz.
