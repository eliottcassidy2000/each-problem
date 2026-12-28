# Convo passage 58 — the primitive Fermat circle is a folded prime-packet cube

Read full passage 29,119–29,759. Source: planar Pollock condition, FCC/cubic/BCC lattice quotient, Gaussian circle characterization of Fermat completeness, ghost Collatz cycles, and the framed product/sum bridge. We isolate the exact graph of primitive Gaussian witnesses, which is stronger than just counting all lattice points; and check the ghost-basin contrast on further Fermat numbers without assuming their primality.

## A Fermat number cannot be a proper prime power

Let F_j=2^(2^j)+1. If F_j=q^e with q odd prime and e>1, any odd divisor d>1 of e would give q^e−1=(q^(e/d)−1)(1+q^(e/d)+...+q^((d−1)e/d)). The second factor is odd and >1, impossible for a power of two. Thus e would be a power of two, hence even. Then consecutive even numbers q^(e/2)−1 and q^(e/2)+1 multiply to a power of two; both are powers of two, and differing by two forces 2 and 4. This would give F_j=9, which is not a Fermat number. Consequently every composite Fermat number has at least two **distinct** prime factors.

For j≥1 every rational prime dividing F_j is 1 mod4, by the order of 2 being exactly 2^(j+1). Let s=ω(F_j), F_j=Π p_i^{e_i}. In Z[i] choose one prime π_i over each p_i. The ring is norm-Euclidean by nearest Gaussian lattice point, hence unique factorization holds. A primitive lattice point z=x+iy of norm F_j must take, for each p_i, *all* e_i copies of one of π_i,barπ_i and none of the other, since taking both makes p_i divide x and y. Conversely every such choice yields primitive coordinates. Units give the four rotations; conjugation exchanges all choices simultaneously.

Thus the exact primitive circle consists of 4·2^s labeled points, or **2^(s−1) primitive classes under signs and coordinate interchange**. There are no axis or diagonal exceptional orbits here: a primitive norm on an axis would be 1; a primitive diagonal norm would be 2. For j=0,3 has no Gaussian representation so it is intentionally excluded. For j≥1 the obvious point u+i, u=2^(2^(j−1)), is primitive. By the no-proper-power argument, F_j is composite iff there is a second *primitive* class. This strengthens the source's criterion, allowing the witness search to insist on coprime coordinates. The actual F5 factors 641 and 6700417 are distinct primes (ordinary trial division up to their square roots), so it has exactly two primitive classes. The source's explicit second representative (62264,20449) must be that unique other class; both are primitive.

## Exact prime-packet graph and metric

Encode a primitive class by a bit vector of length s selecting π_i vs its conjugate, modulo simultaneous complement. An edge is conjugation of exactly one prime-power packet. Therefore the primitive-class graph is the folded binary cube Q_s/(x~x+1). Its distance between choices is min(Hamming(α,β),s−Hamming(α,β)). For s=1 the graph is a single vertex, s=2 a single edge (two moves become the same), s=3 exactly K₄ (the distinguished obvious class plus three other points), s=4 exactly K₄,₄ (one obtains the cube Q₃ with antipodal chords). For s≥3 its number of simple edges is s·2^(s−2); the degree is s because different single-packet moves are distinct modulo global complement. The square/cube/3+1 address echoes here come from independent *arithmetic owners*, not from assuming Fermat primality.

The rational rotation between two primitive labeled points z_α,z_β of norm F_j has exact reduced common denominator
D=Π_(i where αᵢ≠βᵢ) p_i^{e_i}.
Indeed the ratio is the product of (barπ_i/π_i)^{e_i} or its inverse on changed packets, up to a Gaussian unit. Clearing each denominator rationally gives denominator p_i^{e_i} and a numerator supported on just one of the two prime factors over p_i, so that no rational p_i can cancel. Different rational primes cannot cancel against each other. Equivalently, given the two actual points z=x+iy and z'=u+iv, the denominator is
F_j / gcd(F_j, ux+vy, vx−uy).
Conjugating the target changes S to its complement, so the smallest denominator across two representatives of the unoriented classes is min(D,F_j/D). This keeps the exact marked packet ownership and recovers a *nontrivial factor* from any second primitive geometric witness. The graph distance and rational denominator are different costs: the first counts packets, the second multiplies their actual sizes.

For j≥2, a prime factor p obeys p≡1 mod2^(j+2): the order of 2 is 2^(j+1), so p≡1 mod8, whence 2 is a quadratic residue and its order divides (p−1)/2. Therefore both D and its complement for any new class are congruent 1 mod2^(j+2), with each ≥2^(j+2)+1. The primitive-class graph contains no cheap factor packet below that modulus. This is a necessary physical denominator cost, not a construction of extra points on all higher rungs.

There is a separate universal 2-adic height guard: write any nonobvious primitive representation as z=x+iy with x even and y odd positive (swap if needed), and u=2^(2^(j−1)), j≥2. Then x<u since x=u forces y=1, so a=v₂(x)<2^(j−1). From x²+y²=u²+1 follows v₂(y²−1)=2a, hence max(v₂(y−1),v₂(y+1))=2a−1. Since 1<y<u, both y±1≤u, this gives a≤2^(j−2). Thus any *nonobvious* primitive point must leave the very deep even-coordinate class containing u; neither extra binary precision on that same coset nor mere constructibility of the circle guarantees such a point. Zsigmondy determines a primitive divisor but does not produce a second sign choice when s=1.

## Ghost basin contrast is not stable beyond the known five primes

For the odd accelerated minus rule A_−(v)=(3v−1)/2^j, j exact valuation, the known odd checkpoint cycles are (1), (5,7), and (17,25,37,55,41,61,91). For the unaccelerated rule their lengths are 2,5,18, different from the Fermat multiplicative orders. Starting at 1+2^e with even e≥2, the first e−1 odd transitions have j=1 and the e-th j=2, landing at (1+3^e)/2 as in the transcript. The forward word is a deterministic handoff; it says nothing about the basin after it.

I extended the actual BigInt first-hit replay from the five known prime rungs through F_11, stopping at the first member of one of the three listed odd cycles (not waiting for a full cycle once entered). The hit owner and count are:
[
  {
    "j": 0,
    "hit": 1,
    "oddSteps": 1,
    "halves": 3,
    "handoffSteps": 1,
    "entry": "1"
  },
  {
    "j": 1,
    "hit": 5,
    "oddSteps": 0,
    "halves": 0,
    "handoffSteps": 2,
    "entry": "5"
  },
  {
    "j": 2,
    "hit": 17,
    "oddSteps": 0,
    "halves": 0,
    "handoffSteps": 4,
    "entry": "17"
  },
  {
    "j": 3,
    "hit": 17,
    "oddSteps": 29,
    "halves": 48,
    "handoffSteps": 8,
    "entry": "61"
  },
  {
    "j": 4,
    "hit": 17,
    "oddSteps": 82,
    "halves": 140,
    "handoffSteps": 16,
    "entry": "61"
  },
  {
    "j": 5,
    "hit": 17,
    "oddSteps": 185,
    "halves": 320,
    "handoffSteps": 32,
    "entry": "37"
  },
  {
    "j": 6,
    "hit": 17,
    "oddSteps": 282,
    "halves": 505,
    "handoffSteps": 64,
    "entry": "61"
  },
  {
    "j": 7,
    "hit": 1,
    "oddSteps": 648,
    "halves": 1155,
    "handoffSteps": 128,
    "entry": "1"
  },
  {
    "j": 8,
    "hit": 1,
    "oddSteps": 978,
    "halves": 1806,
    "handoffSteps": 256,
    "entry": "1"
  },
  {
    "j": 9,
    "hit": 5,
    "oddSteps": 2446,
    "halves": 4386,
    "handoffSteps": 512,
    "entry": "7"
  },
  {
    "j": 10,
    "hit": 5,
    "oddSteps": 4942,
    "halves": 8854,
    "handoffSteps": 1024,
    "entry": "7"
  },
  {
    "j": 11,
    "hit": 1,
    "oddSteps": 9787,
    "halves": 17560,
    "handoffSteps": 2048,
    "entry": "1"
  }
]
Thus F5 and F6 (here indices, not assumptions of primality) join the 17-cycle as the earlier pattern would suggest, but F7 and F8 enter the 1-cycle, F9 and F10 the 5-cycle, F11 the 1-cycle. The initial five basin pattern 1,5,17,17,17 does not persist on the wider geometric Fermat ladder. All these finite traces are about the signed negative-magnitude rail; no statement of the global basin partition or absence of other cycles follows. The exact clock periods ord(2)=2^(j+1) at any Fermat divisor persist regardless of how many primitive Gaussian choices are available.

The primitive-packet graph is a precise bridge to the source's four lattice addresses and independent chirality marks: it is a sign-choice quotient, not the cyclic C₄ lattice quotient itself. Compare [dyadic floor echo](https://github.com/eliottcassidy2000/each-problem/commit/d186a702bb9f032c2164df5e6a92cab6df5bc8b1), [paired common-factor run law](https://github.com/eliottcassidy2000/each-problem/commit/a3f89996726e22f1610917f0d33123ba711b4601), and [binary affine ghost basin](https://github.com/eliottcassidy2000/each-problem/commit/dd29b1b39eabc9052877a5180ec7ae55f97b09e5). The new criterion equivalently asks for a nontrivial packet vertex on each F_j circle j≥5. It does not construct one at an unknown rung, prove exactly five Fermat primes, or prove either signed Collatz conjecture.
