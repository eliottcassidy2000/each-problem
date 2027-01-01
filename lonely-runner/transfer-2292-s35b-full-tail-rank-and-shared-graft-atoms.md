# S35b transfer: the full one-replacement rank bank and shared graft atoms

**Scope:** The 78 fixed AP two-hole bases, every integer added clock r>=14, clearance 1/14. Exact ranked minima, sharp periodic threshold certificates, and an addressed decomposition of doubling replacements. No claim about arbitrary twelve-speed cores or more replacement tails.

## Source

[THM-543](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-543-lrc14-one-replacement-ap-tail.md), [actual script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_one_replacement_ap_tail_theorem_codex_s35.py), and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_one_replacement_ap_tail_theorem_codex_s35.out) prove the unique below-Q row (6,10,20) for Q=426/35035 by 3277 exact finite checks. That threshold theorem has source priority. The present extension builds on the exact [S35 periodic endpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/ae4be624e68e30a10c1c919037fa5deddf6d8be6) and [S32 full named bad-mask law](https://github.com/eliottcassidy2000/each-problem/commit/5de6218acd7c200f5707789b2aa189c59f54e160), extends their rank and mask structures to every two-hole base, and distinguishes a common graft bubble from a pair-specific one.

## 1. Exact finite rank compiler for the infinite family

Write B_ab=[1,13] minus {a,b}, F_ab(r)=measure(G(B_ab union {r})), and D_ab=lcm(14, reduced endpoints of G(B_ab)). The S35 identity applies unchanged: for scaled grid endpoints (l,u), L=sum(u-l), and psi_D(x)=7[min(v,D/14)+max(0,v-13D/14)]-v where v=x mod D,

    F_ab(r)= [6 L r + P_ab(r)]/(7 D r),
    P_ab(r)=sum (psi_D(r l)-psi_D(r u)).

P is odd with period dividing D. Proof is the exact primitive of the centered periodic danger comb on physical components. Full period scans for the 78 bases total 21,105,784 residues; every least period equals D. Let A_ab=-min(P)/(7D). Every coefficient attains both signs and the bound |r(F-6M/7)|<=A_ab is sharp. The source threshold Q therefore needs only r<ceil(A_ab/(6M/7-Q)), leaving **479** finite tests, of which 191 were the central-hole slice covered previously; 32 bases need no finite rows. The largest cutoff is still (6,10), but is now 56 instead of 148. The largest absolute coefficient tariff is instead 192859/135828 at (5,13), D388080, minimizing residue70690. Thus the largest drift and the hardest threshold are genuinely different marked bases.

For any proposed second distinct value S<6M/7, all r>A_ab/(6M/7-S) have F_ab(r)>S. For rank certification, start with r=14..128 and take the second distinct value, then scan to the strict cutoff as needed. Same for minimum under a restriction such as r not in {2a,2b}. This gives all-height exact extrema, not just the finite best beneath the original Q. An independent scan using the weaker universal error 6c/(49r) confirms every first/second rank. It also certifies the top global rows by testing against 1/50, safely below all asymptotic mean values.

Compact census: a,b | D | P_min | number of minimizing residues | threshold cutoff | r:first value | r:second distinct value

    1,2 | 2184 | -5746 | 1 | 4 | 17:19/204 | 19:1979/20748
    1,3 | 1092 | -3470 | 2 | 6 | 17:725/9282 | 20:227/2730
    1,4 | 16016 | -65088 | 1 | 9 | 19:463/6916 | 15:53/780
    1,5 | 40040 | -208480 | 1 | 10 | 19:849/10868 | 16:599/7280
    1,6 | 24024 | -101064 | 1 | 11 | 17:355/6188 | 15:303/5005
    1,7 | 720720 | -4161048 | 1 | 7 | 14:4319/51480 | 21:254531/2522520
    1,8 | 84084 | -341140 | 1 | 7 | 16:1649/25872 | 24:6803/84084
    1,9 | 112112 | -607484 | 1 | 8 | 18:27/392 | 27:45473/504504
    1,10 | 252252 | -1045642 | 1 | 9 | 20:57/980 | 30:1633/24255
    1,11 | 152880 | -1231576 | 1 | 12 | 22:107/1540 | 33:5449/64680
    1,12 | 140140 | -557778 | 1 | 10 | 24:5/84 | 48:121/1960
    1,13 | 388080 | -3181728 | 1 | 15 | 26:6/91 | 52:79/1092
    2,3 | 2184 | -8176 | 1 | 12 | 17:709/18564 | 19:887/20748
    2,4 | 48048 | -220040 | 1 | 15 | 19:781/20748 | 21:7253/168168
    2,5 | 40040 | -222560 | 1 | 18 | 19:54/1463 | 21:32/735
    2,6 | 24024 | -109512 | 1 | 32 | 17:27/1547 | 23:43/2093
    2,7 | 720720 | -4414488 | 1 | 11 | 14:133421/2522520 | 21:150581/2522520
    2,8 | 168168 | -741416 | 1 | 13 | 16:13583/336336 | 32:33403/672672
    2,9 | 112112 | -600092 | 1 | 12 | 18:1997/45864 | 27:76051/1513512
    2,10 | 504504 | -2325518 | 1 | 20 | 20:199/6370 | 30:3067/97020
    2,11 | 152880 | -1285336 | 1 | 18 | 22:59/1430 | 33:14489/280280
    2,12 | 280280 | -1245686 | 1 | 27 | 36:3/130 | 17:11199/476476
    2,13 | 388080 | -3070848 | 1 | 24 | 26:15/364 | 52:23/546
    3,4 | 48048 | -258544 | 1 | 18 | 19:113/2964 | 17:8423/204204
    3,5 | 120120 | -719160 | 1 | 17 | 19:11251/228228 | 17:13579/255255
    3,6 | 72072 | -384228 | 1 | 18 | 17:335/7956 | 31:48197/1117116
    3,7 | 720720 | -4723368 | 1 | 10 | 14:19013/360360 | 21,28:210311/2522520
    3,8 | 84084 | -407940 | 1 | 12 | 16:185/4312 | 24:2593/42042
    3,9 | 336336 | -1992562 | 1 | 12 | 18:2459/45864 | 27:33769/504504
    3,10 | 252252 | -1406372 | 1 | 19 | 20:1033/38220 | 17:6553/153153
    3,11 | 152880 | -1248936 | 1 | 16 | 22:329/8580 | 33:51937/840840
    3,12 | 420420 | -2155868 | 1 | 23 | 17:11537/357357 | 60:653/19110
    3,13 | 388080 | -3366528 | 1 | 22 | 26:4/91 | 52:5/91
    4,5 | 80080 | -534560 | 1 | 25 | 19:614/19019 | 42:547/15015
    4,6 | 48048 | -272688 | 1 | 52 | 46:335/23023 | 19:911/57057
    4,7 | 720720 | -5042928 | 1 | 13 | 14:118301/2522520 | 21:72763/1261260
    4,8 | 168168 | -958360 | 1 | 15 | 16:15571/336336 | 24:31/539
    4,9 | 112112 | -631004 | 7 | 14 | 18:18943/504504 | 27:515/11466
    4,10 | 1009008 | -6043288 | 1 | 30 | 20:1769/70070 | 30:32479/1261260
    4,11 | 152880 | -1197976 | 1 | 18 | 22:771/20020 | 33:1658/35035
    4,12 | 560560 | -3340832 | 1 | 45 | 19:7823/380380 | 42,84:9577/420420
    4,13 | 388080 | -3625248 | 1 | 30 | 26:141/4004 | 39:163/4004
    5,6 | 120120 | -884520 | 1 | 41 | 19:163/6006 | 52:12/385
    5,7 | 720720 | -6187580 | 1 | 14 | 14:17471/360360 | 21:35317/504504
    5,8 | 840840 | -6059660 | 1 | 18 | 16:32687/840840 | 24:8251/168168
    5,9 | 560560 | -4775380 | 1 | 18 | 18:8507/194040 | 27:430109/7567560
    5,10 | 504504 | -2680392 | 1 | 9 | 20:4597/70070 | 15:9077/114660
    5,11 | 152880 | -1451320 | 1 | 18 | 22:129/2860 | 33:43607/840840
    5,12 | 140140 | -846120 | 1 | 25 | 24:101/3003 | 17:22936/595595
    5,13 | 388080 | -3857180 | 1 | 26 | 26:809/20020 | 52:703/15015
    6,7 | 720720 | -5191368 | 1 | 16 | 14:77771/2522520 | 21:129251/2522520
    6,8 | 168168 | -961848 | 1 | 25 | 16:6163/336336 | 24:207/7007
    6,9 | 336336 | -2179620 | 1 | 21 | 18:10837/504504 | 27:17557/504504
    6,10 | 504504 | -3043248 | 1 | 56 | 20:3859/420420 | 30:4282/315315
    6,11 | 152880 | -1248936 | 2 | 22 | 22:1543/60060 | 33:30377/840840
    6,12 | 70070 | -319384 | 1 | 26 | 24:241/12012 | 36:71/2860
    6,13 | 388080 | -3096456 | 4 | 36 | 26:115/6006 | 39,52:74/3003
    7,8 | 360360 | -2115972 | 1 | 9 | 14:88813/1261260 | 21:2257/25740
    7,9 | 240240 | -1556256 | 1 | 9 | 14:1132/15015 | 18:44/455
    7,10 | 144144 | -867048 | 1 | 11 | 14:26687/504504 | 21:5105/72072
    7,11 | 65520 | -539928 | 4 | 10 | 14:67/819 | 22:4057/45045
    7,12 | 720720 | -4334902 | 2 | 12 | 14:109313/2522520 | 21:160793/2522520
    7,13 | 55440 | -511456 | 1 | 14 | 14:194/3465 | 21:2377/27720
    8,9 | 28028 | -142186 | 1 | 9 | 18:8131/126126 | 16:3819/56056
    8,10 | 126126 | -686232 | 1 | 17 | 16:34577/1009008 | 40:12841/315315
    8,11 | 76440 | -588102 | 1 | 13 | 22:26371/420420 | 33:9267/140140
    8,12 | 210210 | -1090804 | 2 | 21 | 24:899/42042 | 16:3413/152880
    8,13 | 194040 | -1670046 | 2 | 20 | 16:19489/388080 | 39:2285/42042
    9,10 | 112112 | -559106 | 1 | 11 | 18:22885/504504 | 27:79663/1513512
    9,11 | 50960 | -407472 | 1 | 12 | 22:1583/21560 | 18:3049/38220
    9,12 | 560560 | -3545224 | 2 | 19 | 18:64277/2522520 | 36:89227/2522520
    9,13 | 129360 | -1277760 | 1 | 19 | 18:1739/32340 | 27:17443/291060
    10,11 | 458640 | -3698552 | 1 | 17 | 22:52513/1261260 | 33:10007/194040
    10,12 | 630630 | -3610240 | 1 | 44 | 20:1847/140140 | 30:11087/630630
    10,13 | 388080 | -3366944 | 1 | 27 | 26:2213/63063 | 39:1501/42042
    11,12 | 152880 | -1221690 | 1 | 20 | 22:4161/140140 | 33:35561/840840
    11,13 | 35280 | -338868 | 4 | 18 | 22:3293/64680 | 33:1528/24255
    12,13 | 388080 | -3474744 | 1 | 36 | 26:811/35035 | 39:2007/70070

Minimizing-residue multiplicities are 68 bases with 1, 6 with 2, 3 with 4, and 1 with 7. The sevenfold case (4,9) has D112112, min P=-631004, minima at 2958,23342,43726,64110,74302,84494,94686, sharp tariff14341/17836 and exact least period D. Its extrema do not arise from a shorter uniform coefficient period.

All 78 first minima are unique. The only ties at the second distinct value are (3,7) with r21,28; (4,12) with r42,84; and (6,13) with r39,52. All ranks were independently certified with integer rational comparison and strict lower tails.

## 2. Global ranks, exact threshold transitions, and doubling rule

The complete all-height list of rows whose F_ab(r)<1/50 is the following, in strictly increasing order. The exact signed lower bound gives 877 candidate rows across all 78 bases for this level; independent direct primitive certification also agrees.

    1. (6,10,20): 3859/420420
    2. (10,12,20): 1847/140140
    3. (6,10,30): 4282/315315
    4. (6,10,40): 2669/194040
    5. (4,6,46): 335/23023
    6. (4,6,19): 911/57057
    7. (4,6,23): 3109/184184
    8. (2,6,17): 27/1547
    9. (10,12,30): 11087/630630
    10. (10,12,60): 11339/630630
    11. (6,10,50): 114053/6306300
    12. (6,8,16): 6163/336336
    13. (4,6,42): 1579/84084
    14. (4,6,38): 335/17556
    15. (6,13,26): 115/6006
    16. (4,6,50): 5897/300300

In particular:

- Unique winner (6,10,20) is known; global second (10,12,20) is exactly Q+1/980, so the gap from the winner is 841/210210.
- Global first non-doubling tail (r neither 2a nor 2b) is (6,10,30), 4282/315315.
- The first noncentral pair (neither hole 6) is the global second, and its old drop-6 survivor is zero.
- Among pairs having hole 6, the first row with positive old-mouth damage is (6,10,40), with total 2669/194040=Q+115/72072, old survivor 43/10920, hence old damage 13/3080. This follows immediately from the complete low-mass list and old-survivor evaluation of its first central rows. The earlier central rows (6,10,20) and (6,10,30) retain U exactly.
- Exactly 60 of the 78 pairwise global minimizing tails are a literal doubling of a deleted speed. The 18 exceptions (a,b,r) are

    (1,2,17)
    (1,3,17)
    (1,4,19)
    (1,5,19)
    (1,6,17)
    (2,3,17)
    (2,4,19)
    (2,5,19)
    (2,6,17)
    (2,12,36)
    (3,4,19)
    (3,5,19)
    (3,6,17)
    (3,12,17)
    (4,5,19)
    (4,6,46)
    (4,12,19)
    (5,6,19)

Thus the **entire** global minimum bank is contained in the six-choice set {2a,2b,17,19,36,46}, discarding tails below14. The values17,19,36,46 are named exceptions, not inferred by a numerical ansatz. This is an exact structural classification of minimizers at Q=14 in the specified one-replacement class, not an all-Q pattern.

## 3. Marked graft identity and common bubbles

For t off all walls, write B(t) for its bad-speed mask in the complete [1,13] relative to 1/14. The AP Farey profile shows B(t) is nonempty (except possibly on null walls). Let A_r={t:||rt||>1/14}. The original single-hole measure mu_e is the mass of B(t)={e}. The two-hole base with extra tail r is safe exactly when B(t) is a subset of {e,h} and t is in A_r. Hence, for any distinct e,h and every r>=14, the exact **setwise** disjoint decomposition uses three nonempty possible masks:

    G_{e,h,r} =
      ({B={e}} intersect A_r)
      disjoint_union ({B={h}} intersect A_r)
      disjoint_union ({B={e,h}} intersect A_r)       up to null walls.

Consequently

    F_eh(r)=mu_e + u_h(r) + j_eh(r) - d_e(r),

where u_h(r)=measure({B={h}} intersect A_r), j_eh(r)=measure({B={e,h}} intersect A_r), and d_e(r)=measure({B={e}} minus A_r). The universal bubble u_h depends only on the restored clock's removed speed h and its replacement r; the joint bubble j_eh is the **separately named** pair atom, and d_e the old-mouth damage. The new bubble is not the sum of two generic marginal measures, and reflection tracks both physical halves.

For doubling replacements h->2h (h=7,...,13), exact scan yields the following table of universal singleton bubble mass; the last column lists each second deletion e for which the safe set is literally the old e-mouth set together with just that universal bubble (both j=d=0). These are set statements modulo finitely many walls, not merely equality of scalar changes.

    h | u_h(2h) | e with no joint bubble and no old damage
    7 | 57191/2522520 | 2,4,6
    8 | 263/25872 | 2,6,10,12
    9 | 47/3528 | 2,3,4,6,12
    10 | 1/980 | 2,4,6,8,12
    11 | 17/1540 | 2
    12 | 0/1 | 2,3,4,9,10
    13 | 1/182 | none

In particular for h=10 and r=20, the universal added set is exactly

    (29/98,83/280) union (197/280,69/98),

two mirror intervals of length 1/1960. Both e=6 and e=12 are in the last-column class for h=10. Therefore the first two global ranked cores have literally the SAME two extra safe bubbles; they differ only in retaining the drop-6 versus drop-12 collar, respectively. Their exact ranks follow as 7/858+1/980 and 426/35035+1/980. S36's known bubble for the first row is credited, while the shared role is the three-mask explanation. Moreover e=2,4,8 have the same exact addition in this graft. In contrast h=12 has zero universal bubble, so at e=2,3,4,9,10 it changes the safe set only on possible null walls.

This proves a small marked common-reservoir equivalence, not a gap-density theorem. The S34 "mouth compensation" conjecture across arbitrary multiple replacements still requires actual pair and higher masks and shared clock phases.

## 4. Reproducible integer/rational certificate

The replay uses the primitive of the known bad comb. To reconstruct the base intervals, the grid is lcm(14 v : retained speeds v), and consecutive wall cells are clipped by exact midpoint tests. Reduced endpoint denominators then give D. The following Python 3 code reproduces the census, full periodic extrema and least period, 1/50 threshold, and graft table. It deliberately uses integer arithmetic for the 21m-residue pass and rational comparison for ranks.

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil,floor
from itertools import combinations
from collections import Counter
from array import array
def grid(C):
    D=lcm(*(14*v for v in C))
    W=sorted({0,D}|{((14*k+s)%(14*v))*(D//(14*v))
       for v in C for k in range(v) for s in (-1,1)})
    I=[]
    for l,u in zip(W,W[1:]):
        if any(14*min(v*(l+u)%(2*D),-v*(l+u)%(2*D))<=2*D for v in C):continue
        if I and I[-1][1]==l:I[-1]=(I[-1][0],u)
        else:I.append((l,u))
    E=lcm(14,*(D//gcd(x,D) for ab in I for x in ab))
    J=[(l*E//D,u*E//D) for l,u in I]
    return E,J,sum(u-l for l,u in J)
def values(D,I,L):
    psi=array('i',(7*(min(u,D//14)+max(0,u-13*D//14))-u for u in range(D)))
    H=I[:len(I)//2] # reflection
    P=array('i',(2*sum(psi[r*l%D]-psi[r*u%D] for l,u in H) for r in range(D)))
    def f(r):return F(6*L*r+P[r%D],7*D*r)
    return P,f
def rank(xs):
    H={}
    for x,r in xs:H.setdefault(x,[]).append(r)
    return sorted((x,sorted(v)) for x,v in H.items())
Q=F(426,35035);low=[];bins=Counter();checks=tests=lowtests=doubles=0
for a,b in combinations(range(1,14),2):
    D,I,L=grid([v for v in range(1,14) if v not in (a,b)])
    P,f=values(D,I,L)
    mn=min(P);assert max(P)==-mn
    cnt=P.count(mn);bins[cnt]+=1;checks+=D
    period=D;n=D;p=2
    while p<=n:
        if n%p:p+=1;continue
        while n%p==0:n//=p
        while period%p==0:
            z=period//p
            if any(P[r]!=P[r%z] for r in range(z,period)):break
            period=z
        p+=1
    assert period==D
    A=F(-mn,7*D);mean=F(6*L,7*D);cut=ceil(A/(mean-Q));tests+=max(0,cut-14)
    assert [(r,f(r)) for r in range(14,max(14,cut)) if f(r)<Q]==(
       [(20,F(3859,420420))] if (a,b)==(6,10) else [])
    ranks=rank((f(r),r) for r in range(14,129))
    end=floor(A/(mean-ranks[1][0]))+1
    ranks=rank((f(r),r) for r in range(14,max(129,end)))
    assert len(ranks[0][1])==1
    doubles+=ranks[0][1][0] in (2*a,2*b)
    cut_low=ceil(A/(mean-F(1,50)));lowtests+=max(0,cut_low-14)
    low.extend((f(r),a,b,r) for r in range(14,max(14,cut_low)) if f(r)<F(1,50))
    print(a,b,D,mn,cnt,cut,ranks[:2],period)
assert checks==21105784 and tests==479 and lowtests==877 and doubles==60
assert bins==Counter({1:68,2:6,4:3,7:1})
assert len(low)==16
print(sorted(low))
for h in range(7,14):
    tail=2*h;C=list(range(1,14))+[tail]
    D=lcm(*(14*v for v in C))
    W=sorted({0,D}|{((14*k+s)%(14*v))*(D//(14*v))
       for v in C for k in range(v) for s in (-1,1)})
    G,H=Counter(),Counter()
    for l,u in zip(W,W[1:]):
        bad=lambda v:14*min(v*(l+u)%(2*D),-v*(l+u)%(2*D))<2*D
        B=sum(1<<(v-1) for v in range(1,14) if bad(v))
        (H if bad(tail) else G)[B]+=u-l
    z=1<<(h-1)
    print(h,F(G[z],D),[e for e in range(1,14) if e!=h and
         G[z|(1<<(e-1))]==0 and H[1<<(e-1)]==0])
```

Independent audit: all 78 first/second ranks independently certified using universal comb bound, 60 vs 18 doubling classification, global top ten and all sixteen below 1/50; exact spot checks on largest tariff and sevenfold residue case. The source-known threshold is recovered as a consequence. Independent set-comb replay confirms the common graft banks.

## Next question

The three-mask identity separates the change involving a second removed speed from the universal graft. With three holes and two incoming clocks, the live masks are seven nonempty subsets of the hole set, and each must be intersected with BOTH incoming clocks' safe sets. Can the exact joint comb on those named masks give a smaller all-height certificate than multiplying the marginal survival ratios? In particular different deletion cards can share the same physical new bubble, even though the named masks within each card are disjoint. Preserve both incoming clocks' common phase.
