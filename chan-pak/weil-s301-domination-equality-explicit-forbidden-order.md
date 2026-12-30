# S261 transfer: explicit 271-vertex bound for quantitative domination equality

2026-12-30. The archived [finite equality basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md) proves existence and effective synthesis, but explicitly gives no numerical order bound. A small named Hankel minor now bounds the actual minimal rooted obstruction. This is a finite cutoff, not a completed census.

Define S(T,z)=H(T)-H(T-z)-d(G_z)+1 with the same rooted bipartite graph as source. The inherited [positive fibre proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EXTENSION4.md) gives S>=0, monotone under rooted induced extensions.

**Theorem.** Every rooted tournament with S>0 has a rooted induced subtournament of order at most 271 with S>0. Thus equality is determined by the order-at-most-271 rooted deck. This replaces the unbounded Higman search with a fixed finite cutoff. It does not assert the cutoff sharp, list the forbidden patterns, or prove Chan–Pak.

## 1. A shortest positive word forces a triangular minor

Let f(w)=lambda A_w gamma be any scalar linear representation over a field of dimension D. Suppose w=a_1...a_L has nonzero f(w) while f of every proper subsequence of w is zero. For 0<=i,j<=L form the matrix
```
K_ij=f(a_1...a_i a_{j+1}...a_L).
```
For i<j, the argument deletes a nonempty contiguous interval of w, so K_ij=0. For i=j it is w itself, hence K_ii=f(w). (For i>j the overlap is repeated, and no zero assumption is needed.) Thus K is lower triangular with determinant f(w)^(L+1). On the other hand it factors as the L+1 prefix rows lambda A_{a_1...a_i} times the L+1 suffix columns A_{a_{j+1}...a_L} gamma, so rank<=D. Necessarily L<=D-1. This works even for signed rational series, with no positivity or well-quasi-order assumption in the rank step.

## 2. Compress the source representation from 605 to 269

The archived representation for a marked triangle plus a transitive 8-letter spine used dimensions 486+54+64+1=605, already giving bound 607. Improve it without touching any counts.

For a fixed order of r>=1 named core vertices on a Hamilton path, assign spine vertices to r+1 consecutive bins (unique given the path). Scan spine order. Each nonempty bin is in increasing order. The r-1 interior bins have the source's 3 states: empty, occupied with legal final incidence to following core vertex, occupied with illegal final incidence. The first bin has only two states: empty or legally ending (merge these), and illegally ending. It has no preceding core incidence to test; its next transition simply overwrites the final legality, and its merged state is accepted. The last bin also has two states: empty and occupied. First insertion requires the preceding core arc; later insertions always work; both states accepted. Every empty interior bin tests the corresponding direct core arc at acceptance. This is precisely the archived scan except for the safely merged first and last states. Its dimension is at most 4 r! 3^(r-1). Thus H(T(w)) uses <=216 states (r=3); H(T(w)-z) <=24 states (r=2).

For domination, use the four choices of selected subset C of the two non-root core vertices a,b, joined by an edge in G. With C nonempty both core coverage flags are always true (one selected covers the other as well). The two spine scan flags remain necessary: an earlier selected spine A, and a pending unselected spine A. Hence the three nonempty C blocks use at most 3*4=12 states. The empty C block uses the complete four flags, <=16 states. Total domination representation <=28. The direct sum with signs +1,-1,-1,+1 and constant block of dimension 1 therefore has
```
D<=216+24+28+1=269.
```
The two-state reductions are about actual orientation/acceptance, not rank inferred from a random numerical sample.

## 3. Apply to a minimal rooted obstruction

Choose any inclusion-minimal rooted positive-slack tournament (T,z). If G_z is empty then S=0 by the source, impossible. Select an edge ab of G_z. If U-{a,b} contains a triangle, those three vertices together with z,a,b already witness S>=4 by the size-two fibre, hence |T|<=6 by minimality. Otherwise U-{a,b} is transitive. It has the unique increasing spine order; its actual incidences to z,a,b give the 8-letter word representation above. Every proper subsequence retains the root and core and deletes at least one vertex, so its slack is zero by minimality. Apply the triangular minor with D<=269 to obtain L<=268 and |T|=L+3<=271. Every positive instance contains an inclusion-minimal one, proving the theorem.

This gives a provable fixed search horizon; the 8^268 worst-case word bank is NOT practical. The next reduction should compute the smaller actual Hankel rank or exploit the local component skeleton to bound the number of distinct live states, rather than use an unverified finite guess.

## Connection contract

The rank proof retains each named deleted interval, like the archive's marked path-cover kernel, and distinguishes a finite-dimensional signed observer from its actual forbidden support. The peer's [surface seam exact image](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30) likewise discards coordinates only after proving literal incidence redundancy. Here the compressed endpoint states preserve every accepted assignment. No assumption about external source code or its proof kernel enters this argument.
