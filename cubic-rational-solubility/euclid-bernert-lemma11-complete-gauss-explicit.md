# Complete Gauss sum proof with a numerical Lemma 11 constant

This isolates the singular-series tail input in Bernert. For n=14, integer symmetric cubic tensor entries |c_ijk|≤M, define B_i(h,d)=Σ c_ijk h_j d_k and r(h)=rank M(h). Assume the quantified goodness condition
#{h∈Z^14: |h|_infty<H, r(h)=r} ≤ G H^(r+ε)
for all 0≤r≤14, 1≤H≤M^ψ, with ε=1/1000 and G≥1. No hidden goodness constant is absorbed below.

For coprime a,q let S(q,a)=Σ_{y mod q}e(a C(y)/q) and A(q)=Σ_{(a,q)=1}S(q,a)/q^14. For
M^32 ≤q≤M^(1+3ψ), M≥2 and q≥2^100
we prove
|A(q)| ≤ 2^130√G M^(7/3) q^(-4/3+ε/6)
≤ 2^130√G q^(-5/4-1/100).
In particular |A(q)|≤q^(-5/4) throughout this bank whenever M^(32/100)≥2^130√G. For G≤2^1000, M≥2^2000 suffices. The choice M0 may be increased to cover a larger explicitly audited G.

Proof. Work with periodic complete sums, rather than incomplete boxes. Let H=floor((q/M)^(1/3)). Then H≤M^ψ and H≥(q/M)^(1/3)/2. Average S(q,a) over all H^n integer translations with shift vector in {1,...,H}^n and apply Cauchy-Schwarz over y mod q. Exact periodicity gives
|S|² ≤ q^n H^(-n) Σ_{|h|<H}|T(h)|,
T(h)=Σ_{y mod q}e(a(C(y+h)-C(y))/q).
The weights dropped in this inequality are at most H^n. Squaring T and using exact linear-character orthogonality gives
|T(h)|² ≤ q^n #{d mod q: q|6B_i(h,d) for every i}.
There is no harmonic-log loss for this complete sum. Choose d representatives in [0,q)^n, so the count is at most the N(1) of the shrinking lemma with a=q and L=(6a/q)M(h). (Here a in L denotes the reduced numerator of the rational phase.) The modulus condition is exact because the strict distance threshold is 1/q. The matrix is symmetric.

Put C0=100 n² (n=14), Z=1/(C0 M H). Apply the explicit shrink constant K_sh<2^260 from [40cd830](https://github.com/eliottcassidy2000/each-problem/commit/40cd8302e03bbc6f6074c9818e61ab1bcc88e7c6). Since |6B_i|≤6 n² M H qZ=0.06q in the shrunk box and the divisibility still holds, every B_i is zero. We have qZ≥1 in the stated q bank. Rank r gives at most (2qZ+1)^(n-r) ≤(3qZ)^(n-r) kernel integer points, by fixing nonpivot variables. Hence
|T(h)| ≤ K_sh^(1/2) 3^(n/2) q^n (qZ)^(-r(h)/2).

Summing by rank with the goodness bound,
|S|²/q^(2n) ≤ K_sh^(1/2) 3^(n/2) G H^ε Σ_{r=0}^n H^(r-n)(qZ)^(-r/2)
≤ K_sh^(1/2) 3^(n/2) G H^ε (H^(-1)+(qZ)^(-1/2))^n.
The binomial coefficients are all≥1, so even the factor n+1 is not needed. Taking square roots and multiplying by q (number of possible numerators) gives
|A(q)| ≤ K_sh^(1/4) 3^(n/4) √G H^(ε/2) q (H^-1 + √(C0MH/q))^7.
The parenthesis is at most (2+√C0)(M/q)^(1/3) ≤2^8(M/q)^(1/3). Also H^(ε/2)≤q^(ε/6). The constants together are <2^130. Since q≥M^32, M^(7/3)≤q^(7/96); now 4/3-7/96-ε/6≥5/4+1/100. This proves the claim with the displayed constants.

This addresses Hardy's required |A(q)|≤q^-5/4 on the full truncated tail bank, modulo the explicit §2 goodness constant, and avoids the incomplete-sum logarithms and the q|6B→q|B bookkeeping problem: shrink forces the multiple of q to vanish as an integer. It does not bound the whole infinite singular series beyond q>M^(1+3ψ), nor certify the remaining mean-square minor-arc integration in Bernert §§5.4,7.
