# S168: sharp robust query banks for signed Cayley–Dickson transport

Source [S168 Cayley–Dickson bit circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cayley_dickson/NOTE.md) gives the exact one-sided transport group and its even-parity kernel. We convert that group description into an optimal fixed physical-index query theorem, including errors and erasures. Queries apply an unknown transport permutation to individual signed basis units; each unsigned basis index may be queried at most once (the opposite input sign yields no new algebraic coordinate). This is not a cryptanalytic protocol, nor a claim about arbitrary algebra elements or autonomous tournament computation.

Take n>=3, M=2^(n-1), index (y,t) with y in F2^(n-1), t in F2. The source proves every group element uniquely decomposes as one fixed translation lift L_a and a kernel action D_(g,c), where sum_y g(y)=0 and c in F2. A correct response reveals translation a from its output index, and after removing the known L_a sign the remaining response bit is

    z(y,t)=g(y)+ct

(up to known reindexing, absorbed by chosen normal form). All sign tables with even g occur, dimension M.

## Full bank code and distance

The full 2M-index sign code has dimension M. A nonzero difference with c=0 has weight twice the even nonzero weight of g, at least4 with equality. A difference with c=1 has exactly one 1 in each y pair, weight M. Thus minimum Hamming distance is4 for M>=4. Different translation indices disagree in every queried output index, so full signed transport code has the same minimum distance. Consequently a no-reread bank can never correct t errors and e erasures for 2t+e>=4, even if every unsigned index is queried.

For a chosen fixed bank let A be the number of y rows queried at both top bits, B the number at exactly one, and C the number unqueried, A+B+C=M. Its size is 2A+B. For c=0 the minimum nonzero difference is exactly the sum of the two smallest row coverage weights (0,1,2), since every even g chooses at least two rows, and any two rows are achievable. If A>=1, the minimum among c=1 differences is exactly A: every doubly queried row contributes one, each singleton can be set to zero, and parity of g can be repaired on a double row without changing its contribution. If A=0, the c=1 minimum is at most1, by satisfying singleton reads and adjusting parity on one row; it is zero if an unread row exists or the chosen singleton top-bit sum is even. This exhausts the code distances.

## Exact optimal fixed bank

Let D=2t+e+1 denote the required distance, covering any t incorrect full responses and e marked erasures. Standard distance criterion follows directly: two codewords must not become indistinguishable on deleting e coordinates and allowing at most t mismatches to each; if their distance<=2t+e, erase up to e differing coordinates and split the remaining discrepancies. Conversely the triangle inequality makes distance>=D sufficient.

For M>=4 the optimum query count is

    D=1: M
    D=2: M+2
    D=3: 2M-1
    D=4: 2M
    D>4: impossible.

Proof: D=1 requires M bits of sign information even when translation known. Query both top bits in one row and one in each of M-2 other rows; c is their difference and the sole omitted row is recovered by even parity. D=2 demands >=2 double rows. If no omissions, M+2 queries attain it by doubling two rows. If one omission, all other rows must be doubled to make the two smallest coverages sum>=2; then 2M-2>=M+2. Two omissions fail. D=3 permits no omissions and at most one singleton; querying every row and doubling M-1 meets both conditions (M-1>=3). D=4 requires every row doubled. The full bank distance proves impossibility beyond4.

For n=3 (M=4) this gives 4,6,7,8 queries at D=1,2,3,4; for n=4 (M=8) it gives 8,10,15,16. This converts the source's exponential worst-case transport-memory requirement into an exact error-resistant *physical read* budget. It is much larger than the n+1 bits of an individual signed basis unit. The sign kernel's global parity is the only missing coordinate constraint; the top doubling bit is the additional common charge.

Source's bit-switch tournament encoding means querying actual transported marked states realizes this oracle read at the representation level. It does not mean an unmarked graph supplies the controller or that arbitrary evaluations of algebraic vectors satisfy the same bound. S161's two-read carry fingerprint, S143's Frobenius binary mask and S152's orthogonal observer are three different constrained read models. Peer S5930's support-robust pair query bank concerns unknown surviving subsets; here support is fixed, with data protected by an even sign-table parity and shared doubling bit, yielding the distinct four-distance threshold.
