# Transfer 1562 — ordered deletion deck recovers every single-core signature

Source: [Opus May29 S12](https://github.com/eliottcassidy2000/math/commit/142f030619ff8b5e7fd1b2bfea764928e168ecb6),
actual 1298/raw 1299. The archived projection-defect calculation records
all odd-cycle deletion losses and distinguishes exact and near kills.
The [later variable record](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/variables/projection-defect.md)
also separates residue size and rank. The following exact decoding and
retention laws apply to single-core signatures, not arbitrary tournament
deletion decks.

Use canonical words \(s=(s_0,\ldots,s_{m-1})\) with \(s_0=1,s_{m-1}=0\),
m>=2, and
\[
 r(s)=\sum_{i<j}s_i(1-s_j)w(j-i),\quad
 w(d)=2^{\max(d-2,0)}.
\]
This is the number of odd cycles in the tournament formed from an apex
over a transitive chain; all such cycles contain the apex.
Let \(D_i=r(s\setminus i)\), with remaining chain sites renumbered.
Thus D_i counts odd cycles surviving deletion of that chain site,
and the apex-deletion count is zero. The argument uses the ordered
deck of chain positions from the original transitive order.

## 1. Exact reconstruction

**The complete ordered vector \(D=(D_0,\ldots,D_{m-1})\) uniquely
determines the canonical word for every m>=2.** Reverse complement
reverses the deck. Consequently, a palindromic deck occurs precisely
when the word is self-reverse-complement.

For adjacent deletions i,i+1 the remaining words agree except at
position i, which retains respectively s_(i+1) and s_i.
Therefore the signed difference is
\[
 D_i-D_{i+1}=(s_{i+1}-s_i)(B-A),
\quad
 A=\sum_{p<i}s_pw(i-p),\quad
 B=\sum_{q>i+1}(1-s_q)w(q-i-1).
\]
The side lengths are L=i and R=m-i-2. A nonempty left side has
\(w(L)\le A\le2^{L-1}\) because of its pinned first 1, and a
nonempty right side has \(w(R)\le B\le2^{R-1}\) because of its
pinned last 0. Empty sides have sum zero. If the lengths differ
by at least two, the longer side wins strictly, regardless
of the hidden bits. The sign of the deck difference then reads
the transition \(s_{i+1}-s_i\), including a zero transition.

For m even, recover from both pinned ends toward the middle;
only one central edge may be unobservable, but its two vertices
have both already been recovered from opposite ends. For m odd,
m=2k+1 and k>=2, both central edges may be unobservable, leaving
only s_k. Determine that bit by testing the two known candidate
words against D_0 and D_(m-1). For the former deck coordinate
the side lengths after removing the first site are k−1 and k.
Changing s_k cannot alter D_0 only if the shorter left side is
all ones and the longer right side has only its pinned final
zero: the minimum longer weight equals the maximum shorter weight.
For the latter coordinate the analogous equality requires
the longer left side to have only its pinned initial one and
the shorter right side to be all zeros. These conditions
on s_1,...,s_(k-1) contradict each other. Thus one of the two
reads distinguishes the candidates. At m=2 there is a single word;
m=3 words 100 and 110 have decks (0,1,1) and (1,1,0).
The reverse-complement statements follow by symmetry and
injectivity.

For the H=63 examples the decks are
\[
\begin{array}{c|c}
1001100 &(5,18,18,16,16,12,12)\\
1100110 &(12,12,16,16,18,18,5)
\end{array}
\]
The unordered multisets agree, but the ordered decks distinguish
them. This preserves the physical deletion port rather than
recovering it from an unmarked statistic.

## 2. No interior chain deletion can nearly kill the signature

Every strict interior index \(0<i<m-1\) satisfies
\[
  \boxed{\ D_i\ge (r(s)+1)/3.\ }
\]
Every surviving endpoint pair is weighted at most twice its
shortened value: pairs on one side are unchanged, and a
crossing pair has distance reduced by one. If s_i=1, each
incident pair i→j in the old word maps injectively to the
surviving pair first1→j, whose shortened weight is at least
as much. For bit zero apply reverse complement. Hence r<=3D_i.

The inequality is strict. For bit1 and i>=2,m>=5, the mapped
pair to the final0 has shortened distance m−2>=3, while
its old distance from i is at most m−3. Its mapped weight
is strictly larger. For i=1, if s_2=0, the pair first1→s_2
has distance 2 before and 1 afterwards, so its cost is 1
rather than twice the shortened cost. If s_2=1, its pair
to the final0 is wholly on the right and unchanged (provided
m>=4). The short m=3,4 cases follow by direct evaluation.
Integer strictness gives the displayed bound.

It is sharp for \(s=11\,0^q\) with q>=1 deleting the second
one: \(r=3\,2^{q-1}-1\), \(D_i=2^{q-1}\).

The same map bounds the incident-pair-to-image weight ratio
by \(2^{-\max(i-2,0)}\), because the two distances are j−i
and j−1 and the first two weights tie. Thus
\[
 r\le (2+2^{-\max(i-2,0)})D_i \quad\text{if } s_i=1,
\]
and use m−1−i instead of i for a zero. This gives relative
retention tending to at least one-half at deep positions.
Consequently loss >2/3 is possible only at one of the two
chain endpoints or the apex, within this family.

## 3. Exact near-kill pattern at noncore endpoints

When the original canonical word contains at least two ones
and two zeros, the apex is the unique common cycle vertex:
there is an inversion from the first1 to a nonfinal0 and another
from a nonfirst1 to the final0, so no chain site belongs to all
cycles. Conversely one 1 or one 0 gives a second common vertex.

Under the unique-core assumption, deleting the first chain site
leaves exactly one cycle if and only if the canonical
remaining word is 10. Stripping leading zeros therefore forces
the original word to equal \(10^{m-3}10\). The analogous last
site case is its reverse complement. Directly,
\(r=3\,2^{m-4}+1\) at m>=4, so this yields arbitrarily high
loss fraction \(1-1/r\) while the chain site is not the core.
An interior site cannot produce that near-kill at large r.
This separates localized near-kill from arbitrary deletion loss.

## 4. Replay, relation to other work

Exhaust all 32,767 canonical words of lengths 2..16.
Count r by the linear recurrence
\(a_{j+1}=2a_j-s_{j-1}+s_j\), a_0=s_(-1)=0,
adding a_j when s_j=0. For every deletion recompute r.
The complete ordered decks have zero collisions at every
tested length, and every interior r<=3D_i-1 holds.
Independent proof audit passed all the reconstruction and
retention arguments.

This complements the [scalar density ceiling](https://github.com/eliottcassidy2000/each-problem/commit/d71f7c55e2948c43b1dccc342d42326971533f9e):
positive-density equal-r collisions necessarily lose data
which the marked ordered deck recovers. A peer's bounded
Hamming-collision argument provides a further restriction; it
is not needed for the decoder.

Three archive lenses:
[marked k-deletion deck swap rank](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-marked-k-deletion-deck-rank-and-two-deletion-recovery.md)
suggests comparing adjacent deletion positions;
[THM-3369 ordered-join orientation current](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3369-skew-deletion-response-and-ordered-join-orientation-current.md)
keeps skew information that a symmetric deck loses;
[complete prime-subsequence deletion deck obstruction](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/fermat_gilbreath_complete_one_prime_deletion_deck_20261213.md)
shows the opposite behavior for a different carrier. The
peer [prime singleton TT deletion threshold](https://github.com/eliottcassidy2000/each-problem/commit/ccf701039fcbdb988078db7adcaf4a5b0b9cd783)
is another named retention threshold, but not the same homology
or counting object. Neither a general tournament-deck reconstruction
nor a Gilbreath or Chan–Pak proof follows.
