# S6088 — exact binary DFA size at every modulus, including dyadic ramification

**Proved.** For the fixed physical unit-seam lower-count reader L(y)=149+162y+25f(y), f(0)=0, f(2y+1)=f(y), f(2y)=f(y)+y+[y odd], the minimum most-significant-bit-first binary DFA with output mod M, permitting leading zeros, is
q=M/gcd(M,2), d=q/gcd(q,25),
size=q if d=1, and 2qd otherwise.
The odd-modulus formula is the archived one. For pure dyadic M=2^k, k≥2, the exact size is 2^(2k−1); M=2 gives one state. Arbitrary mixed moduli obey the same product formula. This prices the physical address-digit automaton, not a CA in ordinary integer time or a bound on arithmetic memory.

Sources: [November 22 automata clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_profinite_automata_20261122/AUTOMATA-CLOCKS.md), [joint dyadic/odd tape reachability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_profinite_automata_20261122/PROFINITE-TAPE.md).

## Upper bound and reachability

f is even, hence L(y)=149+2G(y), G(y)=81y+25z(y), z=f/2. Equality of L residues mod M is exactly equality of G mod q. Retain (y mod 2q,z mod d). Appending a bit b sends these to (2y+b,z+(1−b)(y+[y odd])/2) in their respective residue rings. The recurrence is well-defined since d|q. If d=1, retain only y mod q.

The archived full modular tape transitivity at modulus 2q, for the same f recurrence, independently sets y mod2q and any even f mod2q, by a dyadic reset loop plus invertible odd action. Project f/2 mod q to mod d; this proves every listed state reachable. The separate chart in that archive uses a different numerical output but exactly the same full state and append rule, which is the only feature used here.

## Four continuations separate all states

Write O_w for G after appending w. Independently of the carried z and parity, O_1−O_empty=81(y+1) and O_00−O_0=187y. Since gcd(81,187)=1, the four observations recover y mod q. Then O_empty recovers z mod d by canceling gcd(q,25). If d=1 nothing else is needed.

For d>1 the only ambiguity is y versus y+q mod2q. For q even their parities agree, and the zero-append outputs differ by 25q/2 mod q, nonzero since 25 is odd. For q odd their parities differ. The zero-append increment of z differs by (q±1)/2, a unit modulo d (odd d|q), and multiplication by 25 leaves a nonzero distinction modulo q because its kernel modulo q is exactly the multiples of d. Thus all 2qd reachable states are distinguished by suffixes of length at most two. The minimal-state lower bound follows from the usual continuation-equivalence argument: equivalent deterministic states give the same output after every suffix. The argument includes q=1 with only one output class.

## Replay

For each M=1..128, breadth-first search over the displayed append recurrence reaches 2qd states; the four-continuation signatures have exactly q classes for d=1 and 2qd otherwise. Across the whole range 726,888 states inspected; maximum 32,258 at M=127. Reproduce by starting (0,0), adding two successor states until no new state appears, then hashing (O_empty,O_0,O_1,O_00).

The odd part of the modulus uses invertible loops; the dyadic component has a genuinely physical reset, but the extra high binary bit is still observable after a zero. This is not independent of the earlier coprime CRT cycle proof: that proof supplies reachability, not minimality. Three archive hooks: 50-periodic residue columns, Ogg's characteristic-dependent Hasse clock, all-prime E61 missing absolute tape. [Gauss's marked newest-direction mixed Cayley–Dickson group](https://github.com/eliottcassidy2000/each-problem/commit/ffed9c2127e75128a9db06085e2af59e42ca3e0f) similarly distinguishes physical observation groups depending on a chosen boundary direction; our extra bit is a required digit-memory distinction, not a group generator. No absolute E61 hit or solution to Rule 30 prizes is inferred.
