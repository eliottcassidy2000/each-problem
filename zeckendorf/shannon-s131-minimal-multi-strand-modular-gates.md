# S131 — Exact multi-strand congruence automata, rank-of-apparition gluing clocks

Read-only source [S131 Zeckendorf/CG proofs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/zeckendorf/PROOFS.md). Credit its 17-state two-strand mod2 theorem and three-shift repair. New general theorem is uniform over every finite abelian register and any number of strands. It supplies closed state counts, without finite-state minimization as a proof dependency.

## 1. Canonical synchronous input and general linear gate

Use either Zeckendorf weights w_j=F_(j+2), binary with no consecutive ones, or Chung–Graham w_j=F_(2j+2), digits 0,1,2 with no 2 1* 2. All k>=1 words are read MSB-first, with leading zeros allowed, and both legality and congruence are required. Let g_1,...,g_k generate a finite abelian group G. Accept exactly when Σ_i n_i g_i=0 in G, where n_i is the evaluated numeral. Any integer matrix residue condition is obtained by taking its column elements and restricting the codomain to their generated subgroup.

**The minimal complete DFA has exactly 2^k |G|²+1 states.** In particular equal two-word residues modulo arbitrary m have exactly 4m²+1 states, for both numeral systems. For several independent residues one gets 2^k m^(2r)+1 when the coefficient columns surject onto (Z/m)^r. The state count is about the synchronized legal numeral language, not the complexity of arbitrary addition or an unlabelled tournament.

## 2. Construction and proof of the sharp lower bound

Each word has one legality bit: previous digit for Zeckendorf; locked/unlocked for CG (2 locks, 1 preserves, 0 clears). A forbidden transition enters a rejecting sink. Use a pair of group registers (x,y), the linear combination of the evaluated prefixes and their respective one-place shifts. If t=Σ_i a_i g_i is the digit input, transition is

    Z:   (x,y) -> (y+t, x+y+2t)
    CG:  (x,y) -> (y+t, −x+3y+3t).

The matrices M are integral unimodular. Initial state=zero legality bits and zero registers. Accept iff x=0 and no forbidden transition. This gives the upper bound.

**A reachability lemma with controlled boundary.** Let m=exp(G); M has some finite order h modulo m (use h=1 for the trivial group). For each word, a digit 1 in numerical position j contributes (w_j g_i,w_(j+1) g_i). The matrix with columns (w_0,w_1),(w_1,w_2) has determinant −1, both for Z (1,2,3) and CG (1,3,8). Thus those two positions for every generator span G². Contributions repeat modulo h. An arbitrary prescribed pair (x,y) is therefore a finite sum of positions congruent to 0 or 1 modulo h, with nonnegative multiplicities because torsion converts negative coefficients. Place each occurrence arbitrarily far from all others, using additional zero positions. This realizes the required pair using only isolated 1 digits, simultaneously legal in both systems. To end in arbitrary legality bits, prescribe last two digits 00 or 01 (Z), 00 or 02 (CG), and realize the remaining required register vector in earlier positions, with a zero guard before that suffix. The positions can all be chosen above that guard. The word length can be padded to any sufficiently large multiple of h and it can begin with a zero guard. Therefore from any legal prefix state one can reach any desired legal state: first clear legality with zeros, then choose length multiple of h and the additive contribution correcting its current registers. This is a constructive lemma, not a density statement.

**Distinguish every pair.** A sink differs from any legal state because the latter has an accepting continuation. If two legality vectors differ, input 1 (Z) or 2 (CG) in one differing coordinate and zeros elsewhere: precisely the state with the corresponding locked bit fails. Extend the survivor to acceptance via the lemma. For equal legality vectors with unequal registers, append zero digits once if x agrees but y differs, or not if x already differs. This exposes a nonzero difference in x. Append a common legal guarded suffix of length multiple of h whose contribution cancels the first x. By the lemma this is possible without changing the register difference (M^length=I). Exactly one accepts. Hence all states have distinct continuation languages; Myhill–Nerode proves the claimed minimum. The proof also handles G trivial.

The exact marked graph application: in the S131 order-five normal form ten independent exchange blocks each have two eigen-coordinates and one parity agreement. For the synchronized twenty canonical words, the coefficient columns span G=F2^10, and the minimal gate has 2^40+1 states (including reject). This is the precise product burden when retaining all ten separate gluing bits and all legality bits; it does not count the other trivial/sign coefficients. In raw twelve twin-edge coordinates, add the two independent contracted-blue equations epsilon_0=0 and sum epsilon_1..epsilon_5=0; their modular gate requires rank14 over F2 and twenty-four input words, hence 2^52+1 states. The exchange basis saves twelve powers of two in this synchronized observer. This latter raw modular test still needs the integer boundary equation to certify a genuine graph cycle; the basis already builds that boundary in.

## 3. Exact all-modulus repair clock

Let z(m) be the least positive t with F_t≡0 mod m and pi(m) the least simultaneous return of (F_t,F_(t+1)) to (0,1). Both exist by invertibility of the Fibonacci transition. The zero indices are exactly multiples of z(m): if F_z=0 mod m then F_(z+1) is a unit (consecutive Fibonacci numbers coprime), and the addition formula gives F_(z+r)=F_(z+1)F_r mod m. Repeated Euclidean division now proves the assertion.

The zero-input matrices are M_Z=[[0,1],[1,1]] and M_CG=[[0,1],[-1,3]]. Their first-row second entries at power t are F_t and F_(2t), respectively, by the Fibonacci recurrence or the even-index recurrence. Starting from a compatible register (0,y), the shift reaccepts iff that Fibonacci number annihilates y. Thus for any particular y of additive order m_y (take m_y=1 for zero), allowable simultaneous shift lengths are exactly multiples of

    Z: z(m_y)
    CG: z(m_y)/gcd(z(m_y),2).

For every compatible pair, use exp(G) in place of m_y. This is a sharp universal clock: the reachability lemma realizes (0,y) of maximal order because a finite abelian group has an element of order equal to its exponent. The old three-digit repair is the special m=2 case; it is neither a universal period at all moduli nor always the same across the two systems.

For preserving the **entire pair of registers**, rather than merely accepting again, the universal periods instead are pi(m) and pi(m)/gcd(pi(m),2). Indeed M_CG is integrally conjugate to M_Z²: both have trace3, determinant1, and the cyclic bases (e1,M e1) are unimodular, so the same companion form. The order of M_Z equals pi(m). Equality repair can thus be strictly cheaper than retaining all hidden shift information.

| m | Z reaccept | CG reaccept | Z full | CG full |
|---:|---:|---:|---:|---:|
| 2 | 3 | 3 | 3 | 3 |
| 3 | 4 | 2 | 8 | 4 |
| 5 | 5 | 5 | 20 | 10 |
| 7 | 8 | 4 | 16 | 8 |
| 8 | 6 | 3 | 12 | 6 |
| 16 | 12 | 6 | 24 | 12 |
| 125 | 125 | 125 | 500 | 250 |

The exact result is independent of unverified historical claims of universal Fibonacci/CG correspondence. It preserves one linear congruence gate and its possibly multidimensional register, not arbitrary graph adjacency or absolute shtuka.

## 4. Reproduction and joins

36 explicit automata: modulus 2..15, two strands with coefficient (1,−1), both systems; modulus 2..5, three strands with two independent rows (1,1,0),(0,1,1), both systems. Exhaustive reachability and partition refinement checked **25,596 states and 338,590 transitions**. All minimal sizes equal 2^k |G|²+1. Further 499 moduli 2..500: iterate each zero-input matrix to the ordinary Pisano return, verify first zero top-right as z or z/gcd(z,2), and record exact periods. These are controls; the proofs are symbolic.

Three archive splices:
- S125 rooted-path-forest CG append corresponds to appending a singleton; the gate's cost prices synchronized forest numeral strands without identifying them with Hamiltonian cycles.
- S131 Frobenius exchange lattice / Ogg criterion: equality-return versus full-register return shows why a vanishing gluing obstruction is cheaper than the whole permutation module; the two extra sign blocks do not disappear.
- S128 Möbius Ferrers staircase: the finite precision rank enters exponentially into the automaton size; the explicit basis saves 12 bits of state address in the n5 raw versus exchange presentation.

Peer [S201 synchronized Mersenne content](https://github.com/eliottcassidy2000/each-problem/commit/154ba93224bc1f6d1088b38f27522f9369757c69) similarly distinguishes a named local rank certificate from actual primitive output. Here every legal residue pair is physically reachable but that does not realize a given Hamilton cycle, prime or shtuka. No proof claim for those targets.
