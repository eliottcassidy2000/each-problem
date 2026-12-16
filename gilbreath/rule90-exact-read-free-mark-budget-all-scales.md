# Exact read-free Rule 90 mark budget, even at scales with carries

Use the [shifted-mark model](https://github.com/eliottcassidy2000/each-problem/blob/f26aa8ca877fdfd5de51b89f7180dee91f683f3e/gilbreath/optimal-placement-of-shifted-rule90-marks.md): the input bits on positions 0,...,3s are arbitrary and the two endpoint bits are known. We want the apex parity, with no direct reads, using only shifted depth-s parity marks at positions 0≤t≤2s. For every s≥1 the exact minimum number of marks is
    1                        if s is a power of two;
    2^popcount(s)            otherwise.
Moreover, at a non-power-of-two scale the entire family of required locations is forced: the shifts must be the submasks of 2s. This holds even if there are adjacent ones, where a single mark cannot save any reads.

Represent support masks by polynomials over F₂. The degree-3s apex mask is B(x)=(1+x)^(3s); the depth-s mask at t is x^t A(x) where A(x)=(1+x)^s. A sum of selected marks therefore suffices precisely when
    A(x) P(x)=B(x)+α+β x^(3s),     deg P≤2s,
with α,β in F₂ compensating the known endpoints. The endpoints themselves need not be zero. Necessity follows from the kernel of the linear read map: if the target row is not in the span of queried rows and endpoints, an input difference in the read kernel reverses the target. This works even with adaptive placement: apply it to the transcript on any fixed input, since a kernel difference follows exactly that transcript. Repeating a shift adds no rank.

Evaluation at x=1 forces α=β. The multiplicity of x=1 in 1+x^(3s) equals 2^v₂(s): write 3s as 2^v₂(s) times an odd number, which gives a simple root before raising to that power. Thus if s is not a power of two the endpoint option α=β=1 is impossible. Only P=(1+x)^(2s) remains. Its monomials are exactly the submasks of 2s, by the binary factorization (1+x)^j=∏_(bits of j)(1+x^(2^bit)). There are 2^popcount(s) of them, proving the lower bound, necessary support, and attainment. For s a power of two, the apex has support 0,s,2s,3s. One central mark reads the two unknown positions s and 2s. Zero marks cannot read either, so the minimum is one.

This separates two resources. With one mark and arbitrary direct reads, adjacent binary ones destroy the benefit of the pooled read. Yet the complete bank of 2^popcount(s) shifts always computes the apex, because its overlaps cancel *as polynomials*. In two-bit tournament language, the full XOR is an invariant read, not a claim that the intermediate supports are disjoint. This is a parity result on arbitrary binary tapes, not a height bound on actual prime differences.
