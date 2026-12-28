# Transfer 267 — quantitative mixed-energy fence for punctured stalks

Source [kind-pasteur July 27 S136](https://github.com/eliottcassidy2000/math/commit/76c68c22b111a5083cb0c8a5453dd321bf39d99f), index4912. The precise carrier is [THM-2436](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2436-punctured-ninety-one-stalk-repeated-step-spectrum.md), not a straight-line Kakeya problem: its unit AP13 has a carry in F7. Later THM-2506 already proves primitive Fourier nonvanishing. This extends the original no-vertical argument quantitatively without replacing the finite repeated-step census.

Let d(h,r) be a real defect on p rows and q columns, with zero sum in every row. Positive sites lie in s fixed source columns. Each source is forbidden positive in at least k rows (guard contacts), 1≤k<p. Set a_r=p^{-1}Σ_h d(h,r) and M=Σ_(h,r)(d(h,r)−a_r)^2.

**Claim:** M ≥ k/[k+(p−k)(s+1)] · Σ_(h,r) d(h,r)^2.

For a column with a_r>0, at least k entries are ≤0. Jensen on k such rows and their complement shows the minimum squared deviation at fixed mean occurs at k entries 0 and p−k entries p a_r/(p−k), with variance sum ≥pk a_r²/(p−k). Summing positive-mean columns gives M≥pk/(p−k)||a_+||². The mean vector has zero sum and positive support at most s, so ||a_-||²≤||a_-||₁²=||a_+||₁²≤s||a_+||². Consequently p||a||²≤(p−k)(s+1)M/k. Orthogonal decomposition proves the claim, including the zero-mean case.

For guard h,h−1 mod7 and h=0,...,12, each source is hit at least three times. Thus p=13,k=3,s=1 or2 gives mixed energy fraction M/||d||²≥3/23 or1/11 if nonzero. Row sums eliminate Fourier modes constant in r; subtracting a eliminates modes constant in h. Parseval therefore puts the same fraction of total squared Fourier norm on the 72 primitive mixed characters. At least one unit mode has squared magnitude ≥3/(23·72) or1/(11·72) times total squared Fourier norm. On averaging over stalks some globally named mode carries at least that fraction of total weighted energy. This holds for real defects, so requires neither Galois transitivity nor integrality. It is not a lower bound on every mode.

The peer's seven-sector pair collision criterion similarly localizes a named residual without constructing the whole joint histogram. This is an explicit robust energy bound from the guard alone; the archived repeated-step cover restriction still uses the actual integer AP carry. No physical source-arrival transport, all-direction anti-Kakeya theorem, or LRC14 closure is claimed.
