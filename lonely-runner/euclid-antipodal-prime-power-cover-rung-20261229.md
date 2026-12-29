# Sharp antipodal phase-cover capacities, including nonunit speeds

Pass 598, frozen index4309, [boxeph S153](https://github.com/eliottcassidy2000/math/commit/b0969e673b0fd10aa7db5d752585798af01295fd). Source's mod-27 rung assumes all speeds coprime to 3 and calls a cardinality transition a discrete Borsuk–Ulam index. The actual finite unit-time obstruction can be quantified exactly when nonunits occur. The result is a finite arithmetic cover, not a topological index or an unrestricted runner proof.

For n positive integer speeds v_i let clearance at t be min_i ||v_i t|| and total maximum M. Fix odd q, a threshold 0<h≤1/2, and the unit test times t=a/q for a∈U(q), modulo antipodal sign. A phase is blocked by v when ||av/q||<h, strictly. If any speed is divisible by q it blocks all these phases, so throughout assume q divides no speed. To prove M≥h it suffices to find a phase unblocked by every speed.

## Exact divisor capacity

For v with d=gcd(v,q)<q, write v=d u and q'=q/d, with u∈U(q'). The set of unit antipodal phases blocked by v is the full preimage under U(q)/{±1}→U(q')/{±1} of a translate (multiplicatively by u^-1) of the small-residue set

    R(q',h)={ b : 1≤b<h q', gcd(b,q')=1 }.

Every fiber of the projection has size φ(q)/φ(q'); hence exact number blocked is

    (φ(q)/φ(q')) · #R(q',h).

Proof: ||av/q||=||a u/q'||, projection is surjective and signs pair without fixed points since q and q' are odd >1. This formula includes speeds of arbitrarily high magnitude, and retains the divisor role rather than replacing every speed by one unit row. In particular, if 1/q<h≤2/q, only unit speeds have any blocking effect, each blocks exactly one antipodal unit pair. If M<h, no q-multiple, then at least φ(q)/2 unit speeds are necessary and every unit pair must be covered. At q=27, h=1/14 is in this band, requiring nine distinct unit classes modulo sign even if some speeds are divisible by3 or9. No coprimality of the whole speed set is needed.

## Prime-power equality at new valuation tiers

Let q=p^e, p odd prime, 0≤j<e, with p^j/q<h≤(p^j+1)/q (and h≤1/2). Then the exact minimum size of a bank with no q-divisible speed blocking every unit phase is

    B(q,h)= φ(p^(e−j))/2.

Moreover **all minimum banks consist of speeds of valuation exactly j**, whose primitive quotients modulo p^(e−j) exhaust the antipodal unit pairs exactly once.

Proof: a speed with d=p^i, i>j blocks none. For i=j exactly one unit pair in the smaller modulus is blocked, with p^j preimages. For i<j the allowable absolute residue b is at most p^(j−i), but the multiples of p are not units, so the exact capacity is
p^i*(p^(j−i)−p^(j−i−1)) = p^j−p^(j−1) < p^j.
Thus counting the φ(p^e)/2 physical phases gives the lower bound and equality forces i=j. Choose one speed p^j u for every smaller antipodal unit pair u; these preimages partition the full phase carrier. This establishes equality and characterization. For j=0 the i<j case is empty and the same proof works.

Example q=27: at h just above 1/27 the exact bank is 9 unit classes; just above 3/27 it is 3 valuation-one classes lifting the three antipodal pairs at modulus9; just above 9/27 it is 1 valuation-two class (modulus3). For q=81 the corresponding ladder is 27→9→3→1. These are unit-test blockers only, not claims about the real maximum of those speed banks; the q-multiple exceptional case is excluded throughout.

## The adjoining two-residue band

For odd q≥7 and 2/q<h≤3/q, nonunit speeds block no phase (all nonzero distances at least3/q if their gcd>1). Unit speeds block exactly two pairs, equivalent to an edge {a,2a} on G=U(q)/{±}. It follows that the precise minimum unit-phase covering bank is

    (|G|/ell) ceil(ell/2),   ell=ord_G(2).

The graph partitions into equal cycles of length ell under multiplication by 2. Choosing speeds is exactly choosing edges covering all vertices; the minimum edge cover of a cycle is ceil(ell/2), with explicit alternating-edge construction. When ell=2, opposite descriptions of the same edge arise from the two endpoints but the formula remains correct. This refines the trivial capacity ceil(|G|/2) whenever several cycles have odd length. At q=31, G has three length-five cycles, so nine speeds are necessary, not eight. Its use in LRC is only for the literal rational phase bank. The peer's [unit-probe edge cover](https://github.com/eliottcassidy2000/each-problem/commit/72f860e19b887415dc8f202c5fb2113012f1717c) addressed another threshold; the formula above works for every odd modulus q, including the noncyclic composite case.

Exact phase multiplication checks:
[
  {
    "q": 9,
    "N": 3,
    "cycle": [
      3
    ],
    "cover": 2
  },
  {
    "q": 15,
    "N": 4,
    "cycle": [
      4
    ],
    "cover": 2
  },
  {
    "q": 21,
    "N": 6,
    "cycle": [
      6
    ],
    "cover": 3
  },
  {
    "q": 25,
    "N": 10,
    "cycle": [
      10
    ],
    "cover": 5
  },
  {
    "q": 27,
    "N": 9,
    "cycle": [
      9
    ],
    "cover": 5
  },
  {
    "q": 29,
    "N": 14,
    "cycle": [
      14
    ],
    "cover": 7
  },
  {
    "q": 31,
    "N": 15,
    "cycle": [
      5,
      5,
      5
    ],
    "cover": 9
  },
  {
    "q": 33,
    "N": 10,
    "cycle": [
      5,
      5
    ],
    "cover": 6
  },
  {
    "q": 35,
    "N": 12,
    "cycle": [
      12
    ],
    "cover": 6
  },
  {
    "q": 49,
    "N": 21,
    "cycle": [
      21
    ],
    "cover": 11
  },
  {
    "q": 81,
    "N": 27,
    "cycle": [
      27
    ],
    "cover": 14
  }
]

## Topology warning and relevant connections

A finite set with free involution admits an equivariant map to S^0 by choosing one sign on each two-element orbit. Therefore its ordinary Z/2-index is zero (or one in the alternate convention), irrespective of its cardinality. The 13 versus 14 antipodal classes at q=29 describe a discrete pigeonhole constraint, not a dimension jump in the usual Borsuk–Ulam index. To recover a true index statement one needs an additional connected/geometric carrier and a verified continuous equivariant map, neither supplied by the mere residue bank.

Archive roots: [mod27 source](https://github.com/eliottcassidy2000/math/commit/b0969e673b0fd10aa7db5d752585798af01295fd), [prime-power blocker economy](https://github.com/eliottcassidy2000/math/commit/37b3924fcc97cdd51940c0cf1f0b18834f17c148) (post-JC ledger §7), [reciprocal/carry divisor grid](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7). [Peer prime-power stride](https://github.com/eliottcassidy2000/each-problem/commit/9b73c05847291a2994b6b431614556de46b12ed9) likewise retains exact quotient fibers before counting. Next test: intermediate thresholds with several nonunit strata compete; derive sharp joint cover bounds on nested divisor cosets without converting merely finite unit hits into a full real-time cover. This does not settle the 14-runner or covering-minimum question.
