# Quantitative smoothing of the binary word numerator with correlated noise

Source read: [Plasma, prescribed histories, fixed-duration numerator and smoothing proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3685-L3815). Its word is uniform at fixed weight (possibly with a pinned first one), and its other summand independent. The extension below permits an arbitrary word law, a varying weight and sublinear dependence. We use a fresh stretch **before** each output block rather than assuming the full prefix count is hypergeometric.

All entropies, logarithms and divergences are in bits. Let W be a binary word of length d, ordered low bit first, with ones at i₁<…<i_M (indices start at zero). Put

    P(W)=Σ_{r=1}^M 2^{i_r} 3^{M−r}   (mod 2^d).

Let D be a residue mod 2^d on the same probability space, Z arbitrary finite side information, v∈[η,1−η] for fixed η>0, α=H₂(v). Set

    Δ = E KL( Law(W | D,Z) || Bern(v)^⊗d )
      = KL( Law(W) || Bern(v)^⊗d ) + I(W;D,Z).

**Theorem.** For either sign,

    H(D±P(W) | Z) ≥ αd + (1−α)H(D|Z)
                      − O_η( d / √log(2+d/(1+Δ)) ).

In particular Δ=o(d) suffices. For a uniform word on the fixed-weight m slice with v=m/d in the stated interval the marginal deficit is O_η(log d) by Stirling, even with the initial bit pinned to one. Any conditioning on a subset costing another o(d) bits of slice entropy also works, provided the dependence cost remains o(d). The denominator gives a quantitative version even in the original independent case. The opposite extreme D=−P(W) with uniform unconstrained W collapses the plus sum to zero: independence cannot simply be omitted without a replacement.

## 1. The independent multiplier estimate

For b fresh Bernoulli(v) bits at positions starting from zero use the normalized numerator V=Σ 2^{i_r}3^{−r} mod 2^b. Let U be arbitrary and C uniform on the powers of 3 modulo 2^b, all independent. The fixed-block estimate in the linked proof is

    H(V+CU | C) ≥ αb+(1−α)H(U)−O_η(√b+log(b+2)).          (1)

For clarity, low i bits of V encode the initial i letters bijectively by odd coefficients. The information I_V(i) of the sampled prefix is thus a sum of independent terms of mean α with uniformly bounded variance; the expected maximum deviation from αi is O_η(√b) by the martingale maximal inequality. Define I_U similarly. Comparing with an independent copy and sorting by the two-adic order i of the U difference bounds the C-averaged collision mass at a given sampled pair by

    4 Σ_{i=0}^b 2^{−(b−i)−I_V(i)−I_U(i)}.

Indeed the multiplier projects uniformly to at least 2^k/4 residues at every precision k≥1 (successive squaring of 3), while both low i prefixes must agree. The term i=b handles exact equality. The maximum over i of I_U(b)−I_U(i)−(b−i) has mean O(log(b+2)) by the 2^{b−i} possible continuations and a union bound. Now apply Jensen to minus the log of the mass, use b−i+αi+I_U(i)≥αb+(1−α)(b−i+I_U(i)), and pay log(b+1) for the sum. This proves (1).

## 2. Refreshing a block without global prefix uniformity

First treat the normalized sum Y=V_d(W)+U where V_d uses 3^{−r} as above. Allow arbitrary dependence between W,U and side data S. Write Δ′=E KL(Law(W | U,S) || Bern(v)^⊗d). Choose integers 1≤b≤a and partition output bits into consecutive b-blocks ignoring starts t<a and the final incomplete block. For a retained block at t, condition on

    Z_t=(S,U_{<t}, W_{<t}).

These data determine the earlier output bits, so this extra conditioning gives a lower bound by the entropy chain rule. Subtract the known low contribution including its carry and multiply by 3^{J_t}, where J_t counts ones before t. The block now reads

    V_b(W_{[t,t+b)}) + 3^{J_t} U_{[t,t+b)}   (mod 2^b).

For this one calculation keep (S,U,W_{<t−a}) at its actual joint law and replace the next a+b letters by fresh independent Bernoulli(v) bits. No global joint resampling is needed. The KL divergence of the actual local joint law from this proxy is

    e_t=Σ_{i=t−a}^{t+b−1} E KL(Law(W_i | U,S,W_{<i}) || Bern(v)).

Let τ_t be their total variation. Pinsker gives τ_t≪√e_t. Changing the block conditional entropy given Z_t costs at most bτ_t+h₂(τ_t)≤bτ_t+1, **independent of the size of Z_t**: decompose the two laws into a common part and two residuals and condition on this mixture flag. This comparison includes the conditioning prefix, which does change in the proxy.

In the proxy fix (S,U_{<t},W_{<t−a}). The noise block retains its conditional distribution, independent of the refreshed letters. At each refreshed prefix the multiplier is fixed. Upon averaging over these prefixes its exponent is a fixed shift of Bin(a,v). Its distance modulo any period L from uniform is O_η(L/√a): the binomial mass is unimodal with peak O_η(1/√a), so a one-step translate differs by that much in TV; average its translates by 0,…,L−1. The power-of-three period is ≤2^b. Thus the average conditional block entropy differs from the uniform-multiplier expression by O_η(b·2^b/√a). Use (1) with the conditional noise law. This gives a contribution of at least

    αb + (1−α)H(U_{[t,t+b)} | S,U_{<t},W_{<t−a})
       − O_η(√b+log(b+2)+b τ_t+b·2^b/√a).

## 3. Sum the price once

The noise entropies in this bound sum to at least H(U|S)−I(U;W|S)−(a+2b), since conditioning each term further on all of W can only decrease it. Here I(U;W|S)≤Δ′. Each letter occurs in ≤2+a/b refreshed windows, so Σe_t≤(2+a/b)Δ′. By Cauchy–Schwarz, Σbτ_t≪√(daΔ′). Total loss relative to αd+(1−α)H(U|S) is therefore at most a constant depending only on η times

    a+b+Δ′+d/√b+d·2^b/√a+√(daΔ′).

For L=d/(1+Δ′) large choose a=⌊L^{2/3}⌋ and b=⌊(log L)/6⌋. This gives O_η(d/√log(2+L)); for bounded L the theorem is trivial after enlarging the constant.

Finally set S=(Z,M), U=±3^{−M}D. Given S the output entropy for D±P equals that for the normalized sum. Conditioning costs at most log(d+1) noise entropy, while Δ′≤Δ+log(d+1). Removing M from the output conditioning cannot reduce entropy. The extra logarithm in Δ′ changes log(2+d/(1+Δ)) by at most a constant factor (split at Δ=√d), proving the assertion.

**Limit of the transfer.** A low-information observation of a fixed-weight word is covered. Requiring a rare inverse address or a long forced itinerary can cost linearly many bits. The lemma supplies no such deficit bound for genuine nonconverging orbits.
