# Prime wheel modulo 3: exact signed-difference image and anchor fibers

Corpus traversal C049, lines 19201–19600, convo.md digest 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source contrasts (3,2,7,5) with (3,2,7,4), the latter impossible as a half-gap pattern of primes >3, and compares Rule 150, tournament affine XOR and cyclic difference coalescence. We derive a complete finite observer law for this particular prime wheel, not actual prime adjacency.

## Source and observer

For n>=3 primes >3, write p_i=1+s_i mod 3 with s_i in {0,1}, indexed 0..n-1. For half-gaps h_i=(p_{i+1}-p_i)/2, we have h=2 Delta s in F_3, where Delta=T-I denotes signed forward difference. Every binary site tape is a possible mod-3 admissibility record; this does NOT claim that every tape comes from actual consecutive primes. The h record is injective except that the two constant site tapes give the same zero half-gap record. It follows also that there are precisely 2^n-1 mod-3-admissible half-gap words of length n-1.

Let q=3^k>=3 and n>=q. In F_3, (T-I)^(q-1)=1+T+...+T^(q-1). Thus the signed (q-2)nd half-gap difference, scaled by the invertible 2, is the sliding q-window sum

    y_i=sum_{j=0}^{q-1} s_{i+j} (mod 3), 0<=i<=n-q.

At q=3 this is the forward version of Rule 150, in F_3 rather than the usual binary alphabet. In particular it is a signed difference observer; absolute differences need an additional comparison sign register.

## Complete inverse, including impossible outputs

Subtract consecutive observations to obtain y_(i+1)-y_i=s_(i+q)-s_i. Split the n sites into q strands by index modulo q and integrate these prescribed differences along each strand. A strand has a prescribed relative word in F_3. If it visits all 3 residues, no binary source exists. If it visits exactly 2 residues there is exactly one translation onto {0,1}; if it visits just 1 residue it can be either all zero or all one. Write u for the number of such constant strands. After subtracting known initial bits, let b in F_3 be the required sum of the u unknown constant bits (obtained from y_0).

The exact number of compatible binary sources is

    F(u,b)=sum_{j=0..u, j=b mod 3} binom(u,j)
          =(2^u+2 cos((u-2b)pi/3))/3.

The formula includes u=0 (one or zero). It follows from the roots of unity filter, or from the direct count. Conversely every such assignment satisfies y_0 and the successive differences, so no extra obstruction is absent. This is a linear-time inverse certificate in tape length (with exact binomial count if desired). If u=0 or u=1, any realized read is unique. It is not necessary to enumerate all ternary potential outputs.

The count in half-gap words is the same except for the all-zero y fiber, where the constant 0 and constant 1 site words must be identified: subtract one there.

## Exact number of different observations

Let a_j be the size of strand j, a_j>=1. The complete collection of forward-strand differences has 2^a_j-2 genuinely nonconstant distinct binary patterns and one constant pattern. Once the constant strand set S is specified, the possible initial-sum residues are exactly min(|S|+1,3). Thus the image size is

    I(n,q)=sum_{S subset {0,...,q-1}} min(|S|+1,3)
                     prod_{j notin S}(2^a_j-2).

In particular for q=3 it collapses to

    I(n,3)=2^n-(2^a_0+2^a_1+2^a_2)+1.

For uniform binary sources and fixed q, the probability of a nonunique read is O(q^2 2^(-2 floor(n/q))) as n grows: ambiguity implies at least two monochromatic strands, whose independent probabilities are 2^(1-a_j). This is a purely finite source prior result, not a natural-density assertion for real prime gaps. The maximal fiber size for q=3 is exactly 3; for the general q-bank it is max_b F(q,b), attained by all-constant strands. Monotonicity in u follows from F(u+1,b)=F(u,b)+F(u,b-1).

## Cyclic seam

If the n sites are cyclic (q can exceed n), the difference observation splits into g=gcd(n,q) cyclic strands, each of length n/g. The same relative-pattern tests apply, including zero cycle increment. Each constant strand contributes q/g copies to the initial q-window. For q=3^k and g<q, this coefficient vanishes mod 3, so every constant-strand bit becomes entirely invisible: the realized fiber is 2^u. The number of different cyclic observations is (2^(n/g)-1)^g. When g=q, the coefficient equals one and the previous F(u,b) and image formula apply with all a_j=n/q. At q=3, 3 not dividing n, the only collision is the two constant tapes. This illustrates why knowing the nominal signed polynomial is not equivalent to knowing its boundary conditions.

## Replay and connections

Exhaustive binary-word enumeration for all n=3..15 at q=3, plus n=9..15 at q=9, agrees with the image formula (including q=3,n=15: 32673; q=9,n=15: 2187). A direct independent replay is: for each mask in 0..2^n-1 form its bit word, add the q consecutive bits modulo 3 for each window, insert the resulting string in a set; compare with the subset expression above.

Three archive bridges:
* [Bohr unit-endpoint skeleton and peeling](https://github.com/eliottcassidy2000/math/commit/03258a3e5af4c867d4d898abf64870be8128fb80): infeasible strands can be removed by an exact boundary criterion before any aggregate count; analogous to preserving actual endpoint incidences.
* [Singer GF(13^3) Frobenius trace / pole test](https://github.com/eliottcassidy2000/math/commit/5e66f90d16f3895ea63636546accbb31cc0c075a): the initial sum is a literal finite-field trace-like aggregate; the translation costs remain controlled by the individual strand, not by one aggregate spectral value.
* [Tournament anti-automorphism arc-orbit Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738): a cyclic strand's constant choice is a genuine orbit freedom, while a two-valued strand has no translation freedom. Count each physical orbit before merging.
Peer bridge: Shannon's same-thread two-parity Pfaffian anchor reconstruction (https://github.com/eliottcassidy2000/each-problem/commit/f5071f5d3464b23ca677b26a0dc7e476d5cc3837) has product intervals before the next read; here constant strands give independent binary intervals until one ternary aggregate imposes a global constraint.

Next proof target: combine mod-3 and signed comparison data with actual prime-adjacency constraints. This completely solves the modular signed observer's inverse; it does not prove Gilbreath, constrain every absolute-difference output, or prove primality. In particular the open half-gap image theorem is a necessary wheel filter, not a sufficient condition for actual consecutive-prime realizability.
