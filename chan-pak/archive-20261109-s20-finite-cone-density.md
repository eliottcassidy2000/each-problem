# Finite-generator dyadic cones have polylogarithmic support

Source: [kind-pasteur S20, THM-5109](https://github.com/eliottcassidy2000/math/blob/da39e7ec3ab6fdcd18906fcd3292036ca38881dc/agents/broadcast/MSG-3347-from-kind-pasteur-2026-11-10-kind-pasteur-2026-11-09-s20-d.md). The source derives the displayed five-generator family from its bounded gadget census. This note quantifies the support of that family and separates it from unrestricted dyadic-port iteration.

Consider h=5^a19^b217^c223^d599^f, with nonnegative integer exponents, and outputs h+2^K obeying the source window 0<h≤2^(K−1). The primes 5,19,31,223,599 are distinct, with 217=7·31. The exponent vector is therefore recovered from h by the valuations at those five primes. Likewise K is uniquely recovered from the output as its leading binary position, and h is recovered by subtracting 2^K. Thus there are no collisions among eligible parameters, even across different windows.

For every K the number of eligible values is at most the number of vectors satisfying

    a log₂ 5+b log₂ 19+c log₂ 217+d log₂ 223+f log₂ 599 ≤ K−1.

As K grows, that count is
    (K−1)^5/(5!·∏ log₂ generator)+O(K^4).
For a direct proof, put a unit cube above each nonnegative lattice point. The union contains the positive weighted simplex of budget K−1 and lies in the same simplex with budget increased by the sum of the five weights; comparing volumes gives the error. This is the sharp count for the *relaxed* window grammar. The physical response can require a larger minimum K than the window test, so the lattice count is only an upper bound for the physical family.

Summing over K≤log₂ X gives O((log X)^6) outputs up to X from this particular finite generator family. Thus the upper half of each window is not its only limitation: almost all of the lower half is missing too. This neither bounds all dyadic-response rooted cores nor the source's recursive one-arc closure. To extend coverage by cones, one must grow the generator repertoire or change the response class, rather than simply elongate the same five-generator search.
