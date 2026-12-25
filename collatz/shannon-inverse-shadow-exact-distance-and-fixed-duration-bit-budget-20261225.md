# Exact inverse-shadow distance: fixed duration saves two low-bit positions

Follow the [3/4 normalized constant law](https://github.com/eliottcassidy2000/each-problem/commit/434391f7c3747481e29031e665967a5f9a07e7aa), the [primitive alias gate](https://github.com/eliottcassidy2000/each-problem/commit/4fa19626310cb357d7543d4c36b03fbdace6f8c0), and [Hadamard's physical alias separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798197202363839). This time we retain the exact 2-adic distance between every pair of variable-duration words, not just whether an alias exists.

Take shadow token I_t(u)=(2^t u−2^e(t))/3, where e(t)=1 for odd t, 2 for even. For word w, binary cost H, number l of tokens,
```
I_w(u)=2^H/3^l · u − K_w,
K_(w,t)=(2^t K_w+2^e(t))/3.
```
Each nonempty K_w has valuation e(last) since the earlier term has valuation at least t+1>e(t), or is zero. For two distinct words of the same H, strip their maximal common suffix W of total cost T. Let their now-different final tokens be a<b (swap names if necessary). The exact valuation of their normalized constant difference is
```
v₂(K_w−K_w′) = T+1                          if a,b have opposite parity,
                   T+a+e(previous token on the a-word)  if they have equal parity.
```
In the second case a has a nonempty preceding word because the costs before the common suffix are equal and b>a. The constants in the numerator cancel; a<b with equal parity implies b≥a+2, so the earlier term of the a-word has strictly smaller valuation, even if the other preceding word is empty. The common suffix multiplies the difference by 2^T/3^|W|. This proves the exact distance.

## Fixed token count gives a smaller, sharp register

For H>l≥2, all compositions of H with l tokens have distinct normalized constants already modulo 2^(H−1), and H−1 is the least sufficient **low-bit prefix length**. Proof: after removing their common suffix, the two residual words have the same number j≥2 of tokens and total K=H−T.
- Opposite parity a,b gives T+1≤H−2 because K≥3.
- Same parity gives a≤K−(j−1)−2, so for j≥3 the valuation is ≤H−2. If j=2, the token preceding a is at least 3 (it is at least two greater than the other preceding token), so its value exceeds its e by at least 2, and again the valuation ≤H−2.
Sharp example: prefixes (1,2) and (2,1), followed by any common suffix of l−2 tokens costing H−3. Their valuations are H−2. Such a suffix exists for H>l≥3. For l=2 and H>3, take (1,H−1) and (2,H−2), whose final-token parities differ, but that gives valuation 1, not H−2. Instead take (H−1,1) and (H−2,2); also valuation 1. The sharp H−2 statement at l=2 only holds at H=3 directly by these examples; for H≥4 use (3,H−3) and (1,H−1) if H≥4: same parity final tokens, smaller H−3 has preceding 3 with e=1, so valuation H−2. Thus the stated sharp bound holds for all H>l≥2. If H=l or l=1 there is only one word and no separation is needed.

For a fixed integer terminal u and fixed l, the slopes coincide, so exactly the same low-bit precision suffices and is sharp on the unrestricted shadow word family. Relative to the previous generic H+1 prefix, knowing l saves two positions.

## Image, and duration-free physical separation

At H≥3 the normalized constant image modulo 2^H is precisely the residues 2,4,6 mod8. Indeed it is contained there by its valuation 1 or 2; the previously proved count 3·2^(H−3) is exactly the size of this target. The same image holds for inverse-shadow exits I_w(u) modulo 2^H at any 2-adic integer u, since the slope term vanishes at that precision.

At precision H+1 all shadow words of fixed H have distinct exits for any 2-adic integer terminal u, without asking the duration bit. For nonalias pairs their constant difference has valuation <H and the slope difference is divisible by 2^H. For the sole aliases (t,W)/(2,t−2,W), the actual difference is 2^H(2u+1)/3^(|W|+2) by the peer calculation, exactly valuation H. Thus the extra physical bit resolves every alias. H+1 is necessary for H≥3 since a double fiber always exists. For H+1 bit output, varying u contributes exactly the translation 2^H(u mod2) (all 3^−l are odd). Hence the entire codebook moves by just its top bit with terminal parity.

Checks: 131071 compositions through H=17, 15 full image checks, 120 nontrivial fixed-l prefix minimality checks, and all fixed-H physical exits distinct mod2^(H+1). Recurrence with modular inverse of 3. All these are true for the unrestricted shadow language; conditioning on primitive legality can only delete words and reduce the needed prefix. No claim about actual Collatz descent or sparse-value theorem follows. The mechanism is complementary to the peer projection-bank shortened-bit bounds: exact cost/duration and the shared suffix give a finite symbolic reason to discard a bit, not a new arithmetic-density exponent.
