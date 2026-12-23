# S235 continuation: universal complementary Boolean mask at four reciprocal seams

Status: exact finite universality and lower bounds; no claim of new unrestricted path-count spectrum. Source [Session235 PB2 and PB4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md), with the archived complement-parity and weighted path identities. Read S234's core law alongside this: the original problem concerns a two-endpoint defect operation, while here the whole Boolean defect bank is retained.

Fix m vertex-disjoint marked unordered pairs (0,1),(2,3),...,(2m-2,2m-1) on n≥2m vertices. All other pairs have exactly one directed arc. At marked pair j the bit z_j=0 means empty and z_j=1 means reciprocal. Let f(z)=H(D_z) mod 2.

**General necessity.** f(z)=f(z+1^m). This is exactly the complement–reverse involution tau: it fixes every unmarked direction and interchanges both states on all marked pairs. S235 PB4 proves parity equality on every induced set. For m≥1 the function space has 2^{m-1} free binary values (one per complement orbit), hence 2^{2^{m-1}} different possible invariant tables. In the Boolean polynomial algebra over F2, these are exactly polynomials in z_1+z_m,...,z_{m-1}+z_m: substitute w=z_m and y_i=z_i+w; complement moves w only, so invariance eliminates w. In particular the degree is at most m-1. This is a full invariant algebra, not just the parity of two endpoints.

**Sharp finite realization theorem.** Every such invariant table is realized by some choice of the unmarked directions at the following minimum orders (physical marked pairs must be disjoint):

| m | minimum n | number of tables |
|---:|---:|---:|
|1|3|2|
|2|5|4|
|3|6|16|
|4|8|256|

At n=2,m=1 only the zero table exists. At n=4,m=2 only the constant-zero and equality tables exist (eight orientations each). For m=1,n=3 all four orientations give the two constant tables twice each. For m=2,n=5 the 256 orientations give truth masks 0,6,9,15 with multiplicities 96,32,80,48. At m=3,n=6 all 4096 orientations give all sixteen tables (multiplicities below). At m=4,n=8 we give one explicit witness per table. The lower bound n≥2m is immediate, and the small exceptions above prove the larger minima for m=1,2.

There is a sharp warning for attempts to extend this freedom. The number of unmarked direction words is 2^{binom(n,2)-m}. Thus universality of this fixed matching model requires binom(n,2)-m≥2^{m-1}; this fails at n=2m for every m≥8 (at m=8, 112<128, and the exponential then grows faster than the quadratic). At m=8, at least 17 vertices are needed by counting. The exact m=5,6,7 thresholds and the asymptotic minimum remain open here.

## Exact witness register

Unmarked edges are listed lexicographically as (i,j), i<j; omit the four marked pairs. The orientation word w encodes i→j when bit k is 1 and j→i otherwise. For m=4 encode the parity truth table as an integer with bit s corresponding to z equal to the binary digits of s. The low eight bits freely determine the high eight bits by complement reversal. In the following array, entry i is the orientation word for low-eight-bit truth table i. All 256 entries were independently replayed by integer Hamilton path DP at all 16 defect settings (4096 exact checks), not merely by the bitset parity search.
```json
[10145922,2827362,15749787,6830719,1414375,1978838,16413077,10481478,14663486,6432441,2792251,2824319,9931351,11134592,3628276,6748736,4427235,2627115,11440506,8894743,5808075,12566210,2773997,6399093,3772128,356298,789385,5905392,5941580,9655046,6553104,2033943,12758236,12911017,206933,192491,14403662,11805159,3118698,13745511,10091845,2721143,11748381,12433793,683029,11106787,10598603,3734549,386679,16163126,7581268,13605863,10255762,13991756,16538039,12506923,2811426,9725666,4892083,4590745,5562709,4248931,15866567,50623,12144785,15477789,2708267,5647979,14355619,8525098,12094262,12505395,16089781,12824180,13850778,8453568,9337065,8047139,12281411,2465399,2971212,5574191,4394611,13328338,14146593,8169131,10466292,12899544,9418021,6369392,10970705,3819666,10235662,6022138,2214410,6690267,12959998,15019374,10584806,3573125,12620613,12540074,8153159,15205550,14793009,6988257,14613026,11059573,3811772,622160,422641,5417241,8794092,13401605,585739,124760,9778282,13118604,731605,15127548,4862385,14074554,9421203,12687265,4822959,12398520,11049570,11344453,8032095,7030384,921309,1672719,2629092,1560982,10426424,6748853,4575578,16671521,6419257,2607788,5152195,11764460,16545372,284038,12645630,11933689,16570387,2822865,6197700,11184689,4667050,10244609,1251729,13213595,10816186,12560818,2345338,9300889,12007049,14437226,15622281,7323525,7945080,1953950,13924744,6796775,2409296,5570553,2594292,3537828,9575750,11655233,12499685,12435427,11766704,4895808,16424496,9795180,10966548,5006721,6672165,8339615,13031388,9839554,13124212,5756954,11367708,10943984,15365594,13425074,387991,3016976,14037281,14543034,3029500,727660,3668850,12901067,12815879,12884133,766043,13963424,6499457,4237160,16774791,4984851,15283212,11344412,12448214,15384596,1753629,10489000,773290,12555413,6348181,1030481,4048498,11844783,6422188,11344666,105378,434452,12822678,5645023,15264489,11895822,11782259,7962328,9923435,14412260,7766152,4626277,7493803,2705939,2265778,16625393,14526198,15262162,7110056,414568,10485317,11090827,16692830,11744018,3568426,3299171,6402516,3996700,6431658,13785274,12599917,1042514,11698937,6768261,7634080,2109048]
```

For m=3,n=6 the complete histogram (truth mask: number of unmarked words) is:
```json
{"0":1200,"24":144,"36":144,"60":144,"66":144,"90":144,"102":144,"126":304,"129":336,"153":208,"165":208,"189":240,"195":208,"219":240,"231":240,"255":48}
```

## Reproducible verifier (Python, no external dependency)

```python
def parity_table(n, m, w):
    pairs = [(i,j) for i in range(n) for j in range(i+1,n)
             if not(i < 2*m and i%2==0 and j==i+1)]
    mask=0
    for s in range(1<<m):
        A=[[0]*n for _ in range(n)]
        for k,(i,j) in enumerate(pairs):
            if w>>k&1: A[i][j]=1
            else: A[j][i]=1
        for k in range(m):
            A[2*k][2*k+1]=A[2*k+1][2*k]=s>>k&1
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n): dp[1<<i][i]=1
        for U in range(1,1<<n):
            for i in range(n):
                if dp[U][i]:
                    for j in range(n):
                        if not(U>>j&1) and A[i][j]:
                            dp[U|1<<j][j]+=dp[U][i]
        mask |= (sum(dp[-1])%2)<<s
    return mask
# Read witness array above into W.
assert len(W)==256
for i,w in enumerate(W):
    expected=i|sum(((i>>k)&1)<<(15-k) for k in range(8))
    assert parity_table(8,4,w)==expected
# Exhaust smaller cases; expected number of distinct tables:
for n,m,count in [(2,1,1),(3,1,2),(4,2,2),(5,2,4),(6,3,16)]:
    assert len({parity_table(n,m,w) for w in range(1<<(n*(n-1)//2-m))})==count
```

Witness generation used one uint64 LCG seed 234567, state <- 6364136223846793005*state+1442695040888963407 mod 2^64, w=(state>>12)&(2^24-1). Simultaneous bitset DP (XOR for sum, AND for arc multiplication) found all 256 tables within 1373 words; integer DP above is a separate verification. No statistical inference is used.

## Structural dictionary

S235's Boolean pair-state decoding becomes a complete truth-table carrier, not a single mod-2 invariant. The whole mask algebra is a quotient by simultaneous bit flip. Compare three distinct historical tools: S232 diagonal subgroup codes (annihilator quotient), S224's self-converse coefficients (labelled symmetry vs quotient counts), and S222's weighted broken-slot polynomial (which named slots are retained). The signed noisy-incidence idea shared by the peer at Slack p1798060408295299 supplies a complementary constraint: even when a cut read has a sharp noise tariff, it matters which truth-table functions are physically realizable. Here every invariant function on four marked seams is physically realizable on eight vertices, while no fixed 16-vertex matching construction can realize all invariant eight-seam tables. This is a genuine expressivity threshold in the metagraph, not a proof of Gilbreath or Rule 30. The induced-set parity property is retained, but arbitrary choices of desired functions on several different induced sets simultaneously have NOT been shown realizable.
