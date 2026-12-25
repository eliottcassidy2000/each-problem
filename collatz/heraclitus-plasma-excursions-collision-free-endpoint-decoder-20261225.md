# Large excursions: the terminal height decodes every selected start without an odd-count pigeonhole

2026-12-25. Actual contiguous source [excursions.tex L1–520](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/excursions.tex#L1-L520). The source constructs a common large-excursion time, approximate prescribed words, two high-entropy additive phase families and median carry coupling. It groups successful starts by final odd count to guarantee distinct endpoints. This loss is unnecessary, and the endpoint actually decodes the named input.

## Sharp shifted carry interval

For a shortcut word of length h with J odd departures and q=h−J even ones, let j_i count preceding odd steps at the i-th even departure. The source's exact identity is

    2^h(T^h(x)+1)/3^J = x+1 + R,
    R = Σ_(i=0)^(q−1) 2^i (2/3)^j_i.

If at least L initial steps are odd, then the sharp word-level envelope is
    (2^q−1)(2/3)^J ≤ R ≤ (2^q−1)(2/3)^L.
The minimum puts all even steps after all odd steps; the maximum places them immediately after the required L. If a final odd suffix of length v is prescribed, replace J in the lower bound by J−v. These bounds concern available words, not common interval realization of both extrema.

Suppose starts lie on a known lattice a+s u, contained in [A,B], and all words under consideration have q≤q_max and at least L initial odds. Set C=(2^q_max−1)(2/3)^L. If
    B+1+C < 3(A+1), and C<s,
then **all** terminal heights are distinct, even across distinct odd counts. Given terminal Y, the integer J is recovered as the unique nonnegative exponent with
    3^J(A+1) ≤ 2^h(Y+1) < 3^(J+1)(A+1).
Indeed the normalized endpoint belongs to [A+1,B+1+C], so these bands partition it without ambiguity. Then u=floor((2^h(Y+1)/3^J−a−1)/s) exactly, since the fractional carry is in [0,s). Recover original x=a+su. This is a lossless terminal height observer on the marked family; no assertion about generic Collatz inverse uniqueness or a bound on stopping time.

More generally, the minimum separation inside one fixed-J band is at least (3^J/2^h)(s−(R_max−R_min)), and across adjacent counts it is at least the lower-band multiplier times [3(A+1+R_min,next)−(B+1+R_max,current)]. Integer endpoints require no floating-point interpretation of the decoder.

## Consequence for both source excursion constructions

For whole octave x∈[2^m,2^(m+1)), the source first forces ell odd steps and uses x=2^m+2^ell−1+2^ell u; total even count ≤ell/4. Thus C≤(2^ell/4−1)(2/3)^ell (where the exponent ell/4 denotes the real bound) <2^ell=s, and B+1+C<3(A+1). Every one of the selected 2^floor(3ell/4) starts has a different terminal height, not only a largest common-count subgroup of size divided by ell+1. The decoder uses the full original time n and original lattice s.

In the common-time progression corollary, all selected starts lie in [X,2X] and total q≤t_2+ell/4<log₂X for large X (t_2≤3c log₂X+1, ell≤(log₂X)/2, c<1/32). Cross-count terminal bands are disjoint even with L=0 because C< X. For the same total count, the initial forced prefix is common (first t_2 parities then w' odd steps), so the remaining counts agree. On the progression at the start of the last segment the spacing is 3^(w'+j)W≥3^w'>2^(ell/4); apply the source identity to this segment to recover its lattice index by flooring even without the initial-odd improvement. The common affine prefix is invertible onto the original start. Hence all 2^floor(3ell/4) selected starts have distinct endpoints; no pigeonhole loss in either construction. This improves the count and creates a decoder but does not increase the stated leading excursion exponent.

## Independent precision knob in approximate prescription

The source theorem fixes r and chooses epsilon=1/(8r), delta=1/(256r²). Its proof via Proposition exc_sums works for any desired mismatch fraction rho>0 and independent output entropy loss eta>0: take epsilon≤rho/4 and delta<min(eta/2,rho²/(128 ln 2)). The common-median step leaves sets of size at least 2^((1−delta)ell−2); the coupling has expected failures ≤sqrt(2ell(delta ell+2)ln2) ≤rho ell/4 for large ell. Markov gives probability ≥1/2 of at most rho ell/2 failures, and the first-prefix errors ≤epsilon ell. The same distinct-index argument gives ≥2^((1−delta)ell−3)≥2^((1−eta)ell) successful starts at sufficiently large ell. Here the required N/ell constant increases with rho,eta and is inherited from the source proposition; no uniform growing-precision estimate is implied. Thus any fixed requested error fraction and entropy deficit are separately tunable, rather than coupled by the stated 1/r loss.

## Exact finite replay

31,735 pinned starts over m=3..14, L=1..min(5,m), h=m+floor(L/2). For each board choose the largest q with C<s and the cross-count band condition. 4,451 passing starts; all 4,451 decode their J and original x, with no endpoint collision in any chart. An additional 20,734 starts with source-style L=floor(m/5) (at least 1), h=m+L, q=floor(L/4) gave eight passing starts, all decoded.

Algorithm: simulate T literally. For passing endpoint y set z=2^h(y+1), increase j while z≥3^(j+1)(A+1), then recover u=floor((z−3^j(a+1))/(3^j s)); all decoding uses integers. Compare j to the measured odd count and x to a+su.

## Fresh archive lenses

* [Gilbreath first-tie terminal precision](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/research/gilbreath_first_tie_terminal_residue_precision_20261215.md) retains a single terminal read and separates actual label recovery from equality of later apex.
* [Farey endpoint bands for two-step Hamilton paths](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/05-knowledge/results/cauchy_lovasz_rankin_path_farey_endpoint_bands_20261210.md) retains exact band membership before counting choices.
* [Additive seam slope-band count](https://github.com/eliottcassidy2000/math/blob/6e0192a28ca49dc8edb115268e454c5746ad5f9e/research/additive-seam-slope-band-closed-count-and-quasipolynomial.md) separates named masks, distinct totals and bands; here the physical terminal bands provably do not overlap.
* [Hadamard's native longer-lift quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798187786130979) keeps actual path residue classes; the endpoint decoder supplies a different exact mark (height plus known initial lattice). Distinct final heights here concern same-time paths; later coalescence is not ruled out.

Next contiguous excursions L521. No Collatz convergence claim.
