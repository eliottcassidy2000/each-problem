# S151: two-sided interval triangle current has exact dyadic Smith factors and a linear span-bit repair

Rotation 61/5413. Sources: [S151 path-overlap bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md) distinguishes marked chord complement from arbitrary relabeling; [December13 triangle current](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/tournament_reachability_topology_triangle_current_20261213.md) provides the endpoint-score difference; [one-sided interval seam](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/tournament_interval_triangle_seam_decoder_20261213.md) has a causal supplemental-bit budget of order n^(3/2). We use the paired current on every interval. The new result is its complete integer Smith lattice and minimal Boolean parity repair, with direct mod4 reconstruction. No unmarked graph connectivity theorem is asserted.

## 1. The current is a linear staircase board

Take a marked forward Hamilton spine 1→2→...→n. Chords ij (j−i≥2) carry backward bits b_ij. Let T be the orientation and K its marked chord complement, which flips every b_ij but keeps the spine. For every interval [i,j] with j−i≥2 define Δ_ij=C3(T[i,j])−C3(K[i,j]), where C3 counts directed triangles. Put

    A_ij=Δ_ij+(j−i−1).

Then exactly

    A_ij = Σ_(k=i+2)^j b_ik + Σ_(k=i)^(j−2) b_kj.         (1)

The top corner b_ij appears twice. To derive, use signs s_ab=1−2b_ab for chords and +1 for spine. The cycle indicator on a<b<c is (1+s_ab s_bc−s_ab s_ac−s_bc s_ac)/4. Triples with zero spine edges make no difference under chord complement. Triples with one spine edge contribute half a signed difference of the remaining chords; two consecutive spine edges contribute −s_ac. On summing in [i,j], an interior chord a<c gets +1/2 from (a−1,a,c) when a>i and from (a,c,c+1) when c<j, and −1 total from the two intervening endpoint triples (one triple of weight −1 if c−a=2). Thus only the two exterior endpoint stars survive, and Δ_ij=−(Σ s_ik+Σ s_kj)/2. Replace s by 1−2b to get (1). Equivalently Δ equals final outdegree minus initial outdegree plus1 inside the interval; the old scalar formula becomes the full named matrix.

All overlapping intervals remain in the same physical coordinates; complement restricts exactly to each. No vertex relabeling or unrooted quotient is tacitly performed.

## 2. Integral mixed difference and exact Smith factors

Let s=n−2, m=s(s+1)/2 the number of chords. Interpret (1) as linear map A on Z^m by allowing arbitrary integer b. Extend reads by zero for spans<2. The mixed inward difference

    (DA)_ij=A_ij−A_(i+1,j)−A_(i,j−1)+A_(i+1,j−1)
            =2b_ij−b_(i+1,j)−b_(i,j−1)                     (2)

is a unimodular row operation, being triangular with diagonal1 in increasing span order. Both predecessor terms are zero off the chord domain.

Identify the basis of chords ij with monomials x^(i−1)y^(n−j) of degree ≤s−1. The matrix in (2), or its transpose depending on column convention, is multiplication by 2−x−y in

    R=Z[x,y]/(x,y)^s.

Transposition preserves Smith form. The additive cokernel is consequently

    R/(2−x−y) ≅ Z[x]/(x,2−x)^s = Z[x]/(2,x)^s
              ≅ ⊕_(k=0)^(s−1) Z/(2^(s−k)).

Indeed polynomial elimination y=2−x is an integral ring isomorphism; the last ideal consists exactly of polynomials with coefficient of x^k divisible by 2^(s−k) at k<s and arbitrary coefficients beyond. The full Smith list is therefore

    1 repeated m−s times, followed by 2,4,8,...,2^s.

This accounts for the determinant 2^m exactly. It is a sheet-depth ladder rather than a single determinant. Over odd characteristic the map is invertible; over modulus2^e the integer-linear kernel has size 2^(Σ_(k=1)^s min(e,k)). For e≤s the sum is es−e(e−1)/2, and for e≥s it is m. Mod4 the linear kernel is already huge, even though the Boolean board behaves quite differently.

## 3. Sharp physical parity lifts and mod4 recovery

Modulo2, (2) says that two chord boards with the same A parity differ by a vector constant on each chord-gap row. Indeed the equation b_(i+1,j)+b_(i,j−1)=0 ties every adjacent pair at span j−i−1; the final, longest-span row consists of one free bit. Conversely any independent flip of an entire span preserves every read parity. Thus every feasible parity transcript admits EXACTLY 2^s actual Boolean boards, all obtained by independently selecting s span bits. A minimal supplemental raw bank reads one named chord for each span (e.g. the first chord in each row). The row equations then reconstruct all others by adjacent XOR. The s-bit lower bound follows by counting the equiprobable 2^s distinct lifts, including arbitrary adaptive binary protocols. Under uniform tilings the parity output itself is uniform on 2^(m−s) transcripts.

But modulo4, the SAME paired current already distinguishes all Boolean tilings, with no additional bits. Process increasing gap, all shorter chords already known. In (1), subtract shorter contributions; the remaining residue is 2b_ij∈{0,2} mod4, so b_ij is read uniquely. Equivalently if two Boolean boards disagree, the minimal-span mismatch produces ±2 mod4, not zero. Every modulus M≥3 also distinguishes Boolean boards by the same argument because ±2 is nonzero, even when the linear-lattice matrix is singular. Four is the smallest sufficient power of two.

These are distinct statements about actual binary configurations and arbitrary residue-ring vectors. The old one-sided triangle count causal repair uses ~4/(3sqrtπ)n^(3/2) supplemental bits; switching to the paired current modulo2 costs only n−2. The comparison is of supplemental bits given different physical observers, not total communication complexity. The paired observer uses both endpoint orientations of the same line. The physically available uniform pair retains much more information than unmarked line orbits.

The mod2 ambiguity includes flipping every row at once (global chord complement); other row masks are not generally just converse or class identifications. At n=5 there are 8 parity signatures for the 64 named tilings, with 8 exact lifts each. At n=4 there are two parity signatures for 8 tilings, with four lifts each. The number of marked signatures is NOT the number of merged nodes.

## 4. Structural dictionary

* [S151 incidence formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/incidence/INCIDENCE.md): individual physical line witnesses survive only when path names are retained. We demonstrate an explicit full decoder once those interval marks are available; it does not read them from the quotient graph.
* [S150 mixed wrapper Smith](https://github.com/eliottcassidy2000/each-problem/blob/86f1e3ecd2b140688fc1c5dad97b96ec71de53e7/chan-pak/shannon-s150-mixed-wrapper-observer-exact-smith-lattice.md): an ordered sample staircase has factorial reach debt. Here the two-neighbor Ferrers staircase has (2,x)^s debt, one cyclic factor per layer. Both convert overlap equations to a finite ideal presentation; their exponents are not interchangeable.
* [S148 square-root phase fold](https://github.com/eliottcassidy2000/each-problem/blob/b0c91dec6ad786a5189cf3a8e9e84379396b14ed/square-sum/shannon-s148-two-phase-edge-error-and-optimal-fold-bit.md): there a side bit restores a two-valued continuous phase, whereas here every span supplies exactly one discrete side bit; the physical read uses a common offset and mixed difference.
* [Peer S188 dyadic square-sum omissions](https://github.com/eliottcassidy2000/each-problem/commit/55568f038edbe25d9b01505b3fafc4e589102d59) retains the even shore's second dyadic coordinate because distinct omitted edges add independently. Here the span rows give independent parity-fiber directions, and lifting to mod4 removes all binary ambiguity even though the Smith ladder survives for general integers. This gives an exact small model of why a second dyadic perspective can matter without identifying the two graph problems.

## 5. Direct finite replay

All 33,866 marked tilings through n=7, totaling 502,170 interval comparisons by actual directed triangle enumeration, verify (1), and exact mod2/mod4 signature counts:
```
n      3    4    5      6      7
mod2   1    2    8     64   1024
mod4   2    8   64   1024  32768
```
The algebra establishes the all-order assertions.

```python
from itertools import combinations
for n in range(3,8):
    edges=[(i,j) for i in range(n) for j in range(i+2,n)]
    sig2=set(); sig4=set()
    for mask in range(1<<len(edges)):
        b={e:(mask>>k)&1 for k,e in enumerate(edges)}
        out=[]
        for i,j in edges:
            def count(side):
                ans=0
                for a,c,d in combinations(range(i,j+1),3):
                    x,y,z=[(b.get((u,v),0)^(side if v-u>1 else 0)) for u,v in ((a,c),(c,d),(a,d))]
                    ans+=int(x==y and z!=x)
                return ans
            A=count(0)-count(1)+(j-i-1)
            if A!=sum(b[i,k] for k in range(i+2,j+1))+sum(b[k,j] for k in range(i,j-1)): raise ValueError((n,mask,i,j))
            out.append(A)
        sig2.add(tuple(x%2 for x in out)); sig4.add(tuple(x%4 for x in out))
    if len(sig2)!=2**(len(edges)-n+2) or len(sig4)!=2**len(edges): raise ValueError(n)
```

The finite comparison algebra above is exact. It gives an all-size marked overlap decoder, not an absolute arithmetic shtuka or Chan–Pak proof.
