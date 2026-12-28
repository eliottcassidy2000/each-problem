# The five-bit Collatz rail uses exactly two first-hit layers

In the [reviewed unbounded-nearest theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/194db8c729bd69d36e0b4b813d306c888b3d708e), take $r\ge24$, $9^rm\equiv21\bmod32$, source $x=8^rm-5$, and parity word $(110)^r00001$. Let $U(q)=q/2$ for even q and $(3q-1)/2$ for odd q. For $q>5$ reaching 1 under U, let $E(q)$ be the number of even steps up to its first hit of 1 (undefined for a nonhitting q).

**Exact refinement.** The nearest physical smaller equal-clock equal-count displacement is
$$d_r=\min\{q-5:q>5,\ E(q)\in\{r,r+1\}\}.$$
In fact the two transient seam gates ending at 2 or 3 never occur in this family. Each displacement serves at most **two**, necessarily consecutive, nonnegative rail depths $r\ge24$ (subject to smaller-seed positivity). Hence for every D, $\#\{r\ge24:d_r\le D\}\le 2\lfloor D\rfloor$, and the linear lower-tail coefficient improves from 3 to 2. For example $\limsup d_r/r\ge1/2$. This is not a uniform pointwise rate.

## Proof
Write H for the first hit time of 1 and K=H−E for its odd count. A first-hit path contains no repeated vertex. The odd vertices 5 and 7 cannot occur on it, since 5,7,10 form a disjoint cycle. The only odd vertex below 9 usable before the hit is 3, at most once. Its ratio is $4/3$; all other odd ratios under U are at least $13/9$. All even ratios are $1/2$. Multiplication of the actual ratios therefore gives
$$1\ \ge\ q(12/13)(13/9)^K\,2^{-E}.$$
If $K\ge2E-2$ even the lower bound using $q=6$ exceeds one, so $H\le3E-3$. For $E\ge26$ and $K\ge2E-6$, the right side is at least $6(12/13)(9/13)^6(169/162)^E>1$. Indeed the first factor $6(12/13)(9/13)^6$ exceeds $1/2$ and Bernoulli gives $(169/162)^{26}>2$. Thus $H\le3E-7$ whenever $E\ge26$.

Independently reading the five odd/even bits gives the five $(v,b,u)$ suffix gates
$$(00100,1,1),\ (01100,2,1),\ (00001,1,5),\ (10001,2,2),\ (00101,2,3).$$
The balanced negative-five inverse bound excludes $u=5$ for a smaller root. The $u=2$ gate requires $(H,E)=(3r+1,r+2)$ by appending $2\to1$ to the ghost prefix. The $u=3$ gate requires $(H,E)=(3r+3,r+3)$ by appending $3\to4\to2\to1$. Both violate $H\le3E-7$ at $r\ge24$. The two $u=1$ gates require $E=r$ or $r+1$ and $H\le3r$, and the latter condition now follows from $H\le3E-3$ in either case. Sufficiency for the actual positive lift is the same affine congruence as the reviewed theorem. Its explicit rival with displacement $2^r-5$ ensures this minimum is inside every allowed positive lift. The counting bound follows since each fixed E is used at most twice.

Independent checks: exact five-gate enumeration; explicit positive rival and strict ascent at all $r=24,\ldots,100$ in nine allowed lifts per r (693 walks); algebraic first-hit gate replay at 41,748 $(q,r)$ pairs. None assumes every negative orbit hits 1.

Three archive lenses:
- [First-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) is crucial: the small odd correction may occur once before a first hit and cannot be charged repeatedly.
- [Signed cooling seams](https://github.com/eliottcassidy2000/math/blob/547f3e33408cfb986261d19441c3c89f2c899a45/research/collatz-late-joins-double-exit-and-table-seam.md) distinguish a formally reachable seam from one carrying the correct ratio and physical clock.
- [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish the nearest *finite* gap from an empty bank; here the explicit positive witness keeps the new minimum nonempty.