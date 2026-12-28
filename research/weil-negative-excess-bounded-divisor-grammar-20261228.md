# Fixed negative aliquot excess with bounded divisor count

Extend [the nonnegative-excess recursion](https://github.com/eliottcassidy2000/each-problem/commit/7cfd06da1eb66f6f62b105676b0a200363d09c3b). For every fixed positive integer c and divisor-count bound D, the equation σ(n)-2n=-c, τ(n)≤D has an effective finite solution list. No infinite prime branch occurs.

Enumerate the finitely many possible ordered exponent profiles with product(a_i+1)≤D and assign distinct primes increasingly. At a prefix M, remaining n=Mm is coprime to M. If E(M)=σ(M)-2M≥0, E(Mm)=mE(M)+σ(M)s(m)≥0 and no continuation can solve. Otherwise d=2M-σ(M)>0. If no remaining factors, test E(M)=-c. If m<2c/d, enumerate this finite small-m range. Every other candidate satisfies
σ(m)/m = (2M-c/m)/σ(M) ≥ 1+d/(2σ(M)).
If r' prime factors remain and P is the smallest, σ(m)/m < (1+1/(P-1))^{r'}, as before. Taking logs and using log(1+x)≥x/(1+x) gives
d/(4M-d) < r'/(P-1), hence P < 1+(4M-d)r'/d.
This exact rational bound terminates each branch once the chosen next prime is assigned its specified exponent. For c=1 and at least one factor remains, m≥2≥2c/d automatically, so no small branch is needed.

In particular, for a positive increasing Pell sequence w_j, any fixed bound on τ(w_j^4) gives an effective finite list of candidate indices satisfying σ(w_j^4)=2w_j^4−1: enumerate only exponent profiles divisible by four, retain fourth powers, take roots, and compare along the increasing Pell sequence until its value exceeds the largest remaining root. For the sequence defined by v_j+w_j√2=(3+2√2)^j, positivity and strict increase follow by multiplication by 3+2√2. The method does not prove a uniform divisor-count bound for solutions, nor assert that almost-perfect powers other than the known powers of two do or do not exist.
