# A polynomial height guard for Collatz tail-minimum bridges

The [first-crossing bridge theorem](https://github.com/eliottcassidy2000/each-problem/commit/ba3443f07807b694ee0b354e8eb2f8f012b91e26) and Euler's height telescoping observation admit a wider range. In one nonrepeating trajectory let x<z be consecutive tail minima, h their shortcut time, k their odd count. Then the following bounds hold

* If x exceeds a fixed constant times (h+1) to a fixed power, the reversed bridge is a strict first multiplicative crossing.
* For the bridges satisfying the height guard, in every band [X,X+W] their inverse-power time charges are bounded by the log-height increase.
     
More precisely use the following uniform separation with constants c₀,A>0:
     
    |h log 2−k log 3| ≥ c₀ (h+1)^(-A)     (0≤k≤h, h≥1).
     
This is an immediate specialization of [Matveev's lower bound for real logarithmic forms](https://doi.org/10.1070/IM2000v064n06ABEH000314), with fixed positive rationals 2 and 3 and coefficient height at most h. It is nonzero by unique factorization; k=0 is trivial. No fitted exponent or numerical onset is needed.

## Real bridge and height ledger

All intermediate sites exceed z and every proper suffix slope is <1, as in the original argument. The full height ratio satisfies
     
    log(z/x) = k log 3−h log 2 + Σ_(odd sites u) log(1+1/(3u)),
    0≤the additive term≤h/(3x).
     
If x≥(h+1)^(A+1)/c₀, a negative multiplier log could not be rescued by the additive term. Thus the slope is positive in logarithmic coordinates and ≥c₀(h+1)^(-A), and the reversed word first crosses there. Summing log height increments on the named guarded bridges is bounded above by the total log increase of minima in the band: all omitted bridges also increase height. Hence
     
    Σ_guarded (h+1)^(-A) ≤ c₀^(-1) log(1+W/X).
     
In particular for X≥(L+1)^(A+1)/c₀, all bridges of length ≤L with both endpoints in the band number at most c₀^(-1)(L+1)^A log(1+W/X), even if long bridges intervene. This permits L=X^ε for any ε<1/(A+1), rather than a logarithmic cap. It does not bound the omitted time and applies to one orbit, not the union of admissible centers across all seeds.

## An exponential tail on the formal bank with a rotation factor

Let τ=log 2/log 3. A first-crossing word of length h has k=ceil(τh); the step that crosses is odd and the terminal multiplier is in (1,3/2]. A cyclic class has at most one rotation with every proper prefix below one: if two rotated words crossed first, the arcs between their starting positions would both have negative logarithmic sum, contradicting the positive full sum. Such a word cannot have a nontrivial rotational period either, since then a proper initial period would have positive sum. It follows that N_h≤binom(h,ceil(τh))/h. Therefore its fair mass is
     
    O(h^(-3/2) exp[−h (log 2−H(τ))]),
     
where H is the binary entropy with natural logs, by Stirling. The inverse 3-adic tariff per word is between 2/3 and 1 times its fair tariff, by the terminal multiplier bound. Both formal tails are exponentially summable with this polynomial factor. This prices even unbounded formal first crossings, but an actual long bridge need not satisfy the height guard and is not paid by this argument.

Three archive lenses: [Collatz affine return clocks](https://github.com/eliottcassidy2000/math/commit/4d15f00c7c8c4655d002ddc364b6aca8e6d4d6ed) distinguish actual word realization from an affine relation; [the singleton-three Pollock rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) uses arithmetic separation to price a physical family; [first-termination transport](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) motivates retaining the exact chronological crossing. Ordinary Collatz remains open.
