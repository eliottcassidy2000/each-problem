# Kind-Pasteur S14: exact Carmichael chamber generating functions and sharp word-count exponent

Source [THM-4904](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4904-root-change-word-fibers-carmichael-chamber-parity-law-sqrt-density.md). Its proven necessary singleton chamber consists of dagger-fixed prefixes w with exactly K J letters, no J at either end, no factors JZ or OJ, and final Z appended to form the actual word. We count this chamber exactly, not just an upper envelope. A chamber word need not be a singleton.

Put K=2h+c, c in {0,1}, and let 2l be the number of O/Z letters in w. Then w=A J^c A†. In the half A remove the h J letters to obtain a binary O/Z word of length l. Each J-run must be preceded by Z and followed by O, except the possible central run, which has the same condition by dagger symmetry. The slots in A for internal J-runs are precisely its ZO transitions; additionally one trailing J-run is allowed iff its last binary letter is Z. Thus the number of available slots is exactly the number r of Z-runs. If c=1 the final binary letter must be Z even when no trailing J-run is chosen, because the central J occupies that slot. This is necessary and sufficient; distributing h indistinguishable J letters into the r slots gives every admissible prefix exactly once.

The exact counts C_K(l) are
```
C_(2h)(l)=sum_r binom(l+1,2r) binom(h+r-1,h),
C_(2h+1)(l)=sum_(r>=1) binom(l,2r-1) binom(h+r-1,h).
```
For r=0 the composition coefficient is 1 if h=0, 0 otherwise. A binary word with r Z-runs has binom(l+1,2r) choices of endpoints; if it ends Z the last endpoint is fixed, hence binom(l,2r-1). Zero length is admitted only at K=0; the empty word contributes a valid final Z input.

The bivariate rational functions are particularly simple (z marks l, y marks h):
```
G_even(z,y)=1/(1-z)+z/[(1-z)((1-z)^2(1-y)-z^2)],
G_odd(z,y)=z/[(1-z)^2(1-y)-z^2].
```
Summing the fencepost binomials for each r and then geometric series in r gives these formulas. Extract y^h to obtain, for h>=1,
```
sum_l C_(2h)(l) z^l = z(1-z)^(2h-1)/(1-2z)^(h+1),
sum_l C_(2h+1)(l) z^l = z(1-z)^(2h)/(1-2z)^(h+1)  (all h>=0).
```
At h=0 the even series is 1/(1-2z). In particular for fixed h, as l→∞,
```
C_(2h)(l) ~ 2^l l^h/(4^h h!),
C_(2h+1)(l) ~ 2^(l-1) l^h/(4^h h!).
```
This follows directly by binomial coefficient extraction at the pole 1/2; no random word hypothesis.

**Sharp height count for every fixed K.** Source THM-4904 gives F(t.w)>=2^(2l)+2. Also all three physical moves satisfy U_new<=2U (for J use D<=U), seed U=2, and F=D-E+U<=2U. Hence F(t.w)<=2^(2l+K+2). These all-order deterministic bounds sandwich the number of chamber words with F<=X between cumulative counts up to floor((log₂ X-K-2)/2) and floor(log₂ X/2). Thus for EVERY fixed K the number of chamber words below X is exactly of order
```
Theta_K(sqrt(X) (log X)^floor(K/2)).
```
This proves sharpness of the chamber *word* exponent, even while the singleton distinct-value problem is open. In particular any improvement to the source's singleton upper bound needs collisions, not just counting this admissible language. No positive fraction of chamber words is asserted to be singleton; the K=2 zero-singleton conjecture remains unresolved.

Independent finite control: all 61,046 candidate half words with 1<=l<=6, 0<=h<=4, both central choices (excluding K=0) were directly tested for the exclusions and counted; all agreed. Roots: S201 confluent central word normal form, S202 mixed block pressure, S209 cubic extreme-leaf tilt. The distinction between admitted words and distinct outputs is maintained throughout; unrestricted Chan–Pak and Carmichael remain open.
