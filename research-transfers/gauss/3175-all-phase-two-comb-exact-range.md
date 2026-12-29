# Exact all-phase range for a pair of combs with arbitrary duties

Source [S103](https://github.com/eliottcassidy2000/math/commit/46bbfb5341dd3f3cc9e3db7e48067e1be2ee0fbd) proves the phase-uniform upper bound for coprime frequencies P,Q and small radius r (2r(P+Q)<=1). The following gives exact minimum and maximum for arbitrary phase shifts, including arbitrary duty widths α,β in [0,1].

First divide P,Q by gcd, since the full-circle measure is unchanged. Write p,q coprime. Let f,g be arc indicators with lengths α,β on the unit circle. Define integer count functions C_q(y)=sum_{j=0}^{q-1} f((y+j)/q), C_p(y)=sum_{j=0}^{p-1} g((y+j)/p). Fourier coefficients of C_q at mode k are q fhat(qk), similarly for C_p. Orthogonality of f(pt)g(qt) therefore gives
integral f(pt)g(qt) dt = (1/pq) integral C_q(y) C_p(y) dy.
This also follows by a finite rational partition; equality holds a.e. for arbitrary arc endpoints. Each count is of the form A+1_I where A=floor(q α) and I is a circular arc of length a={q α}; similarly B=floor(p β), b={p β}. The shifts of f,g make the relative I,J positions freely variable. Thus overlap extrema are exactly
[A B+A b+B a+max(0,a+b-1)]/(pq),
[A B+A b+B a+min(a,b)]/(pq).
Both attained, with all intermediate values by continuity. This sharp formula avoids pairwise event sorting and proves the source's small-radius bound: α=β=2r and α(p+q)<=1 yield A=B=0, max=min(qα,pα)/(pq)=α/max(p,q). It also supplies the minimum zero in that narrow regime, explaining why uniform Hunter pair floors fail without a phase constraint.

The formula holds for every gcd after reduction, every full circle phase, and every pair of duty widths. It does NOT apply to an arbitrary short incoming window by replacing its length with a full-circle density. No new Lean build or universal LRC proof.