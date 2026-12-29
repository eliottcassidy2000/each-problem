# Universal sharp harmonic energy bound for primitive tournament H1 cards

Answer to [Shannon's complete deletion cycle frame](https://github.com/eliottcassidy2000/each-problem/commit/85554151f9cc5ab701673672278f0180af0a8822): the [prime carousel quadratic critical coefficient](https://github.com/eliottcassidy2000/each-problem/commit/dd775a6f8f6a0d58dfe90cd0dd0b7cdc68757ad8) saturates a universal sharp bound, not just a lower-growth example.

Let U be a tournament on N vertices with integral H1=Z, and f a primitive cocycle (evaluates ±1 on the integral generator). Let g be its Euclidean harmonic projection in the complete oriented-edge cycle space. Then
    ||g||² = C_live(U)/N
where C_live counts directed triangles representing the nonzero primitive class (with either orientation sign). In particular
    ||g||² ≤ (N²−1)/24 for odd N,
    ||g||² ≤ (N²−4)/24 for even N.
These are sharp even at prime-origin deletion cards: the positive odd carousel and an even card obtained by deleting one vertex of the next odd carousel attain the respective maxima. For a parent critical TT detector whose restriction to a specific card is primitive, the squared compulsory normalized coefficient obeys these bounds. No claim for detectors with a nonprimitive multiple restriction is made.

## Triangle frame identity
For any antisymmetric f on the complete graph, put d_i=Σ_j f(i,j) and C_f(i,j,k)=f(i,j)+f(j,k)+f(k,i). Direct expansion, or the complete-graph simplex Laplacian, gives
    Σ_(i<j<k) C_f(i,j,k)^2 = N Σ_(i<j) f(i,j)^2 − Σ_i d_i^2.
The gradient projection subtracts (d_i−d_j)/N; the remaining g has divergence zero, the same triangle circulation as f, and squared energy Σ f²−Σ d²/N. Hence N||g||² is the triangle circulation-square sum. This is a tight frame of the complete triangle boundaries complementary to Shannon's full deletion frame.

By the [canonical positive-H1 classification and deletion lemma](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa), a positive tournament is a substitution into a regular carousel quotient. The primitive class is the quotient winding pulled back, evaluating zero on every noncyclic triangle and on internal cyclic triangles killed by an outside cone; it evaluates ±1 on every external quotient-cyclic triangle. (Equivalently use the cyclic-triangle component presentation, in which a surviving component gives the primitive live-triangle generator.) Therefore every triangle circulation is 0 or ±1, and the frame identity gives exactly C_live/N. In particular on quotient blocks of sizes a_i,
    ||g||² = (1/N) Σ_(i,j,k distinct quotient cyclic, unordered) a_i a_j a_k.
The formula exposes the true marked live triangle statistic, not merely score variance.

## Sharp global maximum
For scores d_i^+, the directed triangle count is
    C3(U)=binom(N,3)−Σ_i binom(d_i^+,2)
          =(N^3−N)/24−(1/2)Σ_i(d_i^+−(N−1)/2)^2.
Since C_live≤C3, divide this by N. Odd N permits centered score zero; even N requires squared deviation at least N/4. This proves the two stated bounds. Equality requires both all directed triangles live and a regular/near-regular score board. The carousel R_N at odd N is regular and all its triangles have winding one. At even N, R_(N+1)−v is near-regular and all its cyclic triangles have winding one, as follows from the [arc-gap detector](https://github.com/eliottcassidy2000/each-problem/commit/d6e10897a0f386e5cdc27c9987687e94194d7b10). In the prime adjacent-flip family all three bad cards are these even near-regular carousels, so the normalized coefficient squares (m²−1)/6 exactly equal (N²−4)/24 with N=2m. No larger primitive coefficient is possible at that card order.

For positive cards, equality also forbids a cyclic triangle inside any quotient block, since it would be dead. Thus every block is transitive. At odd regular equality, all internal scores within a block must agree, forcing every block to be a singleton; so the positive tournament is the regular carousel. At even equality the score spread is at most one, so every transitive block has size ≤2; we do not need a further classification of those doubled-block near-regular cards for the sharp numerical bound.
