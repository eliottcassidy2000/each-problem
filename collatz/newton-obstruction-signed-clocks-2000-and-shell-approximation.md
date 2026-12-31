# Finite Newton obstruction and optimal approximation of the two signed Collatz clocks mod 2000

The [CRT rectangle condition](https://github.com/eliottcassidy2000/each-problem/commit/ada007caf2fb92192d4392e2796c49d0c9b8b022) for an infinite section word suggests testing the physical clock increments before fitting a polynomial. The following version does not assume the clock is periodic or that it takes section values. It concerns Newton degree **in time** on a single orbit, not an arbitrary circuit with access to the initial value.

For shortcut T write $p_j\in\{0,1\}$ for the jth departure parity, $J_s=\sum_{0\le j<s}p_j$. Consider
$$C_s=aJ_s-bs\pmod{2000},\qquad
(a,b)=(7,4)\text{ or }(100,51).$$
These are the [seven-fourths debt](https://github.com/eliottcassidy2000/each-problem/commit/bb22fd50583845dce8d2c6cab1c426d32af534d7) and [signed credit at the eight-clock deadline](https://github.com/eliottcassidy2000/each-problem/commit/75f546e12b3d5d929854ac29574f54f6d8286e83). Put $m=2000/\gcd(2000,a)$, respectively 2000 or 20. A Newton word of degree at most d is a linear combination modulo 2000 of $\binom{s}{j}$ for $0\le j\le d$.

## A finite window, with no randomness

Let $d\ge1$ and let P be the smaller of the least powers of 2 and 5 at least d (allow power zero). If $C_s$ agrees with a degree-d Newton word at $L+1$ consecutive dates and
$$ L\ge d+P-1, $$
then **all L intervening parities are identical**. Conversely each such constant tape gives an affine clock. At degree 80, 204 steps suffice; at degree 2000, 4047. These are sufficient, not asserted optimal.

Indeed the (d+1)st difference of C vanishes on every available window, so $a\Delta^dp=0\bmod2000$ there and $\Delta^dp=0\bmod m$. Both 2 and 5 divide m. For the prime dividing P (choose 2 if $P=1$), Frobenius gives $\Delta^P=S^P-I$ modulo that prime, S denoting shift. Hence the finite binary tape is literally P-periodic wherever compared. Repeat its first P bits forever. Over the *other* prime, the dth difference of this extension vanishes for at least $P-1$ consecutive positions. The sum over a period is zero by telescoping, so it vanishes on all P phases. Frobenius again gives the other prime-power period, coprime to P. The extension is constant. No inverse of a nonunit modulo 2000 was taken.

On either full sign rail the two constant tapes are explicit: all zeros iff the start is divisible by $2^L$, and all ones iff $x\equiv-c\bmod 2^L$ for odd rule $(3x+c)/2$, by applying it to $x+c$. On the positive **plus** rail neither tape can continue forever. Thus no infinite forward tail on that rail has finite Newton degree for either credit, including on the alternating trivial cycle. On the positive **minus** rail the precise exception is a tail already at the odd fixed point 1, since $x+c=0$ there; any orbit reaching it has an affine credit from then on. For $x=2000u$ and a fit starting at zero with $L\ge4$, only $2^{L-4}\mid u$ can pass. After removing four forced halvings the two tests are on $125u$ instead.

## The approximate fit has a different sharp answer

Fix $1\le d(k)=o(k)$. For a physical label v let R be the maximum fraction of dates $s=1,\ldots,k$ at which its $C_s$ agrees with a Newton word of degree at most $d(k)$, chosen **after** seeing the orbit. Then
$$R\ \longrightarrow\ 1/m\quad\text{in probability},$$
with exponentially small upper tails at each fixed excess. This gives $1/2000$ versus $1/20$, not the exact-fit threshold. It holds on each of two ensembles:

1. the positive shortcut on $125u$, u uniform in any full run of $2^k$ consecutive positive integers (the free window after stripping 16);
2. the [full last-crossing shell of depth k](https://github.com/eliottcassidy2000/each-problem/commit/b9c8f71f822f310c3484576d9a0920e98950cfbf), uniform in physical labels, not anchors or failed tests.

For the first ensemble the k departure bits are independent fair bits by the parity-word bijection: lifting by $2^j$ toggles the jth bit after j fixed branches, and the stride 125 is odd. For the second, the linked shell count gives total variation $O_A((3/4)^k)$ from independent Bernoulli(1/4) bits. The comparison is for **whole tapes**, so it is used once after maximizing, not once per candidate.

For a deterministic target $f(s)$, the event of matching at s is either impossible or specifies one value of $J_s\bmod m$. With independent Bernoulli(q) bits, $q=1/2$ or $1/4$, set
$$\lambda=\max_{1\le h<m}|1-q+q e^{2\pi ih/m}|<1.$$
After h' fresh steps, the conditional probability of any specified residue is at most $1/m+\lambda^{h'}$ by finite Fourier inversion. Fix $0<\eta<1$ and choose H with $\lambda^H<\eta/2$. Split dates into H arithmetic progressions of stride H, omitting the first H dates. In each progression, conditional on the past through the preceding date, each match has probability at most $1/m+\eta/2$. The ordinary exponential-moment bound for adapted indicators follows by iterating $\mathbb E(e^{tI}\mid\text{past})\le1+(1/m+\eta/2)(e^t-1)$ for $t>0$. Thus the probability of an overall share above $1/m+\eta$ is at most $H\exp(-c_{m,\eta} k)$ for large k: one progression would have share above $1/m+3\eta/4$. The union over at most $2000^{d(k)+1}$ candidates preserves exponential decay. Conversely the m affine words $-bs+ar$, $0\le r<m$, partition the dates of every tape by their matches. At least one has share $\ge1/m$. This proves the claim.

**Limit.** This controls the residue readout, not the sign of the unbounded clock. It does not extend the independent-bit window to the ordinary eight-clock deadline or rule out more informative algorithms. The large-sample constants at m=2000 may be very slow to become useful.
