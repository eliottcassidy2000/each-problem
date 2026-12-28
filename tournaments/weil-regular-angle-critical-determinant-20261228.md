# Deterministic regular-board extension of the signed-angle recovery window

Follow-up to [the random-board critical law](https://github.com/eliottcassidy2000/each-problem/commit/983ef570188e4a88c42d70e7124197cdb9046c2a). Let T_n be any sequence of regular labeled tournaments of odd order n, let A be its ordinary zero-one adjacency matrix, and retain each signed incident-arc angle independently with probability p=(log n+c)/(2n−4). Give the exact named scores. Write λ=e^(−c). Recovery here is **modulo global converse**: on an exactly regular board, scores cannot break that global sign, so literal unique recovery is impossible.

## Theorem

Uniformly over deterministic regular tournaments, for λ<2 the probability of recovery modulo converse is

    det(I − λ A/n) + o(1).

For λ≥2 it tends uniformly to zero. At λ<2 the determinant is at most

    (1−λ/2) exp(λ/2+λ²/8) + o(1),

with asymptotic equality along a sequence iff its skew-adjacency operator norm is o(n). Thus the uniform random-board limiting formula is also the quasirandom regular-board limit, but need not describe regular boards with a macroscopic skew eigenmode.

## Proof

The observation-component event and assigned-component probability estimates in the linked peer proof are independent of the underlying orientations: with probability tending to one there is a giant, isolates, and pairs only. Fix the giant sign modulo converse. For any alternative, the flipped arcs outside the giant form an Eulerian directed subgraph, by exact named scores. Any nonempty such subgraph has a directed cycle. Conversely a directed cycle on isolate variables can be reversed independently. The giant is not flipped in this comparison, so this makes a genuinely distinct converse class.

Put m=(n−1)/2 and q=(1−p)^(2n−4)∼λ/n. There are at most n m^k directed simple paths of length k, and at most n m^(k−1)/k directed simple k-cycles (choose a start, choose k−1 successive outgoing arcs, and test the closing arc). For k≤K=C log n, the peer's erasure-only assignment bound is (1+o(1))q^k for a path or cycle to lie outside the giant; the bound for at least one paired variable includes an extra O(k log n/n) factor. No random direction factor is used here. For λ<2 choose C with n(mq)^K=o(1). Long cycles vanish by the path bound; short cycles involving pairs have total expectation O(log n/n)·(n/m)Σ_(k≥3)(mq)^k=o(1). Uniformly, the tail of isolated directed cycles beyond a fixed length J is O(Σ_(k>J)ρ^k/k)+o(1) for any λ/2<ρ<1.

For each fixed k, let C_k(T_n) count directed simple cycles. Joint factorial moments of isolated cycles of bounded lengths equal those of independent Poisson variables with parameters q^k C_k(T_n), up to o(1), uniformly. Indeed all vertex-disjoint tuples have isolation probability q^(total length)(1+o(1)), and all tuples with overlapping distinct cycles have a union with more edges than vertices, hence total O(1/n). This argument includes the possibility of varying parameters: pass to convergent subsequences of the bounded finite parameter vector; the Poisson moment method and compactness give uniform o(1). For fixed k, k C_k=tr(A^k)+O_k(n^(k−1)), by removing repeated-vertex walks. Consequently for a bounded bank its no-cycle probability differs by o(1) from exp(−Σ_(k=3..J) λ^k tr((A/n)^k)/k). Let J increase after n, using the above geometric tail and tr(A^k)≤n m^(k−1). Since trace A and trace A² vanish and spectral radius m, the full exponential equals det(I−λ A/n).

For λ≥2 use only fixed lengths. Regularity gives A=(J−I+S)/2, S1=0, S real skew, and eigenvalues m and (−1±iσ_j)/2. Here Σ_j σ_j²=n(n−1)/2 (one per conjugate pair), and max σ_j²≤n(n−1)/2. Hence nonprincipal eigenvalues of A/n have max modulus ≤1/√8+o(1), and the sum of their squared moduli is bounded. For sufficiently large fixed k the principal term controls the trace uniformly: liminf_n tr((A/n)^k) ≥ 2^(−k) − O((1/√8)^(k−2)) ≥ 2^(−k−1). The same finite-bank factorial moment argument yields recovery probability at most exp(−Σ_(k=k0..J)(λ/2)^k/(2k))+o(1). Send J to infinity. This uses only isolates and does not require a supercritical paired-component estimate.

## Spectral rigidity of the subcritical amplitude

Set a=1+λ/(2n), x_j=λ²σ_j²/(4n² a²). Exactly,

    det(I−λ A/n)=(1−λ m/n) a^(n−1) ∏_j (1+x_j).

The sum of x_j tends to λ²/8 uniformly and a^(n−1)→exp(λ/2). Since log(1+x)≤x, the claimed upper bound follows. For fixed λ>0, x_j are uniformly bounded, and x−log(1+x) is comparable to x² on this compact interval. Thus the deficit from the upper asymptotic log amplitude vanishes iff Σ x_j²→0, equivalently max σ_j/n→0 (use the bounded total). This gives a strict amplitude loss along any sequence with skew norm ≥εn. In particular the cyclic interval tournament has a macroscopic mode: for frequency 1, its skew eigenvalue is 2i Σ_(j=1..m) sin(2πj/n), asymptotic to 2in/π by a Riemann sum. The threshold λ=2 is universal on regular boards; the subcritical probability curve retains spectral information.

This is a deterministic regular-board theorem, not a theorem for all fixed score classes, nor a claim about error correction. It uses the peer's uniform erasure-only matching estimate as proved there.

Archive lenses: [marked-shore spectral recovery](https://github.com/eliottcassidy2000/each-problem/commit/cf94fb2a837ecea4d44e538e358fd511e785ed49) (the same conservation of named degrees); [half-order spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) (a macroscopic spectral head survives); [transverse score/cycle chart](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) (Landau's score constraint); [named simple-cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) (repeated-vertex traces are a lower-order loss only at fixed length).
