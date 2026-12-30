# Heptagon pressure with arbitrary cooling runs and long near-critical debt

2026-12-30. Extends the [F/G/C_a source fence](https://github.com/eliottcassidy2000/each-problem/commit/df6564987942bef2809b34c2149e73e4dbb7ca3f) and the [two-balanced-block inverse tile bank](https://github.com/eliottcassidy2000/each-problem/commit/8da2d0044b1c63a454ae773b844e4fc057cea278). This is a physical restricted-grammar result, not unrestricted Collatz.

Let the accelerated odd map be A(x)=(3x+1)/2^a on positive odd x, with exact valuation a=v2(3x+1). A block with m odds, k halvings has slope 3^m/2^k. Use the following alphabet of actual valuation blocks:

1. F=(1,2), G=(1,1,1,2,1,1,4), the two expanding negative-cycle return words.
2. EVERY first-run word R_(m,k)=(1 repeated m-1 times, a) with a>=2, k=m-1+a, and k>=ceil(m log2 3). Thus every net-cooling first-run block of arbitrary length and final valuation is allowed.
3. In addition, for m>=16 allow R_(m,k) whenever k>=ceil(m log2 3)-floor(m/16). These include mildly expanding blocks allowed a deficit of up to floor(m/16) halvings from the critical slope boundary. The threshold is computed by comparing integer powers, not floating logarithms.

Duplicates in the alphabet are removed. All first-run words end at the first valuation greater than one. Their accelerated words form a prefix code, and F/G have no conflict: F is a net-expanding first-run word not among 2; G begins with the excluded expanding run (1,1,1,2), neither 2 nor 3. A directly cooling step is m=1. Long net-cooling words that initially grow by (3/2)^(m-1) are included without any fixed cap. This is a genuinely larger grammar than F,G and C_a.

**Theorem.** Among positive odd x<=X, at most O(X^(1/2)) have a legal grammar prefix reaching the binary-halving budget L=ceil(log2 upper endpoint of their dyadic shell), while all complete block checkpoints *before the crossing block* remain at least x. In particular this bounds all indefinitely grammar-confined no-drop roots. It does not require a drop test after the last block, whose length may be enormous.

## 1. Exact square-root tilted pressure

For a block weight

    w(m,k)=2^(-k/2) (3^m/2^k)^5 = 3^(5m) / 2^(11k/2),

its square is rational. Let x0=2^(-11/2) < 23/1000. For any fixed m, summing over consecutive k>=K gives w(m,K)/(1-x0).

Integer-checkable six-decimal upper bounds for w(F),w(G) are 637115/1000000 and 30686/1000000. The first twenty minimal cooling valuations k_m=ceil(m log2 3) and the upper bounds U_m for 10^6 w(m,k_m) are:

    m  k_m   U_m
    1   2    118653
    2   4    14079
    3   5    75596
    4   7    8970
    5   8    48163
    6  10    5715
    7  12    679
    8  13    3641
    9  15    432
   10  16    2320
   11  18    276
   12  20    33
   13  21    176
   14  23    21
   15  24    112
   16  26    14
   17  27    72
   18  29    9
   19  31    2
   20  32    6

Sum U_m=278969. Check every bound by 3^(10m)10^12<=U_m² 2^(11 k_m). For the remaining net-cooling terms w(m,k_m)<=3^(-m/2)<(3/5)^m, so the tail starting m=21 is <60/10^6 (integer geometric comparison).

For the expanded m>=16 bank, at minimal allowed cost K_m,

    w(m,K_m) <= 3^(-m/2) 2^((11/2) floor(m/16))
               <= (2^(11/32)/sqrt(3))^m < (3/4)^m.

The last comparison is the exact inequality 2^75<3^48. Sum from m=16 to infinity to obtain <4(3/4)^16. We deliberately double-count net-cooling letters there for a safe upper bound. Combining the entire infinite bank,

    P <= 667801/1000000
       + [279029/1000000+4(3/4)^16]/(977/1000)
       = 4172822549401249792/4196183048192000000
       < 995/1000 < 1.

This is an exact rational pressure certificate, despite both the arbitrary cooling length and the increasing allowance for near-critical expansion. There is no probabilistic independence assumption.

## 2. A terminal-parent argument that works for unbounded rising *and* cooling lengths

The usual bounded-overshoot proof stops at full blocks, with a problem here: the last block may contain an arbitrarily long initial run of ones, and its partial-prefix weight need not be dominated by the tail weights. Instead count only the **last complete parent** and its possible partial terminal parity strings.

For shell [Y,2Y), L=ceil(log2(2Y)), let a complete grammar prefix of cumulative cost K<L be physically realized with each complete checkpoint >= the seed x>=Y. The first-run block obeys

    A_a(A_1^(m-1)(x)) = (3^m/2^k)(x+1)-2/2^a,

so its affine constant divided by its slope is <1. The same ratio is 5/9 for F and 2363/2187<2 for G. Therefore across all complete blocks, as long as every checkpoint stays >=x, the actual net ratio is at most the product of slopes times (1+2/Y)^(K/2), since each block has cost at least two. A nondecreasing endpoint implies

    product slope >= (1+2/Y)^(-K/2),

and the prefix has weight at least

    2^(-K/2)(1+2/Y)^(-5K/2) >= c 2^(-K/2)

for an absolute c>0 (K<=L, L=O(log Y); small Y can be absorbed into c).

All grammar prefixes of a prescribed cost K are an antichain of the weighted prefix tree, whose total weight is <=1. Hence the number of complete parents with a surviving physical lift is <=c^(-1)2^(K/2). This statement includes K=0, the empty parent.

Set h=L-K. Every terminal first-run block has shortcut parity string 1^m 0^(a-1). Its first h symbols (if the block reaches the budget) are always of the form 1^b 0^(h-b), with 1<=b<=h. Independently of how large m or a is, that gives at most h distinct partial strings. The extra G contributes at most one possible h-prefix (only if h<=11); F is already a first-run string. Thus each parent has at most h+1 terminal partial words to test.

Each parent plus partial string gives exactly one shortcut parity address modulo 2^L, with at most one positive integer in [Y,2Y). We do not require the block to be completed inside the tested interval, nor claim that every truncated candidate can be completed legally. This is an upper bound for ALL legal grammar prefixes that reach the threshold. Summing over K<L gives

    #starts <= c^(-1) sum_(K<L) (L-K+1) 2^(K/2)
             <= C 2^(L/2),

because sum_(h>=1) (h+1)2^(-h/2)<infinity. Sum over dyadic shells. QED.

The proof never prices an unbounded terminal rising run as though it had already paid its final high valuation. This terminal-parent lemma works for other countable alphabets with a fixed power pressure and at most polynomially many partial terminal strings per remaining binary budget.

## 3. Native replay

Scan the 131,071 odd starts 3<=x<2^18, use exact BigInt accelerated valuation, parse F/G or a first-run letter satisfying the two cost cutoffs, and stop at the first whole block meeting the dyadic budget. Reject any intermediate odd checkpoint below x (this replay is stricter than the theorem's preterminal-checkpoint definition). 308,441 actual odd steps tested. Twelve finite-horizon survivors:

    539       F, (m,k)=(5,8)
    8175      G,F
    10907     F,G
    14331     F,F,F,(3,5)
    43675     F,G,(3,5)
    53787     F,(5,8),(5,8)
    73711     G,F,F
    81915     F,F,F,F,(4,7)
    84219     F,F,(5,8),F
    98043     F,F,(3,5),F,F
    126203    F,F,G
    139247    G,F,(3,5)

None is asserted to be an infinite survivor. Several use an initial rising run and a larger final cooling exponent inside a single letter, so the enlarged grammar is physically nontrivial.

## 4. Scope and next gate

Every long first-run block with near-critical aggregate cost is now legal in the grammar, even if its actual first many steps rise. Every 7/4-paid first-run block is included (since 7/4>log2 3). A trajectory avoiding this grammar must still encounter expanding patterns outside F,G: a short first-run expansion, or for m>=16 one with binary budget less than ceil(m log2 3)-floor(m/16). The theorem does not rule out these grammar exits, nor any sparse exceptional integer inside the admitted language. To establish pointwise descent one needs a named smaller-owner contact or an additional argument eliminating the possible infinite grammar-confined roots.

The terminal-parent argument, rather than unrestricted group closure, is what preserves the actual dyadic addresses.
