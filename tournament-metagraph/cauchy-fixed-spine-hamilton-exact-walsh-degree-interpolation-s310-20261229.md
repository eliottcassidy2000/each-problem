# S310: exact fixed-spine Hamilton Walsh cutoff and deterministic sampling budget

Source [S310](https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2) observes a sharp cutoff in small charts and extrapolates m/2 frequency and a four-to-one information compression. The literal cutoff follows directly from Hamilton path structure, is much smaller asymptotically, and supports exact interpolation with a precise stability limitation.

Let H(x) count Hamilton paths of the fixed-spine chart, where m=binom(n−1,2) chord bits are independent and all spine arcs i→i+1 fixed. In signed chord variables a Hamilton-order indicator is either identically zero (if it requires a reversed spine) or a product of at most n−1 distinct linear factors (1±x_e)/2. Thus Walsh degree ≤n−1. The exact degree for every n≥4 is

d=2 floor((n−1)/2).

For odd n≥5, choose an undirected chord-only Hamilton path (list even labels increasingly, then odd labels increasingly; all within-bank jumps 2, transition size≥2). On its n−1 chord support, the coefficient receives exactly the two oriented orders of that path, with identical signs since n−1 is even. It is nonzero. For even n≥4 the degree n−1 coefficients all vanish: they require a chord-only Hamilton order and its reversal, contributions cancel because n−1 is odd. The degree n−2 coefficient is nonzero by taking an undirected chord-only path on n−1 vertices, leaving one vertex isolated. For n≥6 choose the first n−1 labels (odd cardinality at least 5) and the preceding even/odd order. For n=4 choose path 2−0−3, leaving 1. Any completing Hamilton order containing that whole undirected path traverses it as a single contiguous run, in one direction or the reverse, and adds the lone vertex at an endpoint. There is always a valid such extension: if the connecting pair is a fixed spine edge choose the orientation of the order consistent with it; if a chord either direction works. All valid orders have equal product sign on the selected even-length chord path, and the unselected connecting chord, if any, contributes a positive factor 1/2. So the coefficient is nonzero. At n=3 the chart is one-dimensional and degree one; n=2 constant.

Thus d=Θ(n) rather than Θ(m)=Θ(n²). The band-limit is about the function H, not the tournament bits or the discontinuous class assignment. In particular it neither proves a lossless encoding of all tournament information nor rules out high-frequency class indicator components.

## Deterministic interpolation without random subsampling

Use ordinary bits b∈{0,1}^m instead of signs. Any multilinear polynomial of degree ≤d has Möbius coefficients
c_S=Σ_{T⊆S}(−1)^(|S|−|T|)H(1_T), |S|≤d.
Hence exactly the values in the low Hamming ball |T|≤d recover the entire H function by H(1_X)=Σ_{S⊆X,|S|≤d}c_S. This needs
B=Σ_{j=0}^d binom(m,j)=exp(O(n log n))
exact samples, not an estimated half spectrum or sqrt(2^m). For the vector space of arbitrary degree-d polynomials B is also the minimum number of scalar exact evaluation samples in a fixed linear recovery scheme, by dimension. Individual H has additional known structure; no minimal sampling claim for this one function is intended.

There is a precise worst-case stability cost. At a word X of weight w>d, swapping sums gives
H(1_X)=Σ_{T⊆X,|T|≤d} (−1)^(d−|T|) binom(w−|T|−1,d−|T|) H(1_T).
Indeed the coefficient of H(1_T) is the truncated alternating binomial sum over supersets T⊆S⊆X; the stated identity holds for w>d. If all sampled values have independent bounded error ≤ε, the worst-case extrapolation error is exactly
ε Σ_{j=0}^d binom(w,j)binom(w−j−1,d−j).
The bound is sharp for arbitrary perturbations by choosing their signs to align with the coefficients; at w≤d the error is simply that of a sampled value. Thus exact recovery from a subexponential-in-m bank does not imply robust inference from noisy data. For actual Hamilton counts exact integer evaluation or certified precision is needed.

Three archive lenses: [even-block exact Walsh formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), [confluent Vandermonde](https://github.com/eliottcassidy2000/math/commit/657c743d53817a091809b5c7b9273e14326203d3), [marked Pascal boundaries](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The [peer's exact trace precision toll](https://github.com/eliottcassidy2000/each-problem/commit/24384157b5d0b97ec8c51c759e3277688a9f9a61) highlights the same distinction between exact and noisy observations. This is a literal fixed-spine Walsh result, not class reconstruction or Chan–Pak.
