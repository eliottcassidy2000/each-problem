# Exact index of the discriminant-ratio cusp lattice

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_collatz_moore_atkin_lehner_20261130/README.md

For squarefree N with r≥1 prime factors, the cusp order matrix K=⊗_{p|N} [[p,1],[1,p]] acts on the integral vector of discriminant-product exponents. Let Λ be the integral degree-zero lattice (coordinate sum zero). Every column sums to C=∏(p+1); K maps Λ into itself. The products of Δ(dz) with exponent in Λ have weight zero, no interior divisor and their cusp vectors are KΛ.

**Exact index:** [Λ:KΛ] = ∏(p²−1)^(2^(r−1)) / ∏(p+1).
Proof: the determinant of K is ∏(p²−1)^(2^(r−1)), by tensoring the two eigenvalues p±1. The exact sequence 0→Λ→Z^(2^r)→Z→0 and the induced multiplication by C on the quotient show det(K|Λ)=det K/C; alternatively compute in an integral basis of differences plus one unit vector. It has full rank, so this determinant gives the index.

One can read the whole unrestricted Smith multiset before imposing the degree-zero condition: elementary integer row and column operations reduce a factor to diag(1,p²−1); their tensor products are unimodular and the resulting diagonal entries are ∏_{p∈S}(p²−1), S⊆prime support. Sorting their valuations at each prime and combining gives invariant factors. For r=2, N=57, the degree-zero index is 8²·360²/(4·20)=103680. The group of actual degree-zero cuspidal classes on X_0(N) is a quotient of Λ/KΛ, so this is an explicit upper bound on its order, not an assertion of equality, nor an exact order of the source's individual eigenline.
