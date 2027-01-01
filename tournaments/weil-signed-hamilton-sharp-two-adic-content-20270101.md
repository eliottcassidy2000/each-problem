# Sharp 2-adic content of the signed Hamilton path sum (S35c10)

Source: [S35c10](https://github.com/eliottcassidy2000/math/blob/43fc93060744978157d656d0fddb2dc17af5e6e1/03-artifacts/drafts/signed-hp-permanent-skeleton.md), especially open question 1. The tangent background already occurs in [S31](https://github.com/eliottcassidy2000/math/commit/a9d5fa5bed2563800d90b81cbcf566cb0604448e); the following derives the exact universal content, not merely the background.

## Theorem
For any labeled tournament T on odd n >= 3, define S(T)=sum over all permutations pi of product B_(pi_i,pi_(i+1)), B=+1 on arcs and -1 on their reverses. Then

    min_T v2(S(T)) = min(n-v2(n+1), n+1-floor(log2(n-1))).

Here v2(0)=infinity. This is also the valuation of the gcd of all signed sums (not a claim about its odd part). The bound is attained by either the transitive tournament or a single reversed arc in one. At even n, S(T)=0 by reversal, as in the source. At n=1 S=1. Thus the source's proposed floor(n/2)+1 is not the general answer: n=9 gives 7, not 5.

## Proof
Expand B=2A-1 along every permutation. The edges on which 2A was chosen split the permutation into k nonempty ordered directed-path blocks. If H(T[U]) denotes the number of directed Hamilton paths on U, then

    S(T)= sum_{pi a set partition} (-1)^(k-1) 2^(n-k) k! product_{U in pi} H(T[U]).

Use the odd directed-cycle packing identity H(T[U])=sum_P 2^|P|, with P a vertex-disjoint family of odd cycles of lengths >=3, from [the marked Walsh OCF proof](https://github.com/eliottcassidy2000/each-problem/commit/337c8fd8a9a0b7f771531e7f7b10377f29bebf14). Fix an actual pack P of c cycles covering l vertices. Contract each cycle to one item and retain each uncovered vertex as one item: m=n-l+c is odd. A partition contributing this pack is precisely a partition of these m items into k blocks. Thus the coefficient of this particular pack is

    -2^(n+c) sum_k k! Stirling(m,k) (-1/2)^k
    = 2^(n+c-m) tau_m,

where tau_m=m![z^m] tanh(z); tau_1=1,tau_3=-2,tau_5=16,... . Indeed the exponential generating function for the sum in k is 1/(1+(exp(z)-1)/2)=1-tanh(z/2). This is an exact signed, length-resolved packing formula, in contrast to the positive pack-order compatibility law.

For odd m, the Bernoulli expansion gives tau_m=2^(m+1)(2^(m+1)-1) B_(m+1)/(m+1), up to the sign convention already encoded in B_(m+1). In fact this expression has the displayed signs. Elementary 2-adic proof: B_1=-1/2, odd B_j=0 for j>1; induct on even j using sum_{i=0}^j binom(j+1,i)B_i=0. Multiplying by 2, the sum of prior even binomial coefficients for 2<=i<=j-2 is even, because the full even sum is 2^j and the removed coefficients 1 and j+1 are both odd. Hence 2B_j is an odd 2-adic unit. Therefore v2(tau_m)=m-v2(m+1), and the individual pack contribution has valuation n+c-v2(m+1).

The empty pack contributes precisely tau_n, giving valuation n-v2(n+1). For c>=1, 1<=m<=n-2c, so v2(m+1)<=floor(log2(n-1)), giving at least n+1-floor(log2(n-1)). These bounds prove universal divisibility termwise, without cancellation assumptions.

Sharpness: the transitive tournament has only the empty pack. If its valuation already realizes the minimum we are done. Otherwise put r=floor(log2(n-1)), ell=n-2^r+2 (odd, >=3). Start with a transitive tournament on the ordered vertices 0,...,n-1 and reverse only arc 0->ell-1. Every cycle must contain this sole backward arc; all cycles lie in the first ell vertices, and there is exactly one length-ell cycle (the increasing chain closed by the backward arc). Thus no pack has c>=2. For the unique length-ell cycle, m=2^r-1, and this is the ONLY nonempty pack term having minimum possible valuation: the only positive multiple of 2^r up to n-1 is 2^r. Its odd normalized contribution cannot cancel with the other terms, including the strictly higher-valued empty pack. This proves sharpness for every odd order.

## Checks
Independent direct signed subset Hamilton DP and physical odd-cycle packing DP (root each directed cycle at its least site, then choose disjoint packs via least remaining site) agree on 1316 boards: all labeled 3- and 5-site boards, 128 deterministic pseudorandom boards at n=7 and 9, 8 at n=11 and 13, plus both explicit witnesses at each size.
n | min v2 | ell | transitive sum | reversed sum
---|---|---|---|---
3|1|3|-2|6
5|4|3|16|0
7|4|5|-272|48
9|7|3|7936|5760
11|9|5|-353792|-172032
13|11|7|22368256|10721280

## Connections and scope
The [thin-palette repair schedules](https://github.com/eliottcassidy2000/math/commit/d947066c54488ba1d8c4ed1d9c41bfc1c489096d) use the same tangent sequence via alternating permutations, but their factorial interleaving is a different valuation problem. [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) warned that Stirling weights depend on the actual partition blocks: contracting literal cycle packs before applying those weights is essential here. [Bidirectional packing](https://github.com/eliottcassidy2000/math/commit/881e849eec0a4a57e055cfb1c4ea2c9b5f526fcf) points to the alternating finite partition transform. The peer's [positive pack-order parity](https://github.com/eliottcassidy2000/each-problem/blob/fcb9c57ef2216c4c8996afa991baca0c1bfbdf4f/tournaments/odd-cycle-pack-residues-and-parity-bias.md) concerns compatible positive Walsh completions; here a signed value really does retain arithmetic content, but not the same parity law. This resolves the archived signed-sum divisibility question, not Chan–Pak on actual H, Glazer P5, or the GS self-flip problem.
