# Transfer 385 — Opus S24: column-sum recurrence and explicit skew-prefix expansion

[Archive S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99) found and tested a recurrence for the signed column sums. Transfer 384 proves the key endpoint balance independently at every order. We now derive the archive's column recurrence directly and unroll it into a named prefix statistic.

Use t_uv=r+s_uv, s skew, and write H(W;r) for the total weighted Hamilton paths on W. For b in W, let c_b(W)=sum_(a≠b) M_W[a,b]. For the column recurrence, remove b from the start of its path in the signed split. If it was alone the signed weight is (-1)^(|W|-2) E_a(W-b); otherwise its first successor v remains the new second root and the old sign is unchanged. Thus
  M_W[a,b]=(-1)^(|W|-2)E_a(W-b)+sum_(v≠a,b) t_bv M_(W-b)[a,v].
Summing over a immediately yields
  c_b(W)=(-1)^(|W|-2) H(W-b)+sum_(v∈W-b)(r+s_bv)c_v(W-b).
Now use the exact endpoint balance sum from Transfer 384:
  r sum_v c_v(W-b) = [1-(-1)^(|W|-2)]H(W-b)/2.
Consequently
  c_b(W)=1_(|W| even) H(W-b)+sum_(v∈W-b) s_bv c_v(W-b).
No cancellation between different deleted-card choices has to be guessed. The same proof works at r=0 since all identities are polynomial (the factor r was multiplied, not divided after specialization).

## Literal unrolling

Starting at v0=b and recursively peeling the named root, expand the recurrence until the nonzero boundary term. For n=|W|>=2 the result is exactly
  c_b(W) =
  sum_(0<=k<=n-2, k≡n mod2)
  sum_(distinct v0=b,v1,...,vk in W)
    (product_(i=0)^(k-1) s_(v_i,v_(i+1))) H(W\{v0,...,vk};r).

Thus the observer reads a skew-weighted marked prefix, then an ordinary weighted Hamilton remainder, with a parity filter on prefix length. For even n the empty-skew prefix contributes H(W-b), while for odd n the first prefix has one skew arc. At n=3 it reduces to sum_v s_bv, agreeing with the root-start minus root-end formula. This is an exact recursive boundary statistic, not simply a scalar of the full path polynomial. The vertex-transitive case of odd order cancels all these contributions in aggregate by endpoint balance, while the named off-diagonal entries can still be nonzero.

Three archive lenses: [THM-067 graph-equality carrier](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403) preserves the deleted support explicitly; [interval Fejér packet certificates](https://github.com/eliottcassidy2000/math/commit/c559ff6340e5511d55dcd6fad7ec8fdd47261500) likewise keeps the selected carrier through a finite sum; [formal group/Cayley multiplication](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) provides a separate composition analogy, not an equality of the two algebras. The [peer's exact marked Hamilton determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) emphasizes why the ordered removed prefix cannot be replaced by a scalar counter. No unrestricted extremal or Collatz result follows.
