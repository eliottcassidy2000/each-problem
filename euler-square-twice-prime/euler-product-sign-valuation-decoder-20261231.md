# Hadamard's Euler product: prime-adic sign decoder and exact twin-edge tariff

Follow-up to https://app.slack.com/archives/C0CR5PHT4LR/p1798749873479779 and S640 Goldbach product aliases (cff108c81c425b6e42bfce636118eb42f6b9dbd1).

Fix a known finite bank S of odd primes, with no ramification. The Euler correction is L=Π_{p∈S}(p−1−χ_p)/(p−1), χ_p∈{±1}. Put A=LΠ(p−1), and x_p=1 if χ_p=−1, else 0. Then A=Π p^{x_p}(p−2)^{1−x_p}. Instead of reconstructing a possibly enormous real numerator, read just its named valuations:
  v_p(A)=x_p+Σ_{q∈S,q>p} v_p(q−2)(1−x_q).
This is an integer triangular decoder with diagonal 1. Descending primes recovers all signs from these k valuations, with no arithmetic precision on the other digit blocks. The graph is q→p when p divides q−2, weighted by the valuation. In matrix form v=b+(I−U)x, U strictly triangular, and (I−U)^−1=I+U+⋯+U^(k−1) counts weighted directed paths. Every valuation within error <1/2 recovers exactly by rounding. The needed raw p-adic precision to distinguish all possible valuations is at most
  p^(1+Σ_{q>p}v_p(q−2))
because the only possible values are integers from 0 up to that exponent, with the maximum read as zero residue. This is a literal finite sign decoder rather than post hoc rational factorization.

## Exact simplification in a short prime bank

If S is contained in (X,2X] and X≥5, any off-diagonal divisibility p|(q−2) requires q−2=p (since 0<q−2<2p). Thus the valuation graph is exactly the twin-pair graph q=p+2 inside S, and it is a matching: three consecutive odd primes ≥5 are impossible modulo 3. For a prime not the lower end of such an edge, v_p(A)=x_p, a single p-adic digit suffices. For each twin edge p,p+2,
  v_(p+2)(A)=x_(p+2),   v_p(A)=x_p+1−x_(p+2).
Hence at most TWO p-adic digits at the lower endpoint, and ONE at every other prime, recover the entire sign bank. (If upper x=1, the lower endpoint also only needs one digit.) The second digit is needed in the worst case when upper x=0, since both lower possibilities then give A divisible by p but distinguish v=1 from v=2. This cost is controlled exactly by a physical twin-pair incidence; no conjecture about how many twin primes exist is used.

In general real-only readings cannot have a polynomial-in-|S| absolute resolution guarantee uniformly across arbitrary banks: log L lies in an interval of width W=Σ log(p/(p−2)), and all 2^k values are distinct by Hadamard's decoder. Therefore some pair of log values has separation at most W/(2^k−1). In a dyadic short bank W=O(k/X); the required worst-case additive log resolution is then exponentially small in k. The named prime-adic digit read avoids that exponential crowding but uses more observations. All this assumes no χ=0; in the ramified case factor p−1 appears and the previous genuine Goldbach aliases can intervene.
