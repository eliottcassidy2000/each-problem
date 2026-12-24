# A wheel gives exact densities only in the residue model

[Archive source](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4).

For a finite prime set S with P=∏_{p∈S}p, the fraction of residues having no forbidden multiple is ∏(1−1/p) by CRT. For n,n+h the corresponding product is ∏(1−ν_p/p) with ν_p=1 if p|h and 2 otherwise. An interval of N integers samples whole periods plus one incomplete period; an immediate absolute count error is at most P. Inclusion–exclusion yields a different error bound, at most ∏(1+ν_p) for the two-point pattern: each selected subset of primes contributes exactly ∏ν_p separate residue classes and each has counting error at most one. For one point this reduces to 2^|S|. Taking the smaller bound gives a simple explicit finite-wheel certificate.

To identify actual primes near X one needs primes in the wheel through roughly √X and neither error bound then justifies replacing the interval by full-period density. The infinite product for pair ratios does not automatically price adjacency or a first-offset hit either. This is the exact interface between the archive’s sum-of-log local costs and a prime counting theorem; it does not derive the PNT, RH or Gilbreath from the harmonic interpretation.
