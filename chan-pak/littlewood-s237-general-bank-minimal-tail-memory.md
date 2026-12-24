# S237: exact minimal automata for every simultaneous fixed-port bank

Archive pass 133/5413, index 5282. Inherit [S237 modular tail arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md) and [endpoint observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/ENDPOINT_OBSERVER.md). Those prove minimal 2M² for normalized root full count, and exact endpoint memory. Here the simultaneous bank as a whole has an explicit gcd formula, and one extra suffix bit suffices in every case.

Write q(m)=Q(m)/2, j=floor(m/2) mod M, b=m mod2, z=q(m) mod M. By the inherited pumping theorem all (j,b,z) occur, even for arbitrarily large m. For a finite bank of normalized full-count outputs with seed coordinates (h_i,R_i,e_i,d_i), let a_i=(R_i-e_i)/2, c_i=(h_i-1)/2. Thus the joint output is c+R j + a b - d z mod M. The proof works for arbitrary integral vectors R,a,d,c, regardless of physical realizability; for a physical bank e=R-2a.

**Theorem.** Set

    g_d=gcd(M,d_1,...,d_l),
    g=gcd(M,d_1,...,d_l,R_1,...,R_l),
    g_a=gcd(M,a_1,...,a_l).

The minimal deterministic MSB-first output automaton has exactly

    M²/(g g_d)       if M divides every d_i and e_i and M/g_a is odd,
    2M²/(g g_d)      otherwise.

These include M=1. For physical seeds d_i are odd, so at every even M the second case applies. The cross-parity test is a single coupled bank test, not a product of independent state counts. Every pair of nonequivalent states is separated by one of the five suffixes empty,0,1,00,01.

## 1. Exact equivalence relation

On appending bit t:

    (j,b,z) -> (2j+b mod M, t, z+t(j+b) mod M).

Take differences delta_j,delta_b (integer in {-1,0,1}),delta_z between two states, and D=2delta_j+delta_b mod M. Suppress constant c and compare outputs on the five suffixes:

    empty: R delta_j+a delta_b-d delta_z
    0:     R D-d delta_z
    1:     R D-d(delta_z+delta_j+delta_b)
    00:    2R D-d delta_z
    01:    2R D-d(delta_z+D).

Here each equality is a vector congruence mod M. Vanishing of 0 and 00 gives R D=0 and d delta_z=0; subtracting 0 from 1 and 00 from 01 gives d(delta_j+delta_b)=0 and dD=0, hence d delta_j=d delta_b=0. The empty test then gives R delta_j+a delta_b=0, and R D=0 reduces to e delta_b=0. In summary:

    d delta_z=0,
    d delta_j=0,
    d delta_b=0,
    e delta_b=0,
    R delta_j+a delta_b=0.

Conversely these equalities imply all five tests and all future ones. After the first appended bit the parity difference is zero, j difference becomes D, and z difference becomes delta_z+t(delta_j+delta_b). Both dD and RD vanish, and d annihilates the new z difference. Induction on any suffix proves equivalence. This earns the five-test bound without assuming that equality of present outputs is a congruence.

## 2. Count the quotient

Within either parity, two j values are equivalent iff both R and d annihilate their difference, so the j kernel has size g. The z kernel separately has size g_d. Thus each parity has M²/(g g_d) classes. A cross-parity pair needs d=e=0 mod M elementwise, since delta_b=+/-1. Under that condition R=2a mod M. The remaining test is a(2delta_j+delta_b)=0, i.e. M/g_a divides 2delta_j+delta_b. It is soluble exactly when M/g_a is odd. If soluble, translation by a fixed such delta_j supplies a bijective pairing of classes between the parity sheets. If insoluble, none pair. Every state of the original carrier is reachable by the inherited joint pumping proof, so this quotient is exactly minimal by the output-equivalence criterion.

For the root t=(1,2,0,1), g=g_d=1 and parity doesn't merge unless M=1; recover 2M² at M>=2. General banks with content g_d>1 may therefore need far less memory even when some individual seed has full scalar image. The actual H_i modulo M observer is precisely equivalent to the normalized count modulo K=M/gcd(M,2), since H_i=1+2Y_i. In particular H mod2 is constant; for even M>=4 the root needs M²/2 states, and at odd M>=3 needs2M². This settles the distinction explicitly left open in the source.

The same result holds for *different* moduli M_i: after reducing actual-H reads to normalized moduli if needed, use the common modulus M=lcm(M_i) and multiply each coefficient row by M/M_i. The scaled output map into Z/M is injective on each original coordinate, so the same gcd theorem applies. This is a coupled exact CRT instrument, not an independence claim.

## 3. Two-bit necessity on an actual tournament

Use the transitive triangle rooted at its source: (h,R,e,d)=(1,4,0,1). Indeed the first bridge reverses the extreme arc and gives H=5, hence R=4. The normalized output at M=2 is −q, since 2m vanishes. Prefix integers 0 and 11 have (j,b,z)=(0,0,0),(1,1,0) modulo M (Q(11)=8). Empty,0,1 give equal outputs, because ceil(m/2) is even for both prefixes. But suffix01 gives prefix integers1 and45; q(1)=0 and q(45)=15, distinguished mod2. Thus the two-bit theorem is sharp even for a physical seed. This is a different obstruction from S237's root requiring only one bit.

## 4. Verification

For M=1..40 and 30 deterministically generated integer banks each (size 1..4, coefficients sampled modulo4M), enumerate every arithmetic carrier state and compute its five-test signature. Exact number of distinct signatures matches the formula in all 1,200 banks, 1,328,400 states. PRNG unsigned32 update 1664525*s+1013904223, initial13579, taking remainder of updated state for each sample. Bank size 1+rnd(4), each row drawn R,a,d in that order. No inference of physical realization of these arbitrary coefficient banks. Source pumping establishes reachability for all moduli.

{
  "tests": 1200,
  "states": 1328400,
  "rows": [
    {
      "M": 1,
      "tests": 30,
      "states": 60
    },
    {
      "M": 2,
      "tests": 60,
      "states": 300
    },
    {
      "M": 3,
      "tests": 90,
      "states": 840
    },
    {
      "M": 4,
      "tests": 120,
      "states": 1800
    },
    {
      "M": 5,
      "tests": 150,
      "states": 3300
    },
    {
      "M": 6,
      "tests": 180,
      "states": 5460
    },
    {
      "M": 7,
      "tests": 210,
      "states": 8400
    },
    {
      "M": 8,
      "tests": 240,
      "states": 12240
    },
    {
      "M": 9,
      "tests": 270,
      "states": 17100
    },
    {
      "M": 10,
      "tests": 300,
      "states": 23100
    }
  ]
}

## Dictionary

S237 two-generator module, S217 MSB/reversal digit clock, S228 CRT synchronized fibers, S232 orbit stabilizers: minimal memory arises from arithmetic kernels instead of counting the full carrier. Compare Cauchy's S296 noisy card blindness intersections and Weil's S19 shared input-bit budget, where adding an observer changes the coupled kernel, not just its marginal size. Exact full-count modular memory still cannot select an arbitrary integer. No unrestricted Chan–Pak claim.
