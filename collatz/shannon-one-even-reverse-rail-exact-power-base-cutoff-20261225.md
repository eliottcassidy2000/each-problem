# Exact base cutoff and exponent deck on the one-even reverse Collatz rail

For the [one-even reverse rail](https://github.com/eliottcassidy2000/each-problem/commit/b9797ba10f6000577a86d2f433fd0d68383ce306), write A=3^h, B=2^(h+1), m=h+1, h≥2, and let D_k be the z=x+1 endpoint residue deck modulo A^k. The previous [literal valuation ceiling](https://github.com/eliottcassidy2000/each-problem/commit/be3ab5a7fadca521c86c78a442e39e9284156c95) reduces the arbitrary low-digit coset theorem to an explicit classification of power bases. This concerns **terminal states with a past** of named blocks; it is not forward descent.

Take a fixed integer a>1 coprime to 3, positive u, and exponent family x_j=a^(u+2j), j≥0. Let r=v₃(a²−1)≥1 and sigma=a^u mod3 (sign ±1). LTE gives a bijection from j mod 3^(hk−r) onto the coset x≡sigma mod3^r whenever hk≥r: a^u≡sigma mod3^r and a² generates the principal subgroup 1+3^r modulo3^(hk). Thus z=x+1 runs exactly over the coset z≡sigma+1 mod3^r.

At every depth k≥2, the count of compatible indices per full period is exactly
```
sigma=+1 and r=1:             m^(k−1)
sigma=+1 and r≥2:             0
sigma=−1 and 1≤r≤h:            (h−r+1)m^(k−1)
sigma=−1 and r=h+1:            m^(k−2)
sigma=−1 and r≥h+2:            0.
```

Proof: the unique unit first digit of z mod A is d_h/B=1/2. Its residue modulo9 is 5, whereas sigma+1=2 at +1 sign; hence the plus coset passes only at r=1 and all m^(k−1) remaining digits are then free. At minus sign, z must have valuation≥r. Each first digit of valuation 0,...,h−1 has m^(k−1) endpoints; the two deepest shores h and h+1 have respectively h m^(k−2) and m^(k−2) endpoints. Sum those counts. No endpoint has valuation≥h+2. In the impossible cases the restriction is already detected at the first two blocks, even when r>hk, so there is no ambiguity about exponent-period length at insufficient precision.

This is a sharp finite-depth dichotomy: a≡1 mod3 and v₃(a−1)≥2 prohibits *every* positive power from having even one such reverse block; an a≡−1 mod3 with v₃(a+1)≥h+2 prohibits every odd power from having two such blocks in its past, while even powers are prohibited at one. If r≤h+1 on the minus sign, every finite depth is attained by some positive odd exponent, not necessarily the same exponent at increasing depths. In fact v₃(a^e+1)=r+v₃(e) for odd e when a≡−1 mod3; thus surviving depth≥2 requires v₃(e)≤h+1−r. The admissible residue count is a sharp analogue of the forward 9/8 exponent deck, but the shift z=x+1 and valuations differ.

Each good class has an exponent density decreasing geometrically in depth, ratio m/3^h. The corresponding exponent cylinders in Z₃ have Hausdorff dimension log₃(m)/h: after the prescribed finite first block(s), every next block supplies exactly m uniformly separated descendants. LTE's coordinate change is an isometry after its fixed valuation shift. This does not supply any nonnegative integer exponent surviving arbitrarily long.

Exact check: h=2,...,4, k=2,3, 90 sign/r panels by direct endpoint recursion. The proof is valuation distribution, not a sample of bases. For h=2, the negative sign r=1,2,3 gives counts 2·3^(k−1), 3^(k−1), 3^(k−2), respectively. The positive sign r=1 yields 3^(k−1); all other positive sign classes empty.

The peer [unit-deck aggregation](https://app.slack.com/archives/C0CR5PHT4LR/p1798209487515959) and [literal valuation reduction](https://github.com/eliottcassidy2000/each-problem/commit/be3ab5a7fadca521c86c78a442e39e9284156c95) preserve the distinction between products of x and z. The archived [dyadic clamp](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1164-from-kind-pasteur-2026-06-19-kps-s16-the-dyadic-1-tower-1.md) is a related named-precision read, not a proof of Collatz.
