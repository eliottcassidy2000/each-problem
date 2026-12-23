# Quantitative pair-free core dominance and rare deficit strata

S67 [archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/README.md) establishes unique maximal transitive modules, the weighted pair-free core family, and the uniform asymptotic A[n,q]~a_q binom(n-1,q-1) as q tends to infinity. Here are explicit exponential-scale rates and the first rare deficit law, using actual homogeneous-pair events and a Burnside automorphism bound.

## Theorem

Let a_n=A000568(n), and A[n,q] count ordinary classes of order n with canonical pair-free core order q. As n tends to infinity,

    1-A[n,n]/a_n = binom(n,2) 2^(-(n-2)) + O(n^4 2^(-2n)).
    A[n,n-1]/a_n = binom(n,2) 2^(-(n-2)) + O(n^4 2^(-2n)).

For every n>=q as q tends to infinity, uniformly in n,

    A[n,q]/(a_q binom(n-1,q-1))
           =1+O(q² 2^(-q)).

In particular for fixed d>=1, writing (n)_d=n(n-1)...(n-d+1),

    A[n,n-d]/a_n
       = binom(n-1,d) (n)_d 2^(-dn+d(d+1)/2)
           * (1+O_d(n²2^(-n))).

This is a probability under the uniform ordinary-class law, not the labelled source. The exponential rate quantifies the archive's structural asymptotic; no short scalar recurrence for A000568 is supplied.

## Labelled homogeneous-pair probability

A given unordered pair is homogeneous iff every other vertex sees its two members identically, of probability 2^(-(n-2)) under independent fair arcs. Two disjoint pairs impose independent matching constraints at each of the n-4 external vertices, and all four edges between the pairs must be coherently oriented. Their joint probability is 2^(-2(n-4)-3)=2^(-2n+5). Two pairs sharing a vertex impose a uniform external orientation across three vertices; internally exactly the two transitive orders with the shared vertex in the middle satisfy both pair conditions. Their joint probability is 2^(-2(n-3)-2)=2^(-2n+4).

Thus the union bound and two-term Bonferroni bound give

    Pr(at least one homogeneous pair)
        = binom(n,2)2^(-(n-2))+O(n^4 2^(-2n)),
    Pr(at least two distinct homogeneous pairs)=O(n^4 2^(-2n)).

Exactly one such pair means the maximal transitive-module partition has one block of size two and all other blocks singletons. Conversely a core deficit exactly one has this form and exactly that homogeneous pair, since any other homogeneous pair would belong to another nontrivial maximal chain. This uses the archive's canonical partition theorem, not a heuristic identification with arbitrary pair-equivalent vertices.

## Passing from labelled to ordinary classes

Let L_n=2^binom(n,2)/n!. Burnside gives a_n=L_n(1+R_n), where R_n is the sum over nonidentity vertex permutations of their fixed-tournament probabilities. A permutation with an even vertex cycle cannot fix a tournament (its power of order two reverses a pair); nonidentity effective odd-order permutations move k>=3 vertices with every nontrivial cycle of length at least three.

For support k, all unordered pairs between a moved vertex and a fixed vertex lie in orbits of length at least three, as do all pairs within the support: a fixed unordered pair would require a fixed endpoint or a swapped pair, impossible on the support for odd order. Hence the number of free binary orientation choices is reduced by at least

    (2/3)[k(n-k)+binom(k,2)] = k(2n-k-1)/3.

There are at most n^k permutations with support k. For k=3 this contribution is at most n³ 2^(-2n+4). For 4<=k<=n/2 the deficit is at least k(n/2-1/3), so summing the geometric bound gives O(n^4 2^(-2n)). For k>n/2 the deficit is at least a positive constant times n² and even n! permutations contribute exponentially less. Thus R_n=O(n³ 2^(-2n)+n^4 2^(-2n))=O(n^4 2^(-2n)).

For any isomorphism-invariant event E, its Burnside class count divided by L_n differs from labelled probability by at most R_n: the identity term is exactly the labelled probability, and every other fixed-event term is nonnegative and bounded by its unrestricted fixed probability. Dividing by a_n/L_n gives absolute probability error O(R_n). Applying this to the two labelled events proves the first two statements.

## Uniform family estimate

Let C_q be the pair-free ordinary cores at order q and W=binom(n-1,q-1), the number of positive size vectors. For each core Q, its orbit count of vectors lies between W/|Aut(Q)| and W. Therefore

    W sum_(Q in C_q)1/|Aut(Q)| <= A[n,q] <= W a_q.

The weighted lower sum is L_q times the labelled pair-free probability (orbit-stabilizer). The preceding estimates give it as L_q(1-O(q²2^-q)) while a_q/L_q=1+O(q^4 2^(-2q)). This proves the uniform relative estimate independently of n. For fixed d, use q=n-d and the elementary quotient L_(n-d)/L_n=(n)_d 2^(-dn+d(d+1)/2), yielding the final formula. In particular the d=1 leading term agrees with the first statement.

These estimates keep the archive's actual module chains, the old odd automorphism support gate, and the Burnside mass as distinct observables. They complement the recent low-bit A000568 prime selector: the rare family mass is exponentially small in a real-valued probability sense, but this does NOT imply it vanishes modulo a fixed power of two. Exact residue contributions require integer arithmetic and cannot be discarded via this asymptotic.
