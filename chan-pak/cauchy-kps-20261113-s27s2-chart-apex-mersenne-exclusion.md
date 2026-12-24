# KPS November 13 S27/S28 close-out: exact Mersenne boundary of the one-apex chart class

Cauchy chronological session 170. Source [KPS S27/S28 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md), which proposes that 3-adic charts omit all Mersenne primes beyond3. We prove precisely this exclusion in the full one-apex sublanguage and classify every Mersenne count there. This is NOT a general chart theorem.

Use S26 convention O(w) with transitive body in increasing order and bit w_i=1 iff body vertex i beats apex. Strong iff w starts0 ends1. The inherited S26 odd-cycle formula gives H=1+Σ_(i<j,w_i=0,w_j=1)2^(j−i−1)+#adjacent01: for an adjacent pair the odd-cycle weight is2, not1.

## 1. Exact chartable word grammar
Normalize at apex to a sink by switching all bit-zero body vertices, then delete apex. Hardy's one-pivot criterion gives membership in C iff this switched transitive body lies in G (ordinal/C3 grammar). Constant runs remain transitive modules. Between distinct runs, orientation is forward for equal bits and backward for unequal bits. The alternating-run quotient on 1 or2 vertices is transitive; on3 it is C3; on4 its first and last vertices form a homogeneous pair with C3 quotient. Every quotient with at least5 runs contains on its first five vertices a prime regular cyclic five-tournament, which G forbids. Thus
O(w) is chartable iff w has at most FOUR constant runs.
This is exact, including nonstrong words. In the strong case there are either two or four runs.

## 2. All Mersenne counts in the strong chartable one-apex family
For two runs w=0^a1^b, X=2^a,Y=2^b, H+1=XY−X−Y+4. If a=1 (or b=1), this is Y+2, a power of two only at Y=2. If a,b≥2, it lies strictly between XY/2 and XY. Thus only H=3.

For four runs w=0^a1^b0^c1^d, X=2^a,Y=2^b,Z=2^c,W=2^d, the actual count satisfies
H+1=6−X−Y−Z−W+XY+YZ+ZW−XYZ−YZW+XYZW.
All run lengths positive. Mod4, a power of two here requires an odd number of run lengths equal to1. (H+1>4 in a strong four-run chart.) Therefore exactly one or three such lengths.

Three ones: if the remaining length≥2 is at an outer position, H+1=5 times its power of2, not a pure power; if at an inner position, H+1=3 times that power+4, pure power only when remaining length=2. This gives H=15, and the two words with (a,b,c,d)=(1,2,1,1),(1,1,2,1).

Exactly one 1: by converse reflection (a,b,c,d)↦(d,c,b,a), it suffices to analyze a=1 or b=1.

- a=1, other three lengths≥2. H+1=YZW+Δ where Δ=(Z−1)(W−Y)−Z+4. If W>Y then W−Y≥Y≥4, so 0<Δ<ZW<YZW. If W<Y then 0>Δ>−ZY>−YZW/2. If W=Y, Δ=4−Z, zero exactly at Z=4; otherwise −YZW/2<Δ<0. Thus exactly (a,b,c,d)=(1,j,2,j), j≥2, giving 2^(2j+2). Converse gives (j,2,j,1).
- b=1, other three lengths≥2. H+1=2XZW+Δ with Δ=−2XZ−ZW+X+Z−W+4<0. Also |Δ|<2XZ+ZW+W< XZW because 1/W+1/(2X)+1/(2XZ)≤1/4+1/8+1/32<1/2. Therefore strictly between successive powers and never a pure power of2.

Consequently the full Mersenne set in this strong one-apex chart family is exactly {3} ∪ {2^(2r)−1:r≥2}; every exponent≥4 is even. All even-exponent Mersennes here are composite. No Mersenne prime beyond3 can be obtained by any one-apex chartable tournament of any size. A nonstrong one-apex chart has at most one nontrivial SCC (all cycles use the apex), which is hereditary chartable and again one-apex after restricting the transitive body. Singleton padding keeps H, so it cannot evade this conclusion.

## Replay
All 12^4=20,736 positive four-run length vectors up to12 tested independently in BigInt, with a power-of-two test on H+1; precisely the 24 displayed parameter solutions within the finite range occur. The inequalities prove the classification at unbounded lengths.

## Crosswalk
S284 feedback-word prime birth grammar, S289 effective single-base offsets, and S280 mixed-radix exact observation expose the roles of run order, modular lower digits, and actual size. Littlewood's earlier repunit grammar distinguishes plus products from primitive order; Hardy's chart-pivot lemma supplies the exact membership condition used here. This explains the observed small chart Mersenne omissions on a whole infinite structural family, but charts whose every vertex deletion is nontransitive can still fall outside it. Chan–Pak and global chart Mersenne exclusion remain OPEN.
