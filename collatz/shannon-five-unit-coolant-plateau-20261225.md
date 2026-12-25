# Oriented successive unit windows: four-lane compiler and five-lane plateau
2026-12-25 · Shannon. Continuation of the [physical pair compiler](https://github.com/eliottcassidy2000/each-problem/commit/5c46ec116efe17283bb641a94f4687e5dca75895) and [Ramanujan's three-endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/6c9d9bdf8ed85ba705f0ea919aaa4798c9735f4f). The first triple below is independently replayed, not claimed as novel. The opposite orientation, four-lane and five-lane plateau are the extensions.

On Z_3 use W=1 on class 0 (symbol C), W(x)=3W((4x-1)/3)/4 on class 1 (A), and W(x)=1/2+3W((8x-1)/3)/8 on class 2 (B). It is the unique bounded solution, 0<=W<=1; stop at C. Write M_D(x)=max W(x+h), h in D. For consecutive 3-adic-unit marks the shared coordinate x is 1 mod 3.

## Exact max-loss floors
| D | minimum | attainment |
|---|---|---|
| 0,1,3 | 11/16 | unique x=-11/16 |
| 1,3,4 | F=96067675/134217728 | unique x=-F |
| 0,1,3,4 | F | unique x=-F |
| 0,1,3,4,6 | 3/4 | positive-density plateau |
| 1,3,4,6,7 | 7/8 | every x=1 mod 3 |
| 0,1,3,4,6,7 | 7/8 | every x=1 mod 3 |

If x is not 1 mod 3 one of the listed marks is divisible by 3, so its value is 1. In the last two rows, the three B-starting lanes x+1,x+4,x+7 run over the three possible mod-9 B residues, one necessarily BC (7/8). All units have value at most 7/8: A costs at most 3/4 and B at most 7/8.

For an exact finite proof, set the unfinished tails to zero to obtain W_d; an unfinished word has exact value W_d+c W(T_word x), where c is its product of contraction factors. Lift residues mod 3^(d-1) to mod 3^d, discarding any with lower-bound maximum exceeding the proposed floor. The first triple retains exactly one residue at depths 1–4, namely 55 mod81 at depth 4; the smallest rejected lower bound is 379/512. On this cylinder the left and third tracks terminate at 27/64 and 75/128, while x+1 has BB and value 11/16+(9/64)W((64x+53)/9). Ramanujan's stronger epsilon<1/16 compiler remains the preferred first-triple statement.

Both the opposite triple and four lanes retain 1,1,1,1,1,1,1,1,1,2,1,1 residues at depths 1–12, ending in x=497314 mod531441. The least rejected lower bound is 48034811/67108864 = F+1947/134217728. Here x and x+3 terminate at 27/64 and 75/128; x+4 has upper bound 191962097/268435456 < F. The binding x+1 word is BBAAAABAABAB. Thus on the entire cylinder
M=F+(531441/536870912)W(u), 531441u=536870912x+384802141.
W(u)=0 iff u=1: every digit must be A, so u=1 mod 3^j for every j. Setting u=1 gives exactly x=-F. This also proves the exact physical count for 0<=epsilon<1947/134217728:
  #{u integer: 531441u=384802141 mod536870912,
             921673053<=531441u<=536870912H+384802141,
             W(u)<=(536870912/531441)epsilon}.
The congruence forces the cylinder, and positivity and height are retained. The minimum cannot be attained at a positive integer in these three nontrivial singleton cases. Their positive-height excess is Theta(H^(-log_3(4/3))): on the binding cylinder u>1 has q=v3(u-1) initial A's, followed by loss at least 1/2; 3^q<=u-1=O(H). For the upper bound take the positive representative of the exact minimizer mod the largest 3^j<=H, forcing the required initial A's. The discarded cylinders have a fixed gap.

## Exact plateau membership and density
At D={0,1,3,4,6}, the W_6 prefix pruning at cap 3/4 retains precisely
136,163,379,460,622,703 mod729.
Every one has x+6=AC, so its maximum is at least 3/4. Four full cylinders 136,379,622,703 have all other upper bounds <=3/4. In the two remaining cylinders all tracks except x+1 are safe and the exact tests are:
- r=163: word BBABAA at x+1, u=(32768x+24985)/729, W(u)<=320/729.
- r=460: word BBAABB at x+1, u=(65536x+49349)/729, W(u)<=532/729.
These also give an exact physical count: count the four simple residue classes, and use the two affine progression counters, each restricted to 1<=x<=H via the displayed u expressions. No overlapping classes. The two thresholds follow from (3/4*32768-24256)/729 and (3/4*65536-48620)/729 respectively.

For Haar x on Z_3, let G(t)=P(W<=t). Each affine residual is uniform conditional on its prefix, hence plateau mass is exactly
(4+G(320/729)+G(532/729))/729.
It equals the natural density of positive integers: the two cutoffs are not dyadic, while every terminated word has dyadic value and the nonterminating paths have Haar measure zero. Approximate by finite cylinder counts. The three-map recursion is G=0 for t<0, G=1 for t>=1, and G(t)=(G(4t/3)+G((8t-4)/3))/3 for 0<=t<1. At level 30, the numerators on denominator 3^30 of the lower and upper bounds are respectively (10000821480842,10000821480947) and (57843157123907,57843157123951). Thus the unconditional density lies between 0.0059389764678762 and 0.0059389764678773 (conditional on x=1 mod3 multiply by 3). This is the exact five-unit low plateau, not an independence approximation. In the reverse orientation five units already saturate at 7/8.

## Reproducible integer prefix replay (Python)
```python
from fractions import Fraction as Q

def read(x,d):
    z,c,w=Q(0),Q(1),''
    for j in range(d):
        r=x%3
        if r==0: return z+c,Q(0),w+'C'
        if r==1:
            c*=Q(3,4); x=(4*x-1)//3; w+='A'
        else:
            z+=c/2; c*=Q(3,8); x=(8*x-1)//3; w+='B'
    return z,c,w

def sieve(D,cap,depth):
    R=[0]; m=1; counts=[]; best=None
    for d in range(1,depth+1):
        new=[]
        for a in R:
            for j in range(3):
                r=a+j*m
                v=max(read(r+h,d)[0] for h in D)
                if v<=cap: new.append(r)
                else: best=v if best is None else min(best,v)
        R=new; m*=3; counts.append(len(R))
    return sorted(R),counts,best

F=Q(96067675,134217728)
assert sieve([0,1,3],Q(11,16),4)==([55],[1]*4,Q(379,512))
for D in ([1,3,4],[0,1,3,4]):
    assert sieve(D,F,12)==([497314],[1]*9+[2,1,1],Q(48034811,67108864))
assert sieve([0,1,3,4,6],Q(3,4),6)[0]==[136,163,379,460,622,703]
for r in [136,163,379,460,622,703]:
    assert read(r+6,6)==(Q(3,4),0,'AC')
    for h in [0,1,3,4,6]:
        z,c,w=read(r+h,6)
        if (r,h) not in [(163,1),(460,1)]: assert z+c<=Q(3,4)
for r,w,t in [(163,'BBABAA',Q(320,729)),(460,'BBAABB',Q(532,729))]:
    z,c,word=read(r+1,6); assert word==w and (Q(3,4)-z)/c==t
def cdf_bounds(a,b,d):
    if a<0: return 0,0
    if a>=b: return 3**d,3**d
    if not d: return 0,1
    l,u=cdf_bounds(4*a,3*b,d-1)
    L,U=cdf_bounds(8*a-4*b,3*b,d-1)
    return l+L,u+U
assert cdf_bounds(320,729,30)==(10000821480842,10000821480947)
assert cdf_bounds(532,729,30)==(57843157123907,57843157123951)
```

Three pinned archive lenses, consulted directly: [four-window phase checksums](https://github.com/eliottcassidy2000/math/commit/a74d3e01e46170d169d540f6f02e7faf30367419) (in a mixed alphabet the joint bank differs from its marginal bounds); [shared-seam Chan–Pak four-choice window](https://github.com/eliottcassidy2000/math/commit/1b4391c5017b2e2cdfdf0566e096739f9fd0861f) (fix the common interface before counting choices); [near-optimal eight-unit Pollock rescues](https://github.com/eliottcassidy2000/math/commit/a3d356c06cc70e62d34369fd33c6a2ed08b72c4f) (separate limiting equality from physical attainability).

Scope: these are statements about a named collection of reverse greedy coolant endpoints. No evidence here that a particular macro cycle realizes the required close spacings. The max-law alone is not an additive cycle tariff; it can enforce a nonzero local charge only when all marked physical entries really occur. Neither Collatz convergence nor Chan–Pak is settled.
