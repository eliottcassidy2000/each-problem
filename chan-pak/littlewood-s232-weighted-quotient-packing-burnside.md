# S232: exact character formula for two-colour odd-cycle packing actions

Archive pass 128/5413, actual index 5277. Primary source [S232 packing mass and coarse orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/packing_mass/PROOF.md). The source proves non-equivariance and the R5/C3 examples. Here is an all-order elementwise weighted-fold formula, complementary to Hardy's S307 subgroup cover-orbit ladder (different carrier: two-colour disjoint odd cycles, not ordered covers).

## Theorem

For a tournament T, let X(T) be its set of two-coloured disjoint odd directed cycle packings, with empty packing. Let g be any automorphism. All vertex cycles of g have odd length: an automorphism of order two would swap an arc's endpoints, and a nontrivial even-order g has a nontrivial involutive power.

For each length l occurring among the vertex orbits of g, form a tier O_l of k_l vertex orbits. Choose an arbitrary representative x_i of each. Define for distinct orbits i,j in the SAME tier

    w_ij = #{v in orbit j : x_i -> v}.

By cyclic invariance this is independent of representative. Equal-length double counting gives w_ij+w_ji=l. Write

    H_w(O_l) = sum over orders (i_1,...,i_k) of product_{r<k} w_{i_r,i_{r+1}}.

For k=1 this is 1. Then the character of the permutation action is exactly

    |Fix_X(g)| = product_{l present} l H_w(O_l).                 (1)

Equivalently, if R_l is a random tournament on the tier whose different unoriented pairs are independent, with Pr(i->j)=w_ij/l,

    |Fix_X(g)| = product_l l^{k_l} E H(R_l).                    (2)

Thus the coarse orbit count for ANY subgroup G<=Aut(T) is

    c_G(X(T)) = (1/|G|) sum_{g in G} product_l l H_w(O_l(g)).

This is an exact integer Burnside instrument with one weighted Hamilton DP per equal-orbit-length tier. The identity element contributes H(T) by the ordinary OCF identity; the other terms are not path-action fixed counts.

## Proof

A packing specifies an invariant support and a successor permutation sigma on it, with odd directed cycles of lengths >=3. It is g-fixed iff its support is a union of g-orbits, sigma commutes with g, and colors are invariant. Equivariant bijections between g-orbits exist only for equal lengths. Thus sigma permutes the occupied orbits in each tier independently. A fixed orbit of the induced permutation has shift s in Z/l; shift zero is forbidden, and exactly (l-1)/2 shifts follow a directed arc inside that orbit (the opposite shifts pair off). Each nonzero shift yields gcd(s,l) cycles of length l/gcd(s,l), odd and >=3. The action of g on these cycles is transitive, so choose their common color in exactly two ways. Including the option of an unused orbit gives 1+2(l-1)/2=l possibilities.

On a cycle of d>=2 distinct orbits, choose for each step an allowed relative shift, w_ij choices. After d steps the total shift S yields gcd(S,l) lifted cycles each of length dl/gcd(S,l). Since l is odd, the cycles are odd precisely when d is odd, necessarily d>=3. Again g acts transitively on the lifted cycles, so exactly two common colors. This works even if S=0. Therefore a tier contributes the sum over disjoint directed odd orbit-cycle packings of

    l^(number of unused orbit vertices) * 2^(number of orbit cycles)
    * product of w_ij along the orbit cycles.

Divide by l^k. Its normalized terms are precisely the expected OCF terms of R_l: no unoriented pair is used twice in an odd-cycle packing, so pair probabilities multiply. The inherited Grinberg–Stanley OCF identity equates the sum to E H(R_l). Expanding the path sum gives E H(R_l)=H_w/l^(k-1), since a Hamilton order also uses each unordered pair at most once. Multiplying tiers gives (1) and (2). This proof requires no field, prime, or cyclic transitivity hypotheses beyond g being an automorphism.

## New sharp lower bound; probability-support classification

Every tournament has at least one Hamilton path. Therefore

    |Fix_X(g)| >= product_l l^{k_l}.

Equality holds precisely when every tier's independent orientation support consists only of transitive tournaments. This has a simple complete structural test: choose any support tournament. It must be transitive; order it from source to sink. The uncertain pairs (0<w_ij<l) must be disjoint adjacent pairs of that order. Indeed reversing an uncertain nonconsecutive pair while keeping the other choices gives a triangle with an intermediate vertex. Two uncertain neighboring pairs sharing a vertex can both be reversed, creating a triangle with the untouched end pair; disjoint adjacent uncertain pairs can be reversed independently and merely swap adjacent positions. Conversely this condition makes every outcome transitive. For k=1,2 the same test includes the vacuous cases.

In particular let g have prime order p with k nontrivial orbits and s fixed vertices; F is the induced fixed-vertex tournament, H(F)=1 if empty. For all nonidentity powers of g the orbits and weights are unchanged, so

    c_<g>(X)-H(T)/p = (p-1) H(F) H_w(O_p)
                   >= (p-1) H(F) p^(k-1).

Equality is exactly the adjacent-disjoint uncertainty criterion in the p-tier. The factor H(F) is retained. For one nontrivial orbit this is always equality: every regular cyclic tournament of prime order has coarse packing count H/p+p-1. This generalizes S232's C5 example (3+4=7) without assuming a particular cyclic orientation. In a cyclic group of arbitrary odd order N, group elements generating the same cyclic subgroup have identical vertex orbits and weights, so divisor-weighted Burnside uses just one term per subgroup, with Euler totient multiplicities. This is a divisor-sieve bridge, not an assertion that arbitrary closed packing counts have the Chan–Pak exclusions.

## Computation and hostile controls

Generate literal tournaments from an odd cycle type by choosing one fair bit per unordered g-edge orbit; propagate its orientation along g. Independent verification enumerates all uncoloured disjoint odd directed cycles by least available vertex; retain an invariant packing only when g permutes its actual cycles, then count 2^(number of cycle-orbits) color assignments. Compare with (1) through a separate weighted Hamilton subset DP. Seed 123456789, successive unsigned 32-bit update (1664525 seed+1013904223) mod 2^32, high bit as orientation, scan unordered pairs lexicographically. 20 trials for each cycle type, 200 comparisons and 45,206 literal uncoloured packings scanned:

{
  "tests": 200,
  "visited": 45206,
  "rows": [
    {
      "ls": [
        1,
        1,
        1,
        1,
        1
      ],
      "values": [
        1,
        3,
        5,
        9,
        11
      ]
    },
    {
      "ls": [
        3
      ],
      "values": [
        3
      ]
    },
    {
      "ls": [
        3,
        1,
        1
      ],
      "values": [
        3
      ]
    },
    {
      "ls": [
        3,
        3
      ],
      "values": [
        9
      ]
    },
    {
      "ls": [
        3,
        3,
        1
      ],
      "values": [
        9
      ]
    },
    {
      "ls": [
        3,
        3,
        3
      ],
      "values": [
        33,
        39,
        45,
        51,
        63
      ]
    },
    {
      "ls": [
        5
      ],
      "values": [
        5
      ]
    },
    {
      "ls": [
        5,
        1,
        1
      ],
      "values": [
        5
      ]
    },
    {
      "ls": [
        3,
        5
      ],
      "values": [
        15
      ]
    },
    {
      "ls": [
        9
      ],
      "values": [
        9
      ]
    }
  ]
}

A single moved orbit gives exactly l, not 2^l or a free-orbit division; at three length-three orbits the range includes 33,39,45,51,63, proving that orbit size alone loses weighted adjacency data. Distinct lengths 3 and 5 give 15 even though their cross edges can vary.

## Dictionary

S232's packing groupoid, S230's odd-cycle path-colour specialization, S224's SCC retention and S228's CRT orbit fibers combine naturally: the automorphism action forces preservation of each length tier, and the residual weighted quotient is a genuinely fractional tournament whose expected integer path count recovers the character. Hardy's S307 cover orbit ladder retains the subgroup stabilizers; here the entire fixed packing character can be read through a different weighted path object. This is an exact finite identity and an algorithm, not an equivariant bijection of Hamilton paths with the original packing action, nor an unrestricted spectrum theorem.