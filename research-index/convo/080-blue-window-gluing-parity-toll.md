# Reflection-fixed window gluing and the exact global parity toll

Corpus passage 80, lines 40676–41108, coverage 35/93. Source discussion: explicit conditional abc bound for factorial–triangular, Wilson offset characters, marked incidence formulation of Chan–Pak, and the square/oblong reflection-fixed address dimensions. Extend the last construction to a genuinely local gluing test without computing any Hamilton path counts.

## Named reflection register
On a fixed forward Hamilton spine of N sites, the free bits are x_ij for j−i>=2. A contiguous window of length ell is reflection-fixed if its free bits satisfy x_ij=x_(2a+ell−1−j),(2a+ell−1−i) for window start a. This definition uses the literal reversal of the marked free-chord register. It is not a claim that independently chosen Hamilton presentations align in the unmarked class quotient.

Let 3<=ell<N, and require EVERY contiguous ell-window to be reflection-fixed. For distance d define the diagonal word w_i=x_(i,i+d), length N−d. The local condition says every length L=ell−d substring is a palindrome if d<ell. If L>=2 and there are at least two windows, composition of two consecutive palindrome reflections gives w_i=w_(i+2) for every applicable i. The consecutive pairs cover the whole word. If L is even, one palindrome equates opposite parities, so the word is constant; if L is odd, the 2-periodic word may have two independent values. Conversely these conditions imply every window palindrome. Diagonals d>=ell−1 are completely unrestricted (L<=1).

It follows that the local-fixed space has dimension
  D(N,ell) = ell−3 + floor((ell−3)/2) + (N−ell+1)(N−ell+2)/2.
Indeed the constrained d=2..ell−2 contribute one each plus one when L is odd; the others have lengths 1..N−ell+1.

## Exact extra reads to secure global reflection
The full N-reflection asks every diagonal word to be a palindrome. For a constant word automatic. For the odd-L alternating words, it is automatic iff N−d is odd, equivalently N−ell even; if N−ell odd the two parity values must agree. Each such word needs one independent comparison. For untouched diagonals of length t, precisely floor(t/2) mirror comparisons are independent. Thus the codimension of globally fixed boards within the local-fixed space is
  R(N,ell) = floor((N−ell+1)^2/4) + [N−ell odd] floor((ell−3)/2).
Here sum_(t=1)^m floor(t/2)=floor(m^2/4). The globally fixed fraction among locally fixed boards is exactly 2^(-R). The missing register has R independent binary comparisons; choosing mirror pairs on the long diagonals and one parity comparison on each affected short diagonal gives an exact basis.

This count is sharp even for adaptive binary linear reads: along the all-zero transcript, fewer than R reads leave a kernel of codimension <R, which cannot lie in the globally fixed subspace. This applies to actual pair comparisons (XOR reads) as a special case, not arbitrary nonlinear Boolean queries that may simply evaluate the whole predicate in one call.

In particular ell=N−1 gives R=floor((N−2)/2). Thus EVEN TWO overlapping blue windows of full size minus one do not suffice: at every larger size the missing marked information grows linearly. If N−ell is any fixed even number, the extra cost is bounded independent of N, because the visible periodic words have the right parity. If N−ell is fixed odd, it grows linearly. This makes the source's square/oblong tower genuinely different as a compatibility rule, not just a count.

Requiring all ell and all ell+1 windows (ell+1<N) forces all d<=ell−1 diagonals constant: for d<=ell−2 one of the two palindrome lengths is even, and d=ell−1 gives length two in the longer windows. The remaining diagonals length<=N−ell are unrestricted. Hence the joint space dimension is ell−2+(N−ell)(N−ell+1)/2 and only floor((N−ell)^2/4) extra comparisons are needed for global reflection. One extra window scale removes the parity-sensitive O(N) toll. At arbitrary window positions or lengths one may instead form a graph of the named equality pairs on each diagonal; its connected components are exactly the free bit coordinates, and adjoining global reflected pair edges reduces their count by the corresponding rank. This is a literal local gluing criterion.

## Exact replay
Exhaustively scanned every free-spine bit word for N=4..7 and every 3<=ell<N, testing local palindrome windows and global reflection. Local-fixed counts for N=4: 8; N=5:64,16; N=6:1024,128,64; N=7:32768,2048,512,128. Intersection counts respectively 4;16,8;64,32,16;512,128,128,32. All agree with the formulas. No path-count computation used.

Three lenses: [reflected residue fold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5448-L5455) keeps the two parity classes named; [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) distinguishes overlap compatibility from a true extension; [Mac Lane tournament comparisons](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md) motivates examining the relation between neighboring windows. Gauss's two-window wedge seam similarly needs a marked compatibility condition. The named proof does not descend automatically to arbitrary unmarked tournament classes or decide which Chan–Pak valuations occur. No unconditional factorial-triangular claim.
