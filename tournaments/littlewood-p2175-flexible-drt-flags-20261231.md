# Flexible DRT flags: exact common spectrum, signed deletion deck, and Hamilton height ladder

Archive [claudebox June 11 S1](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97), actual reflection and session notes. THM-475 proved the lower construction for the proposed tournament Barba bound, with two stacked universal apexes. We strengthen it: only *one* apex row must be uniform. The second row is arbitrary, and yields an explicit family with the identical skew spectrum but varying named cofactors and Hamilton counts. This is not the general Barba upper bound.

Let S be the skew adjacency of any doubly regular tournament on m≡3 (mod 4) sites, m≥3. Then S1=0 and S²=J−mI. For y∈{−1,+1}^m, Y=1ᵀy, ε∈{−1,+1}, define
  T=[[0, ε, 1ᵀ], [−ε, 0, yᵀ], [−1, −y, S]].
Write n=m+2.

**Theorem 1 (full spectral independence).** For every y and ε,
  det(I+T)=2(m+1)^((m+1)/2),
  χ_T(x)=x(x²+m)^((m−1)/2)(x²+2m+1).

Proof: the DRT core has characteristic polynomial x(x²+m)^((m−1)/2), so det(I+S)=(m+1)^((m−1)/2). The identity S1=0 and S²=J−mI gives (I+S)^{-1}=(I−S+J)/(m+1). Schur-complement the core block in I+T; the residual 2×2 matrix has diagonal m+1 and (2m+1+Y²)/(m+1), and off-diagonals Y+ε,Y−ε. Its determinant is 2(m+1), exactly. This proves the determinant.

If y is not constant, put y_perp=y−(Y/m)1. The span of the two apex coordinate axes and the core vectors 1,y_perp,S y_perp has dimension five, is T-invariant, and orthogonal complement of dimension m−3 has T²=−mI. On the residual five-space the skew spectrum is 0 and pairs ±i√a, ±i√b. The trace identity for a skew sign matrix gives a+b=3m+1, and the determinant already evaluated gives (1+a)(1+b)=2(m+1)². Thus {a,b}={m,2m+1}, yielding the stated polynomial. If y is constant the invariant residual space is dimension three, and the trace gives pair squared eigenvalue 2m+1 directly. QED.

**Theorem 2 (named deletion determinants).** A kernel vector is
  v=(−Y, m, −S y−ε1),
with squared norm m(2m+1), and
  adj(T)= m^((m−3)/2) vvᵀ.
Therefore the determinant of T with row and column i deleted is m^((m−3)/2)v_i². The signed Pfaffian cofactor vector is ±m^((m−3)/4)v, exactly (m≡3 mod4 makes the exponent integral). These formulas refer to the maximal even principal minors; not every smaller minor.

Proof: multiplication T v=0 follows row by row from yᵀSy=0, S1=0 and S²y=Y1−my. Norm squared is Y²+m²+||Sy||²+m=m(2m+1). The adjugate of rank n−1 real skew-symmetric (hence normal) T is the product of nonzero eigenvalues, m^((m−1)/2)(2m+1), times orthogonal projection onto v. The Pfaffian identity adj(T)=ppᵀ for odd skew T then gives the result. QED.

In particular deleting the second apex always yields determinant m^((m+1)/2), whereas deleting the first apex gives m^((m−3)/2)Y². The normalized signed cofactor vector (choose v_second=m) recovers y entirely for this named core: S v_core=my−Y1, so y=(S v_core+Y1)/m. Thus the signed deck retains information erased by the spectrum. This does not assert that unsigned determinants determine y without ambiguity.

**Theorem 3 (Hamilton height ladder for arc-transitive core).** Assume the core is arc-transitive (e.g., a Paley DRT over a field of order 3 mod4) and ε=+1. Let H be its directed Hamilton path count, a=#entries y_i=+1. The first apex is a global source, so the full H(T) equals the Hamilton count after adjoining just y. Define B as the number of ordered pairs of disjoint nonempty directed paths covering the entire core, first ending at u and second starting at v, for a fixed arc v→u; by arc transitivity B is independent of that arc. Then
  H(T)=H + (H/m+B/2) a(m−a).
Thus there are exactly (m+1)/2 distinct Hamilton heights in this particular common-spectrum family, with H recovered at a=0,m and strict increase up to a=(m−1)/2. This gives a genuine finite height ladder at fixed characteristic polynomial and determinant, not an unrestricted Hamilton-extremal or Chan–Pak result.

Proof: every Hamilton path on core+y either begins or ends at y, or has a unique internal pair u→y→v. By vertex-transitivity, counts of core paths beginning and ending at any named vertex are each H/m. So endpoint paths total aH/m+(m−a)H/m=H. For an internal pair, necessarily y_u=−1 and y_v=+1. After deleting y, the two remaining directed paths form exactly a disjoint ordered path pair of the type above. If u→v in the core, concatenating gives a bijection with core Hamilton paths having named consecutive arc u→v. Arc transitivity and counting H(m−1) consecutive arcs total gives A=2H/m per arc. If v→u, the count is B. The cut has a(m−a) cross pairs; regularity gives exactly half oriented each way, by summing outdegrees of either side. The internal count is (A+B)a(m−a)/2. This counts the broken-gap paths that would be missed by inserting y only into existing HPs. In particular that insertion-only calculation gives the strict lower bound H(1+a(m−a)/m) when B>0, not the exact height. QED.

**Replay.** Exact Bareiss determinants, all maximal principal deletion determinants, and subset-DP Hamilton counts: m3 all 8 masks, m7 all 128 masks, m11 43 explicit masks (32 masks 1231*i reduced modulo 2048, plus masks 2^i−1 i=0..11, deduplicated). Both ε choices for determinant/deck. 4,039 scalar checks, with H bound and complete determinant/deck identities. The arc-transitive Hamilton formula was additionally checked by fitting one coefficient and verifying every listed size/mask:
* m3 H=3, coefficient 1, heights 3,5.
* m7 H=189, coefficient 39, heights 189,423,579,657.
* m11 H=95095, coefficient 14421, observed heights 95095,239305,354673,441199,498883,527725.
Thus B=0,24,11552 respectively. The proof above, not finite fitting, guarantees the general size-only quadratic. All integer quantities in the tested DP are exactly represented. Independent reviewer verified the Schur, spectral, kernel and cofactor formulas; the earlier insertion-only claim was corrected by accounting for broken gaps before publication.

Three archive connections: [the earlier determinant lens](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), and [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The named split condition is a path-pair invariant, rather than an unmarked spectrum read. The flexible flag spectrum provides a controlled bridge to Chan–Pak height variation and the earlier nine-site cospectral-theta effect.

Transfer receipt archive pass2175 index1911/raw1912, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/7819f1aa758916114936f8ee775d7850a132c33e. Atlas deferred pending specific approval.
