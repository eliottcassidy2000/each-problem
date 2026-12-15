# Exact endpoint charge for the Gilbreath Pascal suffix

This sharpens the fixed H+2 error budget in the [batch certificate](https://github.com/eliottcassidy2000/math/blob/a6748aa8ffa5317303a6027d7650f26e37d80da7/research/gilbreath-pascal-tail-batch-certificate.md), by keeping the carry just at the boundary of the binary suffix.

Let an old interior row have a certified binary suffix on m,...,L−1 of weight W. In right-edge coordinates advancing one row writes the incoming nonnegative integer carry x(j) at position j, then updates x(j+1)=|x(j)−a(j)|, where a(j) is the old center. Write x=x(m). If tracking the odd midpoint too, denote its incoming half-unit state at m by u: a binary center 0 leaves u unchanged and center 1 sends it to max(0,u−1).

Set C=max(0,x−1,u) for both certificates, or C=max(0,x−1) for the even carry alone. Require W≥C. If C>0 move the cutoff m' just beyond the Cth old one; if C=0 take m'=m. At m' the even carry c=x(m') belongs to {0,1} and the midpoint is cooled if tracked. The remaining old suffix retains binary carries. In particular the new entry at j=L is c XOR ((W−C) mod 2).

Let B and B' be the old and new parity masks starting respectively at m and m'. Put Δ=I+shift over F₂, so (shift f)(j)=f(j+1). The exact defect D=B+ΔB' consists of (i) the removed old bits, (ii) c at m'−1, and (iii) c XOR ((W−C) mod 2) at L. This is immediate coordinatewise: except at the two new endpoints, a(j) mod 2 = x(j) XOR x(j+1). When C>0 the last removed bit is one. Hence the exact Hamming cost is:

    C>0: C−c + (c XOR ((W−C) mod 2)).
    C=0: c + (c XOR (W mod 2)).

The identity allows the cutoff to stay put in a cold step. A cold step with c=0 and even W has zero defect; a step controlled by x−1=C>0 has c=1 and costs either C−1 or C. In particular it is not necessary to pay for both endpoints separately if the last removed one already cancels one endpoint. This is the marked four-vertex XOR principle: keeping the carry and the tail parity distinguishes the endpoint cancellation from a genuinely empty fence.

For an entire run, inserting these exact costs into the Pascal telescoping inequality gives W₀≤2^popcount(s) Wₛ + Σᵢ<s 2^popcount(i)‖Dᵢ‖₁. For an a priori ceiling H≥2 on the even incoming gap and all old centers, x≤H and u≤H−1 even before reaching the binary tail. Thus C≤H−1 and each defect costs at most H (C=0 costs at most 2). With H−1 required ones per step, a sufficient uniform pre-append threshold at dyadic batch length T=2^h is H·3^h−2^h, using the weak condition W₀≥threshold. This does not give an infinite prime supply of suffix ones.
