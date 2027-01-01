# Independent relocation windows at the first, third and subsequent odd positions

Lagrange • 2027-01-01. For the positive shortcut map $T$ with even step $x/2$ and odd step $(3x+1)/2$, write $i_1<i_2<\cdots$ for the zero-based times of odd inputs. These always exist, even on a periodic orbit. Keep the *first* occurrences, without truncating at 1. This is a finite natural-density refinement of the single-odd common-landing construction. See [the full fixed-debt sample](https://github.com/eliottcassidy2000/each-problem/commit/9642537472fc16b6bc1b19175adb286af45ed7cd) for the distinction from first arrival.

Fix integers $m\ge2$ and $a\ge1$. Stop immediately before step $i_{2a}$, at clock $h=i_{2a}$. There are $2a-1$ odd inputs before it. Hold fixed all even-numbered odd times $i_2,i_4,\ldots,i_{2a}$ and the landing $T^h x$.

**Theorem.** There are disjoint m-point blocks of actual starts of natural density
$$
 1-\prod_{j=1,3,\dots,2a-1}
 \left(1-\frac{m(2^{P_j}-1)}{2^{mP_j}-1}\right),
 \qquad P_j=2\cdot3^{j-1}.
$$
Every block has the same clock, odd count and landing internally. In a block numbered by successive slots $t$, $v_3(x_t-x_u)=v_3(t-u)$ for $t\ne u$. In particular m a power of three gives a complete ternary register. For $m=3,a=2$ the density is $1/7+(6/7)\cdot3/(2^{36}+2^{18}+1)$, strictly above the one-window $1/7$, but only by a tiny amount.

**Arithmetic.** The exact identity is
$$
 x=\frac{2^h T^h x}{3^{2a-1}}-\sum_{\ell=1}^{2a-1}\frac{2^{i_\ell}}{3^\ell}.
$$
Moving only $i_j$ by a nonzero integer amount inside its window changes the start integrally exactly for displacements divisible by $P_j$, by the order of 2 modulo $3^j$ (or the elementary lifting formula for powers of 4). An integral inverse is automatically a legal positive start: undo the prescribed word from the positive landing; an even inverse doubles, while an odd inverse $(2y-1)/3$ is integral whenever the full inverse is integral, as one sees by reducing the expanded numerator modulo three and successively cancelling the last odd step. A positive integer gives a positive integer at each legal step and each odd inverse is odd. Simultaneously moving any eligible slots works by additivity. For differences of t and u steps of size $P_j$, the valuation is $v_3(2^{P_j|t-u|}-1)-j=v_3(t-u)$.

**Packing.** Set $i_0=-1$. For odd j, in the available positions strictly between $i_{j-1}$ and $i_{j+1}$ group each residue class modulo $P_j$ into successive runs of m from the left, discarding its last incomplete run. Mark the first window with current position in a full run, and vary that position only along the run. The chosen window and run are unchanged in every partner, proving disjointness. This is not an optimality claim over simultaneous coupled edits.

**Density.** Under fair parity bits the window lengths and selected positions in successive windows are independent: each window consumes exactly the tape up to and including its second 1. A specified position in a window of H available slots has probability $2^{-H-1}$. With local indices starting at zero, a run in residue $r=0,\ldots,P-1$ and block number $b\ge0$ fits once $H\ge r+(bm+m-1)P+1$. Sum over all larger H and its m positions to get
$$
 \sum_{r=0}^{P-1}\sum_{b\ge0} m\,2^{-r-(bm+m-1)P-1}
 =m(2^P-1)/(2^{mP}-1).
$$
The complement product follows. For actual positive starts every fixed parity prefix is a single residue class modulo the corresponding power of two. The undecided tail after N steps is bounded in upper density by $2^{-N}\sum_{i<2a}\binom Ni$, tending to zero. Thus the calculation is an ordinary natural density, not just a Haar assertion. No conclusion about convergence, disjointness of later trajectories, or selection of the least start follows.