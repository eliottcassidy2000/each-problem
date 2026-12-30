# Minimal heterogeneous Walsh stabilizer cover is a spread

Scope: exact necessary condition for the marked GLn crossing nearSpan read. It does not prove the unrestricted mixed-cut bound or RH.

At a fixed output (c,d), let G=F_2^{2k}, with N=2^k. Following Ramanujan's marked Walsh observer (Slack 1798590031.307809), if an integer bank approximates the crossing with literal nearSpan tolerance <N^{-2}, its Walsh supports must cover all characters. If each input fiber is invariant under H_i of order at least 2^s, its support lies in the annihilator U_i of H_i, a linear subspace of G^* of dimension at most d=2k-s.

## Sharp necessary cover, and all equality cases when 1<=s<=k

The minimum number of such subspaces covering G^* is exactly 2^s+1. Moreover every minimum cover is a pencil of d-subspaces through a common (2k-2s)-dimensional core K, and their images in G^*/K form an s-spread. This classifies the subspace-cover obstruction, not actual tensor banks.

Proof. Set Q=2^{2k}, S=2^s, B=Q/S. Counting nonzero characters gives m >= ceil((Q-1)/(B-1))=S+1 (because B>=S>=2). The upper bound is attained by choosing any K of dimension 2k-2s, identifying the quotient with F_{2^s}^2, and taking inverse images of its one-dimensional field-linear lines. Thus a full spread covers all nonzero quotient characters.

For rigidity at m=S+1, enlarge each U_i to dimension d. Let t_x be the number of enlarged subspaces containing a nonzero x. Covering implies t_x>=1. The total repeat mass is

E = sum_x(t_x-1) = (S+1)(B-1)-(Q-1) = B-S.

Each pair intersects in dimension at least 2d-2k, hence has at least Q/S²-1 nonzero common elements. Summing yields

sum_x binom(t_x,2) >= binom(S+1,2)(Q/S²-1) = (S+1)(B-S)/2.

But binom(t,2) <= (S+1)(t-1)/2 for 1<=t<=S+1, with equality only at t=1 or S+1. The upper sum is exactly the preceding lower sum. Therefore every repeated nonzero element belongs to all subspaces, and every pairwise intersection is exactly the common subspace K, of dimension 2k-2s. Quotient images are a spread. Finally the points of any enlarged U_i outside K are private to it and must belong to the original U_i. They span the enlarged U_i (for any nonzero v outside K and w in K, both v and v+w are outside K). Thus no enlargement was actually needed. Dualizing, the H_i are exactly s-dimensional, lie in a common 2s-dimensional subspace K^perp, and form a spread there (pairwise disjoint except zero). This is a much stronger condition than the count of nontrivial characters.

If s=k the core is zero and spread lives on the whole dual; for s<k the core accounts for every repeated character. Construction of subspaces does not produce a physical thin bank, and even covering every character does not imply approximation or control the simulator's coefficients or carry support.

## Reading and archive lenses

- Atlas: concepts/golay-affine-centroids/README.md separates named affine orbit from scalar counts. Here the exact repeated-character set is the common core.
- [Pair tower and selected-wall lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74149-L74156): an entire named block of maximal lifts determines the residual obstruction; here extremal repeat mass determines a common subspace.
- [Parallel-class frontier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6545-L6554): class sizes alone do not normally determine gluing, whereas equality forces the parallel classes in this quotient.
- [Chain dichotomy audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6830-L6839): the exact boundary between a solved structural reduction and a remaining realization burden matters; the spread is necessary only.

Next: use the common K on every fixed output fiber and ask whether its variation is constrained by physical Boolean-square tensor bonds. The proof requires no uniform stabilizer between the bank elements or the output fibers.
