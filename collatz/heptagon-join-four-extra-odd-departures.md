# A heptagon rival beyond the root: exact first cost on starts divisible by three

Let T(x)=x/2 on evens and (3x+1)/2 on odds. Take k≥1, q≥7 integral and X=2^(11k)q, x=X−17. Along the first 11k shortcuts, count the odd departures of a second path to the same vertex **minus** those used by the x-path. The second path must start at a positive integer strictly below x. The [all-lap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea) excludes nonpositive excess. One extra odd step can pay for an ordinary incoming edge to x itself; that is not an independent join.

**Exact next test.** With excess one every such rival goes through x. If 3|x, no excess 1,2,3 works and excess 4 occurs iff

    x ≡ 60 mod 81.

In the positive case w=(64x−33)/81 is an odd smaller start with

    T^5(w)=2x+1,      T^12(w)=T^6(x)=243X/64−61.

The two arrivals use nine and five odd departures respectively, with distinct immediate incoming edges. The join occurs inside the first lap regardless of k. A smaller source cannot visit x itself since 3|x: tracing back through halvings would require a larger source, and an odd shortcut never lands at a multiple of three. For example x=57327, w=45295, common value 217667.

## Finite cutoff independent of lap count

Extend any meeting along the reference suffix through y=3^(7k)q−17, preserving the excess d. Strip leading halvings of the smaller source. Cut its path just before the final 7k odd departures, at an odd site z. Earlier it used d odd departures. Thus

    z+1 ≤ (3/2)^d (w+1) ≤ (3/2)^d x

by the exact shortcut rule, with w the smaller start. If the meeting is before the first reference odd departure it is just a visit to x. Otherwise z initiates the equal-odd-count comparison.

By the [negative founder calculation, §1](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7), z=2^δ X−h with h≤(102/5)·2^δ. Indeed invert the last 7k odd blocks from −17: the difference at each inverse step is even and integral since the initial difference is divisible by 3^(7k). This works also when q is odd and the actual final y is even: the last exponent then means the halvings used up to y, not up to a further odd site. The negative terminal site −17 is odd and its inverse magnitudes have exact exponents. The negative path is either the original one (z=x), or has h≥21, so δ≥1. The cited bound is independent of q. For d≤4 the displayed inequality excludes δ≥3, since 8(X−102/5)>(3/2)^4 x.

The complete founder list at δ≤2 is

    (δ,h,first odd index entering the negative cycle)
    (0,17,0), (1,33,5), (2,67,1).

For reproducibility the bound h≤81 suffices; use the conservative 4320-step cutoff from the cited product estimate for δ≤11. Once the orbit enters the named cycle, its phase must agree with the odd index modulo seven because it ends at 17 after 7k odd steps. The numerical cap on k need never be set.

```python
V=[17,25,37,55,41,61,91]
E=[1,1,1,2,1,1,4]
hits=[]
for h in range(1,82,2):
    a=h; delta=0
    for s in range(4321):
        if a in V:
            if a==V[s%7] and delta<=2: hits.append((delta,h,s))
            break
        if a in (1,5,7):break
        y=3*a-1; e=(y&-y).bit_length()-1
        delta+=e-E[s%7]; a=y>>e
assert hits==[(0,17,0),(1,33,5),(2,67,1)]
```

Thus z can only be x, 2x+1 or 4x+1. The first size inequality excludes the latter two at d=1. For 3|x the first case is impossible. Both remaining z are 1 mod 3, so the closest odd predecessor must cost at least two halvings rather than one. Hence z+1 ≤ (3/2)^d x / 2 + 1/2, using (3u+1)/4+1 = 3(u+1)/4+1/2. This excludes both through d=3 and excludes 4x+1 through d=4. At d=4 any additional halving also excludes 2x+1, since replacing one ordinary shortcut by a two-halving block costs another factor two up to a bounded additive term: each block with e≥1 satisfies v+1≤3(u+1)/2^e+1, so with six total halvings z+1≤81x/64+1+3/2+9/4+27/8.

The forward exponent word must therefore be (1,1,1,2), giving z=(81w+65)/32. Inverting at z=2x+1 yields the claimed congruence and w. Conversely it gives an odd integer, with every inversion legal (inverting the last formula, the intermediate numerators are divisible by the required powers of three, and every predecessor is odd). The founder 33 follows 33→49→73→109→163→61 in negative magnitudes with valuation string (1,1,1,1,3). The original 17 reaches 61 with (1,1,1,2,1). The last arrival of the new path is from twice the endpoint; the original last departure is odd. This proves the two clock readings. No earlier drop occurs on the reference prefix, by its positive partial slopes.

## On the prescribed power-of-two exit family

For [the direct exit](https://github.com/eliottcassidy2000/each-problem/commit/760491978a9331a63bb914b5d8eb5a2132c4f755) set q=(2^e+17)/3^(7k). At fixed k the admissible e form one class modulo D=2·3^(7k−1), because 2 has that order by lifting 4−1. As e advances by D, q runs through every residue mod 81 exactly once per 81 consecutive admissible exponents. Indeed the difference between values t steps apart has 3-adic valuation v₃(t) by the same lifting identity. So exactly one of these 81 clocks gives the new root-free d=4 class. This statement concerns a progression of exit clocks; it is not a frequency assertion about least exponents across k or a proof of convergence.
