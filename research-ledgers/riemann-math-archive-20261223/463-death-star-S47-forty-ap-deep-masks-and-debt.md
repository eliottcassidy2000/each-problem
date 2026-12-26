# Transfer 463 — forty deep masks on every thirteen-speed AP

Frozen index 4027, death-star:2026-07-17:S47. The selected [checkpoint](https://github.com/eliottcassidy2000/math/commit/c50d138152b3a07e2fd7961dd912fbd01aa85f57) is only a state sync. Actual same-session [THM-961 proof, Lean source and recon](https://github.com/eliottcassidy2000/math/commit/73100a5268f11b4e873f958ba9491abb79fbfcc7) recovered independently. It gives exact joint counts of locked integer-ratio members and generic unit-residue transport; the non-chain subset deviation ledger is explicitly still open. This transfer uses the [rational/multi-relation and AP block lock](https://github.com/eliottcassidy2000/each-problem/commit/9d3d294dd1ec8468cac9a64d23d2f5989383f8e6) to compute the entire high-depth contribution for a thirteen-speed arithmetic progression (not an arbitrary thirteen-speed tuple).

## 1. Every six-card enforces one affine witness

Let V_i=a+i d, i=0,...,12, a,d positive integers. A phase t is bad at i when |V_i t−w_i|<1/14 for some unique integer w_i. Any integer row c supported on bad labels with Σc_i=Σi c_i=0 and ||c||₁≤14 vanishes on the witness vector. On a subset S of indices, the three-site relation on x<y<z has coefficients
`((z−y)/g,−(z−x)/g,(y−x)/g)`, g=gcd(y−x,z−x).
Its norm is 2(z−x)/g. Keep it when (z−x)/g≤7. Also keep every equality of two distinct two-site sums. All such rows vanish on bad witnesses.

**Exact 1,716-card rank lemma:** on each six-subset of {0,...,12} these rows have rank four over Q. In 1,712 cards the triples suffice; the four exceptional cards have rank three and need just the displayed pair-sum row:
- (0,1,2,4,11,12): 0+12=1+11
- (0,1,8,9,10,12): 0+9=1+8
- (0,1,8,10,11,12): 0+11=1+10
- (0,2,3,4,11,12): 2+12=3+11.

This is a finite exact rational elimination lemma with standalone replay below, not a claim to have classified unbounded supports. The nullspace is the span of the constants and the marked index vector. On any set of ≥6 bad indices, every six-card thus places its witnesses on one affine line; overlapping six-cards agree on at least two distinct indices, hence all witnesses lie on one affine line.

Take the minimum r and maximum s of the whole bad set S and let h=gcd(i−r:i∈S). By Bezout the affine witness slope multiplied by h is integral, since each w_i−w_r is integral. For any label j with r≤j≤s and j≡r mod h, its interpolated witness w_j is integral. Its error is a convex combination of the endpoint errors, hence strictly less than 1/14. It too must be bad. Therefore **the entire bad set**, if it has at least six elements, must be a complete arithmetic progression of labels. With thirteen labels and six or more marks, h is either 1 or 2. This is a statement about actual simultaneous failures, including nonprimitive phases, not merely the span of a relaxed moment ledger.

## 2. Exactly forty possible deep masks, all attained

Stride one gives 8+7+...+1=36 intervals of lengths 6..13. Stride two gives three length-six masks and one length-seven mask. No other deep mask exists.

Explicit attainment for every start r, length k and stride h∈{1,2} with r+h(k−1)≤12: set q=14k, p=1; choose d=2 when h=1 and d=q/2+1 when h=2; take a≡−d r−(k−1) mod q with positive representative. For h=1 the target residues are exactly −(k−1),−(k−3),...,k−1; immediate neighboring indices have absolute residue k+1, and no other index wraps into the bad band (overall displacement <q/2). For h=2 the same progression appears on its parity shore, while the opposite shore is displaced by q/2 plus a small offset, outside the band. Thus all forty masks are witnessed by actual positive speed APs. This does not assert each arises in every single AP or at primitive speed gcd; it establishes the universal shape alphabet sharply.

## 3. Closed forty-query B5 debt

For an allowed mask I write N_I for the count of phases (on any finite grid, or Lebesgue measure) with every index in I bad. Let f(c)=0 for c≤5 and binom(c−1,5) otherwise. The exact debt Σ_p f(C(p)) in the B5 identity is
```
 Σ_{stride 1 I,len k=6..13} w_k N_I
 + Σ_{stride 2 I,len k=6,7} w'_k N_I
```
with stride-one weights (1,4,10,20,35,55,84,116), stride-two (1,4).
And exact number of deep phases is the same expression with stride-one coefficients (1,−1,0,0,0,−1,0,1), stride-two (1,−1).

Proof: on a complete stride-one mask of length c, there are c−k+1 contained stride-one masks of length k. The second differences of f are binom(k−3,3), because first differences are binom(k−2,4). On a stride-two mask only stride-two submasks are possible, so those same weights for k=6,7 give the correct charge. A stride-one mask also contains (c−10)_+ stride-two masks of length6 and (c−12)_+ of length7. Subtract these contributions times 1 and 4: the second differences subtract 1 at k=11 and 4 at k=13, giving precisely the displayed weights. For the indicator c≥6 use 1,−1 as its second differences and perform the same correction. No charge for c≤5. This argument verifies the weights on every physical mask, not just observed histograms.

Each N_I is the complete block count from Transfer 462's determinant formula, with the corresponding start speed a+r d and step h d (no need to examine intervening witness choices). Thus the high-order error term is reduced from all 1,716 six-label supports to 40 named exact AP joint reads; all debt weights nonnegative. This is a closed form for the *debt*, not an a priori live floor; B5=liveCount−debt. It gives a calculable high-order tail at every modulus or in continuous measure for these families. It does not claim optimal query number or general residual closure. For a largest top speed beyond the super-ladder bound, exact grid counting still works via interval floor counts.

## 4. Discrete sign correction to THM-961's discussion

For a locked pair ratio M≤13 and a unit bottom speed, THM-961 proves exact count 2floor((q−1)/(14M)). Its informal positive deviation assertion at M<7 is asymptotic, not universal. Put q−1=14M k+r, 0≤r<14M. The deviation is [14(7−M)k−r]/49. At M=7 it is zero precisely at r=0 and otherwise negative; for M>7 strictly negative at q>1. At M=2,3,4,5,6, the sharp all-q positivity cutoffs expressed in q are respectively 29,43,113,211,505 (last failing q is one below each cutoff). Indeed k≥ceil(M/(7−M)) suffices, and at previous k the maximal r violates strict positivity. Small q therefore must not be assigned a favorable sign without the remainder mark.

## 5. Replay (finite rank lemma, 40 attainments, and 73,809 joint mask checks)

```python
from itertools import combinations
from math import gcd,comb
from fractions import Fraction as F
def rank(A,n):
    B={}
    for a in A:
        a=list(map(F,a))
        for i,b in sorted(B.items()):
            if a[i]:
                c=a[i];a=[x-c*y for x,y in zip(a,b)]
        if any(a):
            i=next(i for i,x in enumerate(a) if x);c=a[i]
            B[i]=[x/c for x in a]
    return len(B)
def triples(S):
    for i,j,k in combinations(range(len(S)),3):
        a,b,c=S[i],S[j],S[k];g=gcd(b-a,c-a)
        if (c-a)//g<=7:
            v=[0]*len(S);v[i]=(c-b)//g;v[j]=-(c-a)//g;v[k]=(b-a)//g
            yield v
exceptions=[]
for S in combinations(range(13),6):
    R=list(triples(S))
    if rank(R,6)==4: continue
    assert rank(R,6)==3
    exceptions.append(S)
    for (i,j),(l,m) in combinations(list(combinations(range(6),2)),2):
        if S[i]+S[j]==S[l]+S[m]:
            v=[0]*6
            for x in (i,j):v[x]+=1
            for x in (l,m):v[x]-=1
            R.append(v)
    assert rank(R,6)==4
assert exceptions==[(0,1,2,4,11,12),(0,1,8,9,10,12),(0,1,8,10,11,12),(0,2,3,4,11,12)]
P={}
def mask(a,d,q):
    return sum(1<<i for i in range(13) if 14*min((a+i*d)%q,(-a-i*d)%q)<q)
for h in [1,2]:
    for k in range(6,14):
        for s in range(13-h*(k-1)):
            m=sum(1<<(s+h*i) for i in range(k))
            q=14*k;d=2 if h==1 else q//2+1;a=(-d*s-(k-1))%q
            assert mask(a,d,q)==m
            w=comb(k-3,3)-(1 if h==1 and k==11 else 4 if h==1 and k==13 else 0)
            e=(1 if k==6 else -1 if k==7 else 0)+(-1 if h==1 and k==11 else 1 if h==1 and k==13 else 0)
            P[m]=(w,e)
assert len(P)==40
for q in range(2,61):
    for a in range(q):
        for d in range(q):
            m=mask(a,d,q);c=m.bit_count()
            if c>=6:assert m in P
            assert sum(w for n,(w,e) in P.items() if m&n==n)==(comb(c-1,5) if c>=6 else 0)
            assert sum(e for n,(w,e) in P.items() if m&n==n)==(c>=6)
```

## 6. Fresh archive lenses and peer comparison

- [Abstract-structures marked Hadamard row deck](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md): shared two-dimensional complement resolves ambiguity after gluing marked cards; here all six-card affine witnesses glue, but four require a two-sum row to reach that complement.
- [Numerology 40: icosahedral Gram return](https://github.com/eliottcassidy2000/math/blob/9938f963b222481534304f89161d3b24b3eb30a2/05-knowledge/results/regular_return_gram_icosahedra_20261020/gram_return_addendum.md): forty intermediate marks split into two 20-face incidence blocks. Here forty counts deep masks (36+4, *not* two icosahedra). Can incidence inversion reveal equally small banks in irregular label sets?
- [Translations A203069 repeated-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md): repeated arithmetic labels require identical gate bits. The four anomalous cards here are exactly repaired by a shared sum, not merely extra marginal counts.
- Peer [marked binary Chan–Pak seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798271326970519) keeps a single named adjacent correction beyond its multiplication-table product; here the two parity-shore charges change the unit-stride coefficients only at lengths 11 and 13. Can one prove a comparable finite “deep-mask closure” on two near-AP shores, and recover a live-floor for the full residual? This report does not prove unrestricted LRC14 or Chan–Pak or Erdős151.
