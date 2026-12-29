# S3: exact factorial-moment log barrier and its sharp parity blind spot

Archive https://github.com/eliottcassidy2000/math/commit/da70b892d0a5606149fc0019e0462938d262ca09. Let m(t) be the integer cover load 0,...,k. For ε>0 define L(ε)=∫log(m(t)+ε)dt. Newton interpolation is exact:
L(ε)=log ε+Σ_{j=1}^k b_j(ε) E binom(m,j), b_j(ε)=Δ^j log ε.
Using log x−log y=∫_0^∞(e^{−yt}−e^{−xt})dt/t gives
b_j(ε)=(-1)^{j−1}∫_0^∞e^(−εt)(1−e^(−t))^j dt/t.
Thus signs alternate strictly at every order, with no assumed frequency scale. As ε→0+, L(ε)/log ε→Pr(m=0); after subtracting that mass times log ε the limit is Σ_{i>0}Pr(m=i)log i. This separates the actual lost physical mass from the average multiplicity on the nonempty set.

Why total order matters: take probability laws given by Bin(k,1/2) conditioned on even or odd parity. Each has the same E binom(m,j)=binom(k,j)2^(−j) for every j<k, because after naming j successes at least one fair bit remains to randomize parity. But the first law has zero-load mass 2^(1−k), while the second has zero such mass. All truncated Newton barriers agree through order k−1; one actual regularized log diverges and the other remains finite. This is an abstract moment relaxation obstruction (not a claim that both laws occur for physical runner covers). For a finite cover by closed danger intervals, a nonempty uncovered set is open and has positive measure, but at an equality extremum the safe measure can be zero; a log barrier on multiplicity must keep that distinction. The Riesz polynomial product identity in S3 does not establish an LRC cover inequality.
