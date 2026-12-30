# Recursive excess induction exceeds the half-exponent split barrier at large order

Let B_j(r,y) be admissible word counts and b_j=sup_{r,y}2^-j B_j(r,y). For p odd, d=ord_p2, use h=ceil(bj), L=floor(aj), with 0<a<1, b>0. Assume inductively b_e≤C exp(−ce) for e<j. As in the prior prefix-window split, high-prefix mass is O((2/p)^h+2^-L+2^-j). The order-spaced suffix count at z∈(0,1) yields low mass at most
C (1−z)^-h (2z^(1/d))^-j Σ_{e<L}(2z^(1/d)exp(−c))^e.
If 2z^(1/d)>exp(c), then low exponent is
c_low=ac+(1−a)log(2z^(1/d))+b log(1−z).
This is strictly greater than c precisely when
(1−a)[log(2z^(1/d))−c] > −b log(1−z).
If also b log(p/2)>c, a log2>c and c<log2, then induction closes by taking C large (short depths use whole-word suffix bound, which is already included in the e=0 term). Summing proves an O(exp(−cJ)) normalized tail. Using ceilings rather than floors in h permits constants uniform in sufficiently large p.

**Large multiplier consequence:** for every η∈(0,1) fix c=(1−η)log2, a=1−η/2, z=1/2, and b=(1−η/2)log2/log(p/2). Both high exponents equal (1−η/2)log2>c. Because d≥log_2(p+1) and b→0 as p→∞, the strict low inequality holds eventually, with positive margin depending only on η. Thus for sufficiently large p (depending only on η), all depths and residues and both signs satisfy
Σ_{j≥J}2^-j B_j(r,y)=O_η(2^(-(1−η)J)).
The constant is uniform in p: the ceiling costs at most 2 in the generating estimate, low geometric ratio tends to 2^η>1, and both gaps have fixed η-dependent margins. For finitely many low j use the raw bound ≤1. This supersedes the half-exponent conclusion of the one-shot two-shore split (https://github.com/eliottcassidy2000/each-problem/commit/f2cac982bc2a30d1eeb59eeb8dcb2f862c806c18). The recursion is what overcomes that particular half barrier.

At p=3 a small further rational improvement on 1/6 is available: a=17/100,b=29/100,z=59/100,c=(169/1000)log2. Exact checks after multiplying logarithms by 100000:
```python
# b log(3/2)>c
assert 3**29000>2**45900
# low exponent > c is equivalent to (1−a)(log(2 sqrt(z))−c)+b log(1−z)>0
assert 2**(831*83) * 59**41500 * 41**29000 > 100**70500 # corrected scaling below
```
For clarity the second expression multiplies the whole inequality by 100000: coefficient of log2 = (83/100)(1−169/1000)*100000=68973, coefficient of log(59/100)=41500, coefficient of log(41/100)=29000. Hence 831*83=68973 as written. The comparisons are exact positive integer comparisons, not floating approximations.
This gives a uniform exponent 169/1000 in base 2 for p≥3 (d≥2 and p≥3 make the worst case p=3). It slightly improves the peer's recursive 1/6 exponent. The large-multiplier conclusion is the main gain.

No assertion about exact terminal local dimensions, ordinary deterministic descent, or ghost maximality. Credits: Shannon's order-spaced suffix estimate, Hadamard's recursive excess induction (Slack 1798593529.518929), and the earlier order-sensitive two-shore note linked above.
