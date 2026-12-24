# All-scale closure of the one-hole AP12 / two-tail multi-killer stratum

Rotation 3687, [Boxeph S22 checkpoint](https://github.com/eliottcassidy2000/math/commit/4436983e78fd4c4a22656e2c65938b2eea177712), [actual HYP-6295 stub at frozen archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-6295-multikiller-stratum-census-and-poisoned-ruler.md). The source proposes a census but supplies no proof yet. Here is a finite exact compiler with a genuinely unbounded conclusion for that named stratum.

Let B_x={1,...,12} minus {x}, 1<=x<=12, rho=1/13, d=2rho. Let V=g B_x union {s,t} be 13 distinct positive speeds, primitive. Exclude the case where a tail equals gx (completion of the AP12 core, already a separate stratum). Then **every such primitive divisibility-covering chart has M>1/13**. For g=1, the conclusion is established by an exact finite enumeration (20 noncovering exceptions at M<=1/13). For g>=2, even without divisibility covering the strict conclusion holds. No bound on the largest speed is assumed.

## 1. Unbounded tails reduce to finite strips

Define C_x as the open safe components for B_x at rho. Every component is computed by sorting rational endpoints (13k±1)/(13v) and testing its midpoint. No intervals are discarded except those that fail the strict inequalities. Let L_x be the largest component length. For a single tail of speed w, each closed danger component has length d/w. Thus a nonempty open component of length L cannot be covered by it unless w<=d/L.

For two tails w1<=w2, integral over any interval I of the danger indicator for w satisfies

    integral_I 1[||w u||<=rho] du <= d |I| + d(1-d)/w.

Proof: the centered periodic antiderivative of 1[||u||<=rho]-d has oscillation d(1-d). Hence if both tails cover the largest component of length L, then (1-2d)L <= 2d(1-d)/w1. It suffices to enumerate w1<= floor(44/(117 L)). Compute residual components after subtracting w1, then cap w2<=floor(d/L_res) with L_res their largest length. All tested first-tail residuals are nonempty. No arbitrary ambient cutoff is used.

## 2. Exact unscaled census

For g=1 excluding the hole completion, both tails >=13. The following table gives x, L_x, cap for first tail, maximum second cap, actual candidates tested, and the g=2 cap and tests in section 3.

|x|L_x|first cap|max second cap|g=1 tests|g=2 cap|g=2 tests|
|--:|--:|--:|--:|--:|--:|--:|
|1|1/26|9|0|0|8|6|
|2|1/52|19|27|12|16|28|
|3|1/78|29|16|1|24|66|
|4|1/104|39|54|51|32|120|
|5|1/130|48|28|40|40|190|
|6|1/156|58|88|367|48|276|
|7|1/52|19|28|14|16|28|
|8|2/143|26|32|16|22|55|
|9|1/65|24|36|21|20|45|
|10|1/91|34|40|47|28|91|
|11|1/117|44|44|43|36|153|
|12|1/143|53|70|235|44|231|

847 pairs tested. Exact exceptions to strict >1/13:
- x=6: (13,69) M=3/40; (17,19),(19,23),(19,29),(19,40),(19,46),(19,69),(32,69) each M=1/13.
- x=10: (13,20) M=2/27; (20,23),(20,36) M=1/13.
- x=12: (13,24) M=1/14; (13,36) M=3/41; (13,48) M=4/53; (13,60),(24,25),(24,38),(25,36),(25,48),(25,60) M=1/13.

All 20 fail DC (test every divisor q=2,...,14 for a multiple in V). In particular the proposed two-killer shapes s=13a,t=14b (no multiple 182) have **zero survivors at any height**: all 22 candidate pairs fail even before applying the remaining DC conditions. The largest second cap in this restricted search is 88. This closes the explicit one-hole shape and its x=12 14-far ladder, not the unrestricted multi-killer conjecture.

## 3. Hidden dyadic seam, g=2

Suppose both tails odd. Over each core-safe u, the two lifts t_j=(u+j)/2 each must be killed if M<=rho. Each odd tail can kill at most one, since the phases differ by 1/2. Consequently every u in every C_x must satisfy ||s u||<=2rho AND ||t u||<=2rho: an odd tail kills at least one lift iff its doubled phase is within 2rho of an integer. On a connected component of length L, each of s,t is at most 4rho/L, because the whole component must fit one connected doubled-danger arc. This is a different cutoff from the unscaled two-tail moment. It covers odd tails even below 13.

1289 distinct positive odd pairs inside these derived square caps were checked by exact interval subtraction on 2 B_x. No survivors. Therefore every dyadic chart with two detuned tails is strictly above 1/13.

## 4. All g>=3, no search

If neither tail is divisible by g, its phase across the g lifts of a fixed core-safe u runs uniformly through a translated cyclic subgroup of order ell=g/gcd(g,s)>=2. The dangerous fraction (closed danger, since strict safety sought) is <= (floor(2rho ell)+1)/ell. For ell=2 this is 1/2; for ell>=3 it is <=1/3 (verify ell=3,...,6 directly, ell>=7 by 2/13+1/ell<=1/3). Primitivity implies lcm(ell_s,ell_t)=g, since gcd(B_x)=1. Thus at least one order is >=3, and joint danger fraction <=5/6<1. Choose any u in the nonempty C_x: some lift has both detuned tails strictly safe.

In fact at height 1/12, the open-danger counts are <=ceil(ell/6)/ell, still <=1/3 for ell>=3 and <=1/2 for ell=2. Since maximin of B_x is at least 1/12 (its exact maxima for x=1,...,12 are 1/7,2/15,1/8,2/17,1/9,2/19,1/7,1/8,1/9,1/10,1/11,1/12), same argument yields M>=1/12 for all these g>=3 charts with both tails detuned.

If one tail s=g b is divisible by g, b is neither x nor an element of B_x, so b>=13. The one-tail compiler from section 1 already proves B_x union {b} has a nonempty strict-safe component for EVERY b>=13: b>d/L_x cannot cover; every smaller b lies inside the first-tail cap and had nonempty residual. The other tail is coprime to g by primitivity and therefore cannot kill all g lifts. This also handles g=2 with one detuned tail. Both tails divisible by g is excluded by primitivity when g>=2. This completes the scale partition.

## 5. Exact interval replay

The following pseudocode (rational arithmetic, no floating comparisons) suffices to reproduce both censuses:

    components(B):
        E={0,1} union {(13k±1)/(13v) in (0,1): v in B, 0<=k<=v}
        return consecutive intervals (a,b) in sorted E where
               min_{v in B} ||v(a+b)/2|| > 1/13
    subtract(C,w):
        for (a,b) in C:
            for integer j from max(0,floor(w*a)-1) to min(w,floor(w*b)+1):
                l=max(a,(j+1/13)/w); r=min(b,(j+1-1/13)/w)
                if l<r: yield (l,r)
    for x=1..12:
        C=components(B_x); L=max component length
        for s=13..floor(44/(117L)):
            R=subtract(C,s); assert R nonempty
            for t=s+1..floor((2/13)/max length(R)):
                if subtract(R,t) empty: record x,s,t and exact M,DC
        for odd 1<=s<t<=floor(4/(13L)):
            if subtract(subtract(components(2 B_x),s),t) empty: record

For exact M exception evaluation use all pair-sum times k/(a+b), guaranteed by THM-722 under mixed normalized parity. All exception families have both odd/even speeds. Pure Fraction replay gave table and exceptions above. Restricting first/second to 13- and 14-multiples in either order gave 22 exact tests and no hits.

## 6. Structural source layers

- [Gauss first-kill necklace packed frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-first-kill-necklace-packed-frontier.md) suggests the named first-tail residual frontier: carry the actual surviving connected components; no pooled global counter. Analogy is local elimination, not equality with Rule30 dynamics.
- [Active normal fan / deferred divisor compiler](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s182-normal-fan-to-deferred-divisor-compiler.md) explicitly proposes pricing the maximum surviving open component by periodic indicator mass. Here its two-tail implementation closes all scales of a concrete stratum.
- [13: two-edge width and two-grid hypotenuse](https://github.com/eliottcassidy2000/numerology/blob/main/13/two-edge-width-and-two-grid-hypotenuse.md) distinguishes one-sided repair from two-edge repair. The dyadic seam here literally requires both opposite lifts to be covered, leading to doubled danger and a width cap. Numerical echo only.
- Peer Gauss S18's cross-scale dyadic charge interleaving emphasizes that a paired scale is not a same-scale cancellation. The g=2 proof similarly uses both physical lifts before concluding both named tails must carry a danger receipt, whereas g>=3 has a simple union deficit.

Remaining: arbitrary 11-speeds cores with no AP12-minus-one structure, and larger multi-killer families. The source's poisoned min/max ruler is not needed in this stratum; a strict-safe component plus cyclic lift budget replaces it.
