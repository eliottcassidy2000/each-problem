# Two-port Hamilton lift and a prime obstruction for SCC digit carriers

Source: [tournament completion floors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tournament_growth_floors_20261202/README.md). Transfer 649/7425, base 1882.

For any nonempty tournament A form a strong tournament R by A→x→y→A. Set H(empty)=1. Then
 H(R)=H(A)+ sum_{S subset V(A)} H(A[S]) H(A[V(A) minus S]).
Indeed either y occurs first, x last, and the intervening path is any Hamilton path of A; or x,y occur consecutively in that order, preceded and followed by arbitrary paths on complementary sets. These exhaust cases because x has only one out-neighbor (y) and y has only one in-neighbor (x). The sum is the two-slot path-cover scalar read G_A(2), and factors under ordinal sums, since each path ordered across the blocks gives a path in each selected block or empty.

For A a chain of l singleton SCCs and k directed triangle SCCs (the binary digit carrier), H(A)=3^k and G_A(2)=2^l 12^k. For a triangle, splits empty/full supply 6 and nonempty proper supply 6. Thus H(R)=3^k(1+2^(l+2k)). For k>=1 this is composite; for k=0 the only potential prime outputs are Fermat numbers, since if l has an odd factor >1 then 2^l+1 has an algebraic factor (l>=1). This is a rigorous limitation of this strong two-port lift for Chan–Pak prime targets, not for arbitrary tournaments or arbitrary substitution contexts. All l,k are possible excluding (0,0); the order is l+3k+2 and every output tournament is strong. The all-singleton case already produces 3,5,17,257,65537.

Peer connection: [Euler's substitution interface](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) (Hadamard's congruence, Euler's probe converse) retains precisely the richer scalar data necessary beyond minima. Here the two slots can be computed literally and show why prime-selection requires carriers beyond the binary SCC digits.
