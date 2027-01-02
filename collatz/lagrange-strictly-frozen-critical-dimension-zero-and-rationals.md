# Strictly frozen Collatz divergence has Hausdorff dimension zero and an exact rational test

Use the [inverse-pressure notation and bound](https://github.com/eliottcassidy2000/each-problem/blob/7085a63496359e50e0817b8e69587027ff48daab/collatz/lagrange-critical-pressure-entropy-dimension-and-freezing.md). Whenever $R(u)=u$ for some $0<u<z$, we have $R(z)=z$. In particular this applies to **every $z>31/20$**, including 2, and abstractly to all $z>z_c$. We show:

* $\dim_H D_z=0$, even though the [residual divergence result](https://github.com/eliottcassidy2000/each-problem/commit/eaea27fb1de51e6f38a210f6f4fe0b7fbf425cba) gives full packing dimension on units.
* For $y\in\mathbb Q\cap\mathbb Z_3$, critical divergence holds iff some finite legal inverse word from y reaches $-1$ (empty word allowed). Among **ordinary integers** and indeed among rationals of odd denominator, only $-1$ qualifies.

## Tilt away all words with appreciable E count

At length n a word with e E's and $n-e$ O's has critical weight $z^{-e}$. For any $\epsilon>0$, the total from $e\ge\epsilon n$ at y is at most
$$
(u/z)^{\epsilon n}u^{-n}\|L_u^n\|.
$$
This is uniformly summable since $R(u)=u$. Therefore each divergent y must admit words with $e<\epsilon n$ for infinitely many n. For $\epsilon<1/2$ there are at most $(n+1)\exp(nH_2(\epsilon))$ such words, with natural-log binary entropy. Each word is admissible only in one ternary cylinder of depth $n-e$, by the affine numerator congruence. The resulting limsup cover gives
$$\dim_H D_z\le H_2(\epsilon)/((1-\epsilon)\log3).$$
Let $\epsilon\downarrow0$. This is a level-set argument, not a countable enumeration of divergent addresses.

## Rational addresses

Reaching $-1$ suffices by the infinite all-O continuation of constant critical weight after entry. Conversely let the reduced denominator of y be d, prime to three. Along a legal path every subsequent state x has denominator dividing d, since division by 3 in O cancels by admissibility. If $-1$ is never reached, the ordinary magnitude $v=|x+1|$ stays at least $1/d$. O multiplies v by $2/3$; E sends it to $|2(x+1)-1|\le(2+d)v$. Hence
$$
1/d\le |y+1|(2+d)^e(2/3)^{n-e}.
$$
For all sufficiently large n this forces $e\ge\epsilon_d n$ with $\epsilon_d=\log(3/2)/(2\log(3(2+d)/2))$. The first bound gives convergence. For odd d, E cannot first reach $-1$ (its required input is $-1/2$), and O can arrive only from $-1$. For even d this caveat matters: $-1/2$ is divergent.

The proof uses strict separation from a smaller frozen tilt; it makes no endpoint assertion at $z_c$. No positive integer descent follows.
