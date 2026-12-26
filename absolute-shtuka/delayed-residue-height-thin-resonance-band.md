# Delayed-jet named residue filtration: exact outside a thin resonance band

This extends the [unshifted height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/581ab69aa30a026c8e1c813af75a9bfced29fa97) and [peer delayed phase-mask compiler](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e5dd07b04d773239d87516bc4b6c43d8af53). It concerns the named local restriction, not the global absolute-shtuka conjecture.

Let U=t^D, V=t^(DN)+t^(DN+MD+e)z, e|D, f=D/e, N>=2, M>=0. Put W=V-U^N, Z=z^f, K=(N+M)f+1=Nq+h, 0<=h<N. For any rational function of Z in reduced numerator/denominator degree j, any lift using original named U,V degree at most r requires
```
r >= B(j) = max(N f j, ceil(K j/N)).
```
**This lower bound is exact for the entire height ball outside the resonance band**
```
h > 0 and 1 <= q+h-Nf <= N-2.
```
In particular for N=2 the band is empty: at every delayed-jet depth the residue image equals the rational-height ball of radius min(floor(r/(2f)), floor(2r/K)). Also exact for every N with h=0.

## Lower bound

Group monomials by weight ell=i+Nj; degree<=r gives j-interval [max(0,ceil((ell-r)/(N-1))),floor(ell/N)]. Vanishing order b at X=1 of the polynomial in X=1+t^(MD+e)z is at most the interval length, giving minimal degree
```
ell>=Nb,  r >= (N-1)b + w(ell),
w(u)=floor(u/N)+u mod N.
```
Distinct slices tied at the leading t-order have different b, all congruent modulo f. A numerator and denominator of equal order can be written as a common z^b_min times polynomials in Z, where b_min is the smallest used exponent, attaining 0 after division. The joint exponent span is >= fj if the reduced fraction has height j (cancelling a shared multiplier cannot increase height). Let b_max-b_min=fj' with j'>=j. The higher exponent requires r>=Nb_max>=Nfj. Its weight ell_max>=Nb_max. To tie the smaller exponent the lower weight-slice exponent b_min must have ell_min=ell_max+(Mf+1)j' >= K j'. Since named weight ell_min<=Nr, obtain r>=ceil(Kj/N). Holds also if the fraction originally had a common multiplier.

## Exact construction and monotone criterion

At a common order D(Kj+s), 0<=s<N, use
```
W^(fi) U^a V^b,
a=(K(j-i)+s) mod N, b=floor((K(j-i)+s)/N),
i=0,...,j.
```
Its leading coefficient is Z^i, cost c_i(s)=Nfi+w(K(j-i)+s). Therefore a whole height ball fits once every c_i(s)<=r. The adjacent differences c_(i+1)-c_i are either Nf-q-h, or Nf-q-h+N-1 (the latter only on wrap of the residue). If h=0 only the first occurs. If Nf>=q+h they are nonnegative: s=0 gives maximum Nfj. If Nf<=q+h-(N-1) they are nonpositive: choose s to make Kj+s divisible by N and the maximum is ceil(Kj/N). If h=0 choose the endpoint according to the sign. Together with the lower bound this proves the exact filtration in all nonresonant regimes, including N=2 for every M.

For example N=2,D=12,e=3,f=4,M=10 gives K=49: the first nonconstant residue requires degree 25, not the unshifted 8. The order-three value group is still exposed at degree 2. All higher heights have cost ceil(49j/2). In terms of the earlier 3/4 table rails, the dyadic case removes the residual phase switch entirely; the analogy is the two-channel integral rounding rather than a claim about Collatz.

## Period compression even within the band

Let L=N/gcd(N,h), with L=1 when h=0. Then c_(i+L)-c_i=L*(Nf-K/N), an integer independent of s and i. Each residue class of i modulo L is a monotone sequence; for any s the maximum over all i belongs to the last L indices if N²f>=K, otherwise the first L. Thus a dense whole-height alignment certificate requires at most N*L scalar evaluations independent of j. This computes the simultaneous dense support cost, not every possible reduced fraction's minimal cap within the resonance strip. The peer's N=3,f=1,M=4 example lies in that strip (q=2,h=2,Nf=3). It is now isolated as a necessary arithmetic regime for the nonadditive effect.

Replay: 73,810 charts N=2..12,f=1..5,M=0..N(N-1)+8,j=1..22; direct full i enumeration for all s matched endpoint period truncation in every chart. The lower bound was attained by full dense banks everywhere outside the band. Across all charts 16,973 had strictly larger dense cost, all inside the thin resonance strip.

## Three source connections

[CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293) keeps the local residue in a scalar ledger; [geometric clock menu](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983) keeps the allowed phase choice; [inverse paired coefficients and Rule 90](https://github.com/eliottcassidy2000/each-problem/commit/7dca6bf387f9d14b236cefacb3736849916b6bf8) highlights why binary cancellation needs a separate rule. Here the threshold 2 eliminates the phase band's interior exactly, and 3 is the first possible nonadditivity, not an inference about degree-two versus degree-three Moore graphs.
