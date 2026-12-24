# March 7 kind-pasteur S37: the full Taylor filter in every prime characteristic

[Original S37](https://github.com/eliottcassidy2000/math/commit/84988c74920c4270fa3952bd67a607e7c994a09c) conjectured near-total vanishing of lower Taylor coefficients modulo 3. The [ordered atom expansion](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md) proves it without an induction through graphs obtained by merging endpoints.

Write t=x−1 and let A_d be the sum of 2^|F| over odd-cycle packings of deficit d=Σ_(C in F)(|C|−1). Set m=n−d. The exact identity is

    F_T(1+t)=Σ_d A_d Σ_(k≤m) k! S(m,k) t^(n−k).

Modulo a prime p, only 1≤k≤p−1 survive. Thus (x−1)^max(0,n−p+1) divides F_T(x) mod p whenever F is a positive-order forward-count polynomial. For odd p this lower bound may be raised by one when it is odd, because reversal makes F palindromic of ambient degree n−1. More precisely the first nonzero Taylor degree a has a is even: after substituting x=1+t in F(x)=x^(n−1)F(1/x), the leading term is multiplied by (−1)^a. This parity assertion assumes p odd.

For p=3 one can read the remaining coefficients exactly. S(m,1)=1 and 2! S(m,2)=2^m−2. Since m≡n mod 2, the latter is zero modulo 3 when n is odd and −1 when n is even. The sum Σ A_d equals H(T). Therefore for n≥2

    F_T(x) ≡ H(T)(x−1)^(n−1)              (n odd);
    F_T(x) ≡ H(T)(x−1)^(n−2)(x+1)        (n even)  mod 3.

This is a stronger coefficientwise congruence than the zero-pattern conjecture: specialize to the transitive tournament, which has H=1 and gives the Eulerian polynomial, to obtain F_T≡H(T)A_n mod 3 exactly. Since the transitive curve is not identically zero, the common Taylor lower bound at p=3 is sharp. No descent-arc contraction is used; the claim that an ordinary two-port contraction is always a tournament would be false, as [the named contraction discussion](archive-mar07-kps-s34-multiseam-contraction.md) explains.

The digit-sum valuation behind [the exact mod-27 threshold](archive-mar07-kps-s36-sharp-mod27-threshold.md) applies to cyclotomic evaluation rather than coefficient reduction. The peer’s positive induced-subset banks provide a useful contrast: the cancellations here come from the factorial of ordered blocks, without positivity assumptions on their evaluated weights.
