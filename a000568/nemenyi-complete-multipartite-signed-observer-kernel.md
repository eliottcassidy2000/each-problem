# Exact signed-order cancellation for complete multipartite tournament-observer modes

S58 [observer algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/observer-profile-algebra/THEOREM.md) defines alpha_X=E[(-1)^(edge inversions in a random order)] and identifies the converse-side kernel by admissible (Royle-even), even-edge graph types with alpha_X=0. Its component product handles disconnected obstructions. The following closes the complete multipartite family, yielding a separate connected obstruction species.

## Theorem

Let X=K_(a_1,...,a_t), all a_i positive, n=sum a_i. Choose consecutive within-part order as gauge. Let r be the number of odd parts. Then

    alpha_X=0 if r>=2,
    alpha_X= multinomial(floor(n/2); floor(a_1/2),...,floor(a_t/2))
              / multinomial(n; a_1,...,a_t) if r<=1.

Moreover X is Royle-even iff no odd part size occurs twice. Its edge count is even iff r=0 or 1 modulo 4. Therefore X supplies a nonzero connected Walsh kernel basis vector exactly if t>=2, the odd part sizes are all distinct, and r>=4 with r congruent to 0 or 1 mod 4. The first such vertex count is 16, from K_(1,3,5,7).

### Proof of signed sum

A random permutation of vertices induces a uniform multiset word of part names: each word has exactly product a_i! vertex realizations. The edge reversal sign is the sign of inversions between different part names (within a part there are no edges).

Pair word positions (1,2),(3,4),..., leaving the final position alone if n is odd. If any paired positions have different names, swap the first such pair. This is a fixed-point-free involution on those words: the first unlike pair remains the first unlike pair, and adjacent transposition of two distinct names changes exactly one inversion. Thus all these signs cancel. The surviving words consist entirely of monochromatic pairs and possibly one terminal singleton. They exist iff at most one part size is odd. Their sign is +1, since any inversion between two whole pairs contributes four, and an inversion involving the singleton and a whole pair contributes two. Compressing pairs produces the displayed multinomial, divided by the total number of words. This supplies the exact magnitude, not just a zero test.

### Proof of admissibility and parity

For a complete multipartite graph its maximal independent parts are intrinsic (including singleton universal vertices); automorphisms permute equal-size parts and independently permute vertices within each part. Internal permutations do not reverse any edge in the part-block gauge. An exchange of two equal-size parts of size a reverses a² edges between them plus 2a times the total sizes of intervening parts. Its sign is therefore (-1)^a. Such exchanges and internal permutations generate the full automorphism group. This proves the odd-size distinctness test. The edge total sum_{i<j} a_i a_j has parity binom(r,2), which is zero exactly for r≡0,1 mod4. The conjunction with alpha=0 gives the kernel statement, and distinct positive odd sizes have minimum sum 1+3+5+7=16. All these complete multipartite graphs with at least two parts are connected.

## Exact connected obstruction series

Let u mark the number of odd parts and z the number of vertices. Define the formal series

    P(z,u)=prod_{j>=1} 1/(1-z^(2j)) * prod_{j>=0}(1+u*z^(2j+1)).

Then the number f_n of connected even-edge admissible multipartite zero-alpha types is exactly

    f_n=[z^n] sum_{r>=4, r=0 or 1 mod4} [u^r] P(z,u).

Only finitely many factors contribute to each degree. Alternatively the fixed r contribution simplifies to

    z^(r²) / [ prod_{j>=1}(1-z^(2j)) * prod_{j=1}^r(1-z^(2j)) ].

To see the second formula, sort the distinct odd sizes as 1+2b_1,...,1+2b_r with 0<=b_1<...<b_r and subtract staircase 0,1,...,r-1. The resulting weakly increasing nonnegative sequence of length r has the partition generating function 1/prod_{j=1}^r(1-z^(2j)). The base vertices total r². The unrestricted even sizes give the other product. This explains the square threshold 16 and the next odd threshold 25 without choosing arbitrary numerical echoes.

In the archived kernel component series, each such type contributes a factor (1-z^n)^(-1) to Z(z). Together with the already certified two six-vertex obstructions, this gives the coefficientwise lower bound K(z) >= C(z)*(1-(1-z^6)^2 * prod_{n>=16}(1-z^n)^(f_n)). The right side counts graphs containing at least one of these distinct connected components. It is not a claim that all invisible modes are multipartite or that individual observer profiles coincide.

## Checks and cross-links

The cancellation is a genuine two-slot pairing involution, linking the archive's named partner clock with S57's matching decomposition; the parity restriction r mod4 is the same type of independent coarse read as S55's zero-stratum rank, not an equivalence of arithmetic constants. Distinct odd part sizes give a staircase partition shifted by r², a direct Zeckendorf/Ferrers-style structural connection (ordinary partitions here, not Zeckendorf representations). The exact sign remains tied to the graph orbit and not to its degree multiset alone.
