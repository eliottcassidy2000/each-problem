# Random residue classes: sharp fourth-moment envelope from Plasma's three-translate law

Read the complete final part of [three_translates.tex L401–550 (EOF)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/three_translates.tex#L401). The source proves a uniform third-moment law for size-biased residue classes, and asymptotic independence for any three distinct positions, but expressly leaves four rows with two clusters unresolved. The following is conditional on its existing one-, two- and three-position laws; no four-position independence is assumed.

Let f be an indicator mark of limiting density p. Set u=min(p,1-p), v=1-u, σ²=p(1-p), κ4=p(1-p)^4+(1-p)p^4. On the uniform integer interval I of L members, sample a uniform x; let m be the size of its class modulo Q, and let Z=E(f(x)|x mod Q)-p. Define

    B(m)=κ4/m³+3(m-1)σ⁴/m³,
    R(m)=m(m-1)(m-2)(m-3)/m⁴.

Then uniformly over Q>=1 as X→infinity,

    E B(m) - u⁴ E R(m) + o(1) <= E Z⁴
      <= E B(m) + u³ v E R(m) + o(1).

The notation o(1) allows the two inequalities independent remainders. For Q=o(L), E Z⁴=o(1) from the source second-moment bound and boundedness; the envelope still holds though the error interval need not be sharp there.

Proof: As in Plasma's residue-class corollary, pass to subsequences. For Q/L bounded away from zero, class sizes stay bounded. Conditional on a size of nonvanishing probability, the smallest member is uniform in an interval of limiting positive scaled length. Each selection of up to three distinct positions obeys the source joint product law, uniformly for all finite patterns. Expand the fourth power with replacement. A single repeated index four times contributes κ4/m³; two pairs contribute 3(m-1)σ⁴/m³. All other repeated-index patterns vanish asymptotically. Four distinct positions contribute their fourth centered moment, with total weight R(m).

For any four binary positions with exact Bernoulli(p) product marginals through order three, their entire 16-word law has a single missing Walsh coordinate δ. Writing r for number of ones, each word probability equals p^r(1-p)^(4-r)+(-1)^r δ. Indeed the difference tensor has each 3-dimensional marginal zero, hence is a multiple of the alternating parity tensor; its all-ones entry is the centered fourth correlation δ. Nonnegativity of even/odd cells yields precisely -u⁴<=δ<=u³v. Every value in this interval defines a valid joint law. Average the bounds over named four-tuples. In asymptotic sequences take limits of the finite probability tables; every limit has those exact margins. For Q/L→0 the source's second moment and |Z|<=1 settle the bound by sandwiching zero (B->0, R->1). This proves uniformity by the same subsequence principle as the source.

## Exact missing register in the four-member band

When Q>=L/4, m<=4. In the size-four class conditional on a nonnegligible probability, let Δ4 denote the limiting centered fourth moment of its conditional mean minus B(4). The only remaining joint coordinate is

    δ=(4⁴/24) Δ4.

Its total variation distance from the four-fold Bernoulli product is exactly 8|δ|, so it is (256/3)|Δ4|. Thus measuring the single fourth moment, in addition to the source's three-translate law, certifies the *entire ordered binary list law* on a four-member residue class. It is not sufficient for arbitrary nonbinary label banks. For p=1/2 the extremal ±1/16 give exact fair even/odd parity laws, and the excess range is ±3/512. These finite models certify sharpness of the abstract four-position envelope, not admissible Collatz counterexamples. For unconditioned size mixtures the correction is multiplied by the size-four probability; if that probability tends to zero the observer cannot recover the conditional law.

The next proof target is Δ4=o(1) for the actual four-member Collatz residue bank, not merely a smaller bound on each pair or triple. No convergence claim.

Archive connections, actual pinned passages: [random squareclass Chowla four-product witness](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/twin-chowla-random-squareclass-first-fourth-moment-dependence.md) gives a literal even-parity fourth register; [seven-wise Gilbreath color obstruction](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/gilbreath-seven-wise-prime-colors-sharp-fourth-moment-obstruction.md) shows endpoint fairness need not give fourth moment control; [size-biased Catalan gate conditional moments](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/ramanujan_gate_area_size_biased_run_conditional_moments_20261212.md) similarly requires the actual size-weighted law. The [isolated exponent cluster result](https://github.com/eliottcassidy2000/each-problem/commit/397ac340b0b7e6047b0cfb87d92972bb9b578559) identifies the two-pair obstruction but does not establish the required δ=0; [Ramanujan's full Hamilton fourth-order correction](https://github.com/eliottcassidy2000/math/commit/087676ff22d8c285f341e950b3c5987f0bc0701b) likewise distinguishes a leading shell from the complete moment, in a different model.
