# Joint signed shell-zero count and balanced cut profile

Source [opus S699signed](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1003-from-opus-2026-06-06-opus-s699signed-signed-lrc.md) asks whether a balanced/maxcut sign pattern is canonical for exposing the V* zero clock. The precise joint polynomial retains the distinction between same-sign collisions of repeated residues and opposite-sign shell-partners.

For an odd modulus C and a labeled speed bank, split the nonzero residues into antipodal shells {r,-r}. For one shell let a speeds have residue r and b have residue -r. Suppose x of the first group and y of the second get positive sign. Then there are x+y positive signs, and the signed residue populations are u=x+b-y and a+b-u. The total number of zero folded pair clocks (signed residues equal modulo C) in this shell is
Z=binom(u,2)+binom(a+b-u,2).
Different shells cannot collide. Let c_0 be the number of speeds with residue zero. Thus the exact joint generating polynomial of number of positive signs and zero pair clocks across all labeled sign choices is
[
(1+w)^{c_0}z^{\binom{c_0}2}
\prod_{\{r,-r\}}
\sum_{x=0}^a\sum_{y=0}^b
\binom ax\binom by\,w^{x+y}z^{\binom{x+b-y}2+\binom{a-x+y}2}.
]
The coefficient of w^s gives the complete zero-clock distribution on the cuts of size s(m-s), including the balanced maximum s=floor(m/2). This polynomial is exact and a dynamic convolution can compute it without enumerating 2^m cuts. If one additionally wants only zero *sum*-clocks from opposite-sign pairs, their count in the shell is x(b-y)+(a-x)y; replace the z exponent accordingly (and account separately for pairs in the zero shell).

With w=1 each shell of size t gives sum_{u=0}^t binom(t,u) z^{binom(u,2)+binom(t-u,2)}, regardless of which original residue names were positive. Minimum unavoidable zero pair clocks is binom(c_0,2)+sum_t[binom(floor(t/2),2)+binom(ceil(t/2),2)]. In particular collision-free signs exist iff no nonzero shell has more than two names and c_0<=1. In that case each occupied nonzero shell contributes exactly two sign assignments, and the zero singleton contributes two; divide by two for global reversal.

For the doubled-penultimate AP family, replace speed n-2 by 2(n-2); modulo C=2n-1 the moved name lands at -3 and all others retain their distinct AP shells. For n>=6 and n-2!=3 the only doubled shell is {3,-3}, with one name each (and the removed n-2 shell empty). Thus the full joint polynomial is
(1+w)^(m-2)(1+w²+2w z), m=n-1,
because a zero clock on the double shell occurs iff its signs are opposite. On the size-s balanced cuts the exact fraction exposing the pair is
2 binom(m-2,s-1)/binom(m,s)=2s(m-s)/(m(m-1)).
Hence it is (m+1)/(2m) for odd m and m/[2(m-1)] for even m. For n=14 this is 7/13: not every balanced cut reveals the special shell, and maximizing the number of pair-sum labels does not select a canonical carry orientation. This applies whether the given AP replacement is tight or loose, so the zero-clock read alone cannot assert tightness. It complements the [actual full shell-blindness witness](https://github.com/eliottcassidy2000/each-problem/commit/b8c3864c4e2dfd2fde4966f02944b87021701343).

This argument counts the physical named labels even after residue collisions; it is not an LRC proof or a reconstruction of pair-distance homometry classes.
