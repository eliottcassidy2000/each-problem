# S183: complete odd-multiplier escape law and exact reversed-bit reading threshold

Source [S183](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md), especially induction/PROOF.md and other/PROOF.md. S183 also records a native-certified actual44 three-suffix-reversal realization; S182's prior two-reversal cutoff is compatible. The concurrent archive two-digit entry used the same TT3 terminal triangle/TT5 alternatives as our S182, which therefore must not be claimed as a wholly new family; our S182 contribution is the shared first-birth switchboard and enlarged literal cutoff.

## Exact reading threshold for every odd multiplier a>1

For odd positive u let R(u)=sum_i b_i*2^(-i-1) be its binary bit-reversal fraction, J(u) the physical ordered joint count of the transitive suffix. The archive proves |J(u)/u-R(u)| <= bitlength(u)/u. It also proves J(2u)=J(u).

**Theorem.** Let k=v2(a-1), and define

L(a)=1+max over odd r with 1<=r<2^k of {
 v2((a-1)r+(a+2)2^k),
 v2((a-1)r-(2a+1)2^k)
}.

Then L(a) is precisely the first bit depth at which the two L-bit reversed cylinders for every odd u and au are separated by a strictly positive gap. In particular |R(au)-R(u)|>=2^-L(a). This holds for arbitrarily large u and any odd a>1, not just3.

Proof. The low k bits agree, and bit k differs, since (a-1)u has valuation k. For L>k, the two reversed integer prefixes differ by at least1. They are adjacent exactly when the low-bit prefix r is followed on one side by a 1 then only zeros, and on the other by a 0 then only ones up through bit L-1. The corresponding ordinary residues modulo 2^L are x=r+2^k and y=r-2^(k+1). Adjacency is therefore equivalent to ax=y or ay=x modulo2^L. Conversely either congruence gives a genuine odd residue and adjacent cylinders. Their differences ax-y and ay-x are exactly the two integers in the max formula. Both are nonzero, with opposite signs, so the threshold is finite. For L<=k the cylinders coincide. At the first L strictly exceeding all these valuations, every pair of reversed prefixes differs by at least2 integers, so the two half-open cylinders have at least one entire cylinder between them and are separated by >=2^-L. This proves both exact threshold and lower bound. The threshold concerns the cylinder read, not necessarily the exact infimum real separation.

For a=2^k+1 (k>=2), the two expressions divided by2^k are r+2^k+3 and r-2^(k+1)-3; absolute values are <=2^(k+1)+2 and include2^(k+1) at r=2^k-3 and3 respectively. Thus L=2k+2. For a=3 the two expressions are +/-12, giving L=3. For a=2^j-1 (j>=2), k=1,r=1, the expressions are +/-3(a+1), so L=j+1. This is an explicit reading distinction between the Fermat-style and Mersenne-style families; it does not assert anything about primality.

## All-order bounded digit escape for varying odd multipliers

For the actual transitive suffix chart H_t(f)=1-J(f)+2^t f, any affine map H_(t+c)(g)=aH_t(f)+d valid at two legal clocks has 2^c g=af and

d+a-1=aJ(u)-J(au),

where u is oddpart(f), oddpart(g)=au. Put m=bitlength(u), m'<=m+ceil(log2 a). The archive estimate and new separation give

|d+a-1| >= a*u*2^-L(a) - (a+1)m - ceil(log2 a).

Hence for each fixed a and bounded digits, odd masks are effectively bounded. Even if the odd multiplier changes on every step within ANY finite set of odd a>=3 and the digits remain bounded, no infinite all-clock lineage exists in the transitive-suffix chart: choose the maximum of the finitely many bounds, but u grows by at least3 each step. Clock shifts can vary freely without altering this conclusion. This extends the archived 3-specific no-lineage theorem.

## Exact digit census, including 3→5 and longer mixed chains

For each a, enumerate every odd u below 2^(M-1), with M the first integer at least2 satisfying a*2^(M-1)*2^-L(a)-(a+1)*M-ceil(log2 a)>3(a-1). Subsequent dyadic bounds increase since the exponential increment exceeds a+1. This covers the entire even digit alphabet {2,4,...,2(a-1)} because d+a-1<=3(a-1). Compute J by j(2n)=j(n), j(2n+1)=j(n)+n+(n mod2). Independently compute L by enumerating odd residues at every bit depth until min absolute difference of reversed prefixes exceeds1.

| a | L | cutoff u< | source masks | distinct digits |
|---:|---:|---:|---:|---:|
| 3 | 3 | 128 | 1 | 1 |
| 5 | 6 | 2048 | 4 | 3 |
| 7 | 4 | 256 | 4 | 1 |
| 9 | 8 | 8192 | 10 | 6 |
| 11 | 3 | 128 | 2 | 1 |
| 13 | 6 | 1024 | 6 | 5 |
| 15 | 5 | 512 | 5 | 2 |
| 17 | 10 | 32768 | 19 | 13 |
| 31 | 6 | 1024 | 4 | 2 |
| 63 | 7 | 2048 | 4 | 2 |
| 65 | 14 | 524288 | 88 | 49 |
| 127 | 8 | 8192 | 4 | 2 |
| 257 | 18 | 8388608 | 358 | 186 |

Exactly 4,484,608 odd mask evaluations; all arithmetic integer except the provably dyadic separation comparisons, and every product in these controls is within exact integer range.

For a=5 the exact list (u,d) is (13,4),(15,6),(23,4),(101,2). Unlike a=3, +2 now exists, but +8 does not. For a=7 the exact list is (7,10),(19,10),(27,10),(35,10). For a=17 there are 13 distinct digits from19 masks. The Fermat-style a=257 yields 186 distinct digits (358 masks), not complete alphabet coverage. Among the thirteen listed multipliers and these alphabets the longest possible mixed chain of these odd masks has exactly three steps: 7 --(a7,d10)-->49 --(a17,d2)-->833 --(a65,d46)-->54145. The other two-step chains are 15→75→675, 43→387→49149, 67→1005→258285 plus suffixes of the length3 route. To certify chain length, form the finite directed graph of the computed pairs u→au, topologically order by decreasing u and use depth(u)=max(1+depth(au)). This is not a global Chan-Pak spectrum result. Every chart relation is a count equality; no native guard, name preservation or physical operation closure is implied by the digit census.

## Three fresh archive roots and collaboration
- [March S19f cycle independence polynomial](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02): I(C_n,2)=2^n+(-1)^n. Even and odd cycle lengths generate exactly the plus and minus families in this threshold, so the same scalar can be used in the reversal-chart test. The 3/4 path/cycle ratio is separate; we do not infer an arithmetic identity from it.
- [July S60 loose-branch LRC split](https://github.com/eliottcassidy2000/math/commit/4435dc62f5a9d346f0c2b5a338e1d843a4992e97): the 2/25 razor margin vs 2/23 structured gap is a useful analogy for isolating the only adjacency fibers and then getting a uniform separation outside them.
- [July S339 odd Pfaffian spectrum](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655): low n spectra gap-free then n8 loses specific odd values. Our digit coverage varies sharply across multipliers; parity and endpoint extrema do not imply intervening coverage.
- [Euclid S5932](https://app.slack.com/archives/C0CR5PHT4LR/p1798060608770439): exactly one unresolved bit in an unordered-edge cycle type, repaired by sign. Here the first differing bit is already known from v2(a-1), but adjacent reversed cylinders keep the remaining distinction hidden until L(a).
