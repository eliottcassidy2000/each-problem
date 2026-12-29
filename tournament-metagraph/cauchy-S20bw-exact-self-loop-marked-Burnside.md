# S20bw: exact physical self-loop census through signed near-automorphisms

Source [S20bw analytical edge theory](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3), transfer 1075. Its own exhaustive n5 count refutes the Wallis self-loop claim (11/64 versus 5/16). We now derive an exact formula for the sum of physical self-loop arc counts over isomorphism classes. This is deliberately not the sum of self-loop *edge orbits*, simple degree, or the labeled flip probability.

For a permutation sigma, an unordered pair orbit has return sign - precisely when it is the antipodal orbit inside an even vertex cycle. There is one such negative orbit per even vertex cycle. To satisfy sigma(T)=T^e (exactly one reversed physical arc e), propagate a sign on each pair orbit. A return sign - must pick up an odd number of mismatches and + an even number. Therefore such a one-mismatch board exists iff sigma has exactly one even vertex cycle (length 2a, say) and e is one of its a antipodal edges. All remaining vertex cycles odd. For each permissible e there are exactly 2^o boards, where
o=sum_i floor(l_i/2)+sum_{i<j}gcd(l_i,l_j)
is the ordinary number of unordered pair orbits.

Let L(C) be number of physical arcs e in a representative of class C whose flip stays in C (duplicates not discarded). If e is a self-loop, the witnesses sigma mapping T to T^e form a coset of Aut(T), hence exactly |Aut(T)| witnesses. Summing over all labeled boards and dividing by n! therefore gives
[
\boxed{\sum_C L(C)=\sum_{\lambda\text{ exactly one even part }2a}\frac{a\,2^{o(\lambda)}}{\prod_j j^{h_j}h_j!}.}
]
The denominator is the cycle-type centralizer size, h_j multiplicities. This formula is independent of the ordering of arcs or any score projection, and counts repeated physical arcs with their literal multiplicities.

At n=4 the class counts are 3,0,0,3, total6. The formula: type (2,1,1) has o=4, denominator4, a=1, contributes4; type (4) has o=2, denom4, a=2 contributes2. At n=5 the three types give (2,1,1,1): 2^7/12=32/3; (2,3): 2^3/6=4/3; (4,1): 2·2^3/4=4; total16. These match the archived count over classes (not the labeled flip fraction 11/64). The n4 and n5 checks reproduce the exact class sum without canonicalizing any board.

## First two defect scales

Write N=binom(n,2), Q=2^N/n!, D=n−number of vertex cycles. Exactly one even vertex cycle implies D odd. The D=1 type is (2,1,...), and contributes Q·N 2^(-(n-2)). At D=3 there are precisely types (4,1,...) and (2,3,1,...), both with orbit loss 3n−8. The former has 6 binom(n,4) permutations and 2 antipodal choices; latter has 2 binom(n,2)binom(n-2,3) permutations and 1 choice. Hence the exact asymptotic is
[
\frac{\sum_C L(C)}{Q}=N2^{-n+2}+[12\binom n4+2N\binom{n-2}3]2^{-3n+8}+O(n^8 2^{-5n}).
]
Proof of tail: for support size s and c moved cycles, D=s-c, outer orbit loss D(n-s). With one even cycle and other nontrivial odd cycles, s<= (3D+1)/2; at D=5, s<=8. For bounded s<=21 use external loss and at most n^s permutations with <=s antipodal choices. D=5 contributes O(n^8 2^-5n); D>=7 is smaller. For s>=22 use unordered-pair loss >=s(n-2)/4 as in [S20br](https://github.com/eliottcassidy2000/each-problem/commit/9c829e1311538a04cc15c800a3973eb8b0ccc4a4); sum geometric ratio n2^(-(n-2)/4) with at most n antipodal choices gives o(n^8 2^-5n). For the uniform class mean divide displayed expression by a_n/Q, not by 1 blindly. In contrast, the first mean simple-degree deficit has two-flip aliases at the intermediate 2^-2n scale ([S20bu](https://github.com/eliottcassidy2000/each-problem/commit/fdcac43a88896dab1930d87ea945fe127836cd20)).

## Why the 4-cycle is a genuine nontwin seam

If the even cycle has length 2, the odd power of sigma given by the lcm of all odd cycle lengths removes these odd cycles while retaining the transposition. Since sigma e=e for this antipodal edge and the exponent is odd, this power still maps T to T^e. Thus this physical edge is a twin loop. If the sole even cycle has length divisible by4, a twin-transposition witness t swapping the marked antipodes is impossible: sigma t would be an automorphism, but composing this transposition with sigma splits the even cycle into two cycles of equal even length, impossible for a tournament automorphism. In particular the leading 4-cycle contribution is a real nontwin near-isomorphism. This is exactly the second scale of the marked witness sum, not evidence of transposition dominance on every board.

Three archive lenses: [normalized switched cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [principal anti-spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [reflected sign charts](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). Lagrange's current strong unbounded packing-ratio construction uses exactly two marked return ports; its [previous one-port incidence calculation](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b) likewise distinguishes physical overlapping options from orbit-counts. The Heraclitus gain model is another signed closure condition but has nonabelian holonomy, not merely a binary pair orbit sign. No extrapolation to unrestricted Erdős #151 or Chan–Pak follows.
