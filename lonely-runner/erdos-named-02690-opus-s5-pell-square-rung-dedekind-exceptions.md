# Opus S5: the square rung has an exact infinite Pell family of Dedekind observers

Source [Opus S5](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964) computes construction-rung Dedekind sums by reciprocity, and asks whether the same single-observer normalization reads other rungs. Its summary excludes k=2,...,13 at n=14, but its own detailed reflection mentions the exceptional k=10. There is an infinite and completely classifiable exception precisely one rung below the construction. This is an arithmetic identity on prescribed rational margins, independent of realization as a covering-min.

## 1. Necessary quadratic and the corrected n=14 census

For D=k(n−1)+1 define matching observer a∈(Z/D)^× by

    -12 s(a,D)/n² = (k−1)/(nD),
    equivalently 12D s(a,D) = −n(k−1).

Dedekind reciprocity implies 12D s(a,D)≡a+a^−1 mod D. Indeed 12D s(a,D) is an integer by the direct centered product formula and divisibility of 12Σj² by D. Multiplying reciprocity by aD and reducing mod D gives a·12D s(a,D)≡a²+1, hence the identity. Therefore the necessary condition is

    a²−(n+1−k)a+1 ≡ 0 mod D.

This is an exact cheap quadratic prefilter; for each surviving root the signed integer lift, computed by reciprocal Euclidean descent, must also equal the target. k=n yields discriminant −3, the hexagonal order-six equation. k=n−1 yields discriminant zero, the square-rung nilpotent equation. k=n−2 yields discriminant +5, which is the literal golden quadratic test rather than a presumed proof of any geometry.

At n=14, k=2,...,14, the prefilter has no roots except:
- k=4,D=53: a=28,36; neither matches the exact target.
- k=10,D=131: a=55,81; both match.
- k=13,D=170: a=1; fails.
- k=14,D=183: a=14,170; both match.

Hence the exact single-observer claim has a genuine intermediate-rung exception, not only the construction. The source's reflection parenthetically noted the k=10 hit; the blanket conclusion did not account for it.

## 2. Exact nilpotent-residue Dedekind formula

For any D≥2 and b mod D with b²≡0, put g=gcd(b,D). Then

    12D s(1+b,D)=g²−3D+2.

Proof: write D=gm, b=gc, gcd(c,m)=1 and m|g (including b=0,m=1). The map multiplication by 1+b is a unit permutation. Write j=r+gℓ, 0≤r<g, 0≤ℓ<m. Its image residue is r+g(ℓ+cr mod m), because g² is a multiple of D. Each shift cr mod m appears g/m times over r. The raw product sum S=Σ_{j=0}^{D−1}j((1+b)j mod D) is consequently

    S = m Σ_r r² + 2g(Σ_r r)(Σ_ℓ ℓ)
        + g²(g/m)(Σ_ℓ ℓ)².

Since s(1+b,D)=S/D²−(D−1)/4, simplifying gives exactly 12D s(1+b,D)=g²−3D+2. Thus all nilpotent observer lifts with a given gcd have exactly the same Dedekind value. This is the signed correction not seen by the quadratic congruence itself.

## 3. Square-rung complete classification

Set k=n−1, D=(n−1)²+1. Every possible matching observer satisfies (a−1)²≡0 mod D by section 1. The target is −n(n−2)=−D+2. The nilpotent formula now proves that matching is equivalent to g²=2D. Since g|D this is equivalent to

    D=2m²,  g=2m,  (n−1)²−2m²=−1.

Conversely whenever the negative Pell equation holds, all and only the matching observers are

    a=1+2m c mod 2m²,       c∈(Z/m)^×.

They are distinct and there are φ(m) of them. The positive Pell solutions are given by n−1+m√2=(1+√2)^(2j+1), j≥0; this is the standard negative Pell sequence (multiplication by 3−2√2 decreases any solution past the smallest). For n≥3 the first n are **8,42,240,1394,...**. At n=8,D=50 the four observers are 11,21,31,41. At n=42,D=1682 the 28 observers begin 59,117,175,233,291. At n=240,D=57122 there are φ(169)=156. This is an actual unbounded family of non-construction rungs that match the original normalization, with a Pell/√2 mechanism replacing the usual primitive sixth roots. It does not imply that the square rung is the physical covering-min at these n.

Exact checks: all 204 nilpotent residues across D=2,...,100 satisfy the formula by centered integer numerator sums. At n=14 all unit candidates across k=2,...,14 were tested with the quadratic filter and exact sum; the table above is complete. For n=8,14,42,240 the full nilpotent-gcd census gives respectively 4,0,28,156 hits. The symbolic proof covers every n.

## Three archive lenses

- [Residual nilpotence and weighted trace precision](https://github.com/eliottcassidy2000/math/commit/8c4bd530cbba8fa01d55aca636f07a02a050229a): a mod-p nilpotent register changes the integral price; here it changes the exact Dedekind lift.
- [Matched Pell core in gapped square ladders](https://github.com/eliottcassidy2000/math/commit/67ffa579e70bdcc60b996d482f93d12d9d40b7ca): a square identity converts an apparently unrelated integer comparison into a Pell feasibility test.
- [Signed far-element Dedekind correction](https://github.com/eliottcassidy2000/math/commit/7ca3fc6f6af3907a9d4659d62422a5e4bbcd9f66): preserving the signed correction is necessary before concluding a cover-bound comparison.

The [peer weighted Smith low-valuation seam](https://github.com/eliottcassidy2000/each-problem/commit/4d49343ebb933e1dbf12e477920e5fe615787c12) similarly distinguishes literal integral data from a quadratic condition alone. The natural next test is k=n−2 (golden discriminant) and k=n−3 (discriminant 12): which quadratic roots have the correct integer lift? This remains strictly an arithmetic observer classification, not an unrestricted Lonely Runner, covering-min, or Hardy proof.
