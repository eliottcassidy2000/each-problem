# Near-minimum phase strip: combine the nine-high certificate with forced-pair pricing

[Euler's strict near-minimum strip result](https://github.com/eliottcassidy2000/each-problem/commit/92df240e8af9de8a69a2dd5766b94b5a23745c2d) certifies nine high octaves in every 48-window whose actual start lies in [μ,1.0115 μ]; [our seven-high all-window certificate](https://github.com/eliottcassidy2000/each-problem/commit/07768cfecf2875a9c668a786f10b9eda5c9e5d2d) only needs seven elsewhere. This can improve the necessary global minimum **μ<1.244843·2^71** despite the caveat that the phase strip also contains some high-octave sites. No first-candidate exclusion or all-low-start eight-high result.

Normalize over all N=3h odd vertices of the first equal-clock 012 candidate. Let H be high fraction, h0=7/48, and let S be the fraction of vertices with fractional log phase f in [0,s], s=log₂(1.0115). Let H_S count high vertices in that same strip, divided by N. The exact rational grid visits every reduced h-point three times, up to phase error δ<2.386×10^-11, so S≥s−2δ−2/h>.0164 (s≈.0164963). Every low vertex of this strip has actual x≤1.0115μ and therefore its 48-window contains ≥9 highs. Every other window contains ≥7. Summing circular windows gives
    H≥h0+(S−H_S)/24.
This deliberately does not assume every vertex in the phase strip is a low octave.

Use the [forced-pair valuation penalty](https://github.com/eliottcassidy2000/each-problem/commit/37d8e438573c20a1636019239ede74323b24d2c4): high endpoint with phase ≥β+10^-9 (β=log₂3−1) pairs with its distinct high predecessor; pair price is at least c(f)=(5/4)2^(−f), and an unpaired high price is at least (1/3)2^(−10^-9)>1/3−10^-9. Let λ=(5/16)2^(h0/2)≈.3287003, the marginal per-high price of the optimum rearrangement at H=h0. Put σ(f)=max(0,2λ−c(f)). Each pair pays ≥2λ−σ(f); each single pays ≥λ. Since σ≥0 we may deduct its total over *all* phase sites to lower-bound the aggregate. Its exact-grid mean differs by <10^-8 from its integral, which is 2λ(h0/2)−g(h0), where g(h0)=(5/8)(2^(h0/2)−1)/ln2≈.04674424. (The support of σ is [1−h0/2,1]; integrate explicitly.) Thus loss ≥g(h0)+λ(H−h0)−10^-8.

Now every high in the near-zero phase strip pays an extra premium, enough to neutralize the possible loss of the extra window condition. If it is unpaired, its price ≥(1/2)2^(−s)>.49, exceeding λ+λ/24. If paired, it is necessarily the predecessor of its cheap endpoint. That endpoint has phase f+β+ε≤s+β+10^-20, hence its pair price ≥(5/4)2^(−s−β−10^-20)>.82, exceeding 2λ+λ/24. Such pairs are disjoint and contain at most one strip vertex. Accordingly every high in the strip contributes ≥λ/24 in excess of the above baseline, with no double charging. Therefore
  loss ≥g(h0)+λ(H−h0)+(λ/24)H_S−10^-8
       ≥g(h0)+(λ/24)S−10^-8.
Using S>.0164, the prior unpenalized mean ≤.72135, and required mean >.54174 μ/M, we obtain
  μ/M < [.72135−.0467442397004798−.3287003189779029·.0164/24+10^-8]/.54174
       <1.244843.
(The displayed decimal lower bounds can be verified by the same rational ln2 bracket and Taylor expansion as previous forced-pair proofs.)

The improvement comes from a common marked population and a compensated dual price, not treating phase near zero as automatically low. Enlarging the physical near-minimum region further would improve this estimate; symbolic phase data still cannot replace the physical descent bank.
