# Transfer 1079 / S18 — sharp coverage of the native ternary phase-packet compiler

**Proved, scoped:** on the actual primitive source universe, along scales $M=64^h$, the maximal diagonal source norm removable by the archive's disjoint consecutive, phase-good, outside-frontier three-lift packets is
$$
 \frac{1}{1387} W(M)+O(h+|V|).
$$
Here $W(M)=\sum_{s\in S_M} Q(A_M(s))$, with the archive's exact charge and frontier V, not the norm of arbitrary inputs or the full moving-state energy. The constant is sharp for this specific compiler, not for arbitrary zero packets. This is a limitation of a real three-way cancellation mechanism, not a bound on the remaining Collatz coherence.

## Source pass

Read the pinned S18 [information interfaces and scope review](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_information_interfaces_20261021), [native annulus packet, all sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_annulus/README.md), and [native affine phase lifts, all sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_phase_lifts/README.md). The latter explicitly leaves open what fraction of source mass the non-reuse compiler cancels. We use its proved same-source 64-scale transport and sparse unit-defect theorem, and the former's exact 153N annulus norm. This is an independent extension and finite replay, not a rerun of their large original sweeps.

## Exact block-shell accounting

Let S_M be odd positive s<4M with s not 5 mod 8; let B(s)=4s+1. The lower palette L and upper palette U are respectively ((1,2),(-2,-1),(1,-1)) and ((0,1),(-1,-1),(1,0)), indexed by the actual residue mod 3. Q(a,b)=a²−ab+b². Each braid visits residues consecutively modulo 3, and the lower palette sums to zero over any full three-cycle. There is at most one upper-band point. If none, the lower sum has norm 0 or 3; if one, the lower prefix of length 0,1,2 modulo3 followed by the upper point gives norm 1 (check one residue; rotation gives the other two). Hence **Q(A_M(s))≤3** uniformly, even at enormous scale.

The two affine lift branches are ℓ(s)=64s+c, with c=49 when s≡1 mod8 and c=35 otherwise. The branch is stable, and every primitive source has at most one lift predecessor (invert its residue-dependent formula). Thus these are disjoint finite chains in S_M; they need not all meet the stopped frontier. At M=64N the exact admission equivalence is ℓ(s)∈S_M iff s∈S_N. Their same-scale charges rotate by R or R² except at at most 2(floor(log_4(12N))−1) bad edges. Remove V and cut bad edges. In each surviving segment consecutive triples rotate through all three phases; they share the same actual immediate P-target, edge-clock parity, and, if stopped later, terminal and P-depth. Their transported signed sum vanishes after one P-step. No eventual arrival is assumed.

First ignore those cuts and group the intact chain from its high end into length-three blocks, leaving at most two low-end singles. A source s starts one of these blocks iff its remaining lift depth to the high end is 3j+2 for some j≥0. For M=64^h this gives exactly the shells
$$
 S_{64^{h-3j-2}}\setminus S_{64^{h-3j-3}}
$$
whenever 3j+3≤h. If h≡2 mod3 the final shell is S_1 itself: a further lift of any s∈S_1 after h steps exceeds 4M. These shells name actual starts, not guessed independent samples. Source-fixed scale transport gives the start charge at the smaller shell scale exactly.

Define the *ideal* assigned block mass I_h as three times the norm of each start, whether or not its two edges turn out good. The source annulus identity W(64N)−W(N)=153N and W(1)=4 give
$$
 W(64^h)=(17\cdot64^h+11)/7,\qquad
 I_h=459\sum_{j=0}^{\lfloor h/3\rfloor-1}64^{h-3j-3}
          +12\mathbf1_{h\equiv2\pmod3}.
$$
In particular (I_h=(459/(64^3-1))64^h+O(1)). Dividing by W gives (459\cdot7/[17(64^3-1)]=1/1387). The error in this ideal formula is uniformly bounded; the exponentially separated shells rather than a probabilistic independence assumption give the constant.

## Exact obstruction budget and sharpness for the compiler

Let E be the count of bad edges at scale M (E≤6(h−1) for h≥1) and F=|V|. Discard only candidate blocks that contain a V-member or a bad internal edge. Every bad edge or V-member destroys at most one of the already disjoint candidate blocks. Each discarded ideal block weighs at most 9. All retained blocks really have the start norm three times, because both phase transitions are good. This constructs a legal no-reuse cancellation of norm at least I_h−9(E+F).

Conversely every allowed consecutive good triple belongs to a segment of the chain obtained by cutting the bad edges and removing V. All charges on that segment have constant norm; the best packing has floor(length/3) triples. An unaffected chain already attains that bound by the top-down grouping. On an affected surviving segment the retained top-down blocks omit at most two incomplete boundary blocks (at most four sites in all), so retiling the segment gains at most ONE triple. The number of surviving segments in the affected chains is at most 2(E+F): originally at most E+F affected chains, each edge cut or vertex deletion adds at most one component. Consequently the optimal mass is at most I_h+18(E+F); the top-down kept mass differs from optimal by at most the same 18(E+F). This proves the sharp limit on these scale rays.

Neither this bound nor the exact block-shell sum says that the remaining mass contributes positive energy. Different chain segments can still cancel, and the source's all-new versus mixed old/new baseline distinction remains essential. The result explicitly does not pay the 153N annulus coherence, bound full moving Gram energy, or prove Collatz.

## Finite exact replay

Directly summed the original charge for every primitive source at M=1,64,4096,262144 and at M=4096·b for b=2,3,7,17,63. Reconstructed disjoint chains using inverse uniqueness, tested every candidate triple, and independently optimized each surviving good segment. Total explicit source rows 964,706 (the sum of the displayed row counts below). Also enumerated only the exact start shells at h=4,5, verified disjointness, admission, both rotated charges and zero sums for all retained blocks.

| M | source rows | ideal blocks | ideal mass | retained | optimal |
|---:|---:|---:|---:|---:|---:|
|1|2|0|0|0|0|
|64|96|0|0|0|0|
|4096|6144|2|12|0|0|
|262144|393216|94|459|0|0|
|8192|12288|3|15|0|0|
|12288|18432|5|27|0|0|
|28672|43008|11|57|0|0|
|69632|104448|26|123|0|0|
|258048|387072|93|456|0|0|

Small scales really are stopped-frontier dominated; this explains the zero retained mass. Sparse shell test at h=4 gives 6048 blocks, I=29376, retained27270, 510 rejected; h=5 gives 387074 blocks, I=1880076, retained1880043, 23 rejected. These two tests do not enumerate all S_M or imply complete convergence.

Minimal replay, using the exact source frontier.json from the above phase-lifts directory:

```python
import json
V=set(json.load(open("frontier.json"))["frontier"])
L=((1,2),(-2,-1),(1,-1)); U=((0,1),(-1,-1),(1,0))
def Q(v): a,b=v; return a*a-a*b+b*b
def R(v): a,b=v; return -b,a-b
def A(M,s):
    a=b=0
    while s<4*M:
        x,y=(L if s<2*M else U)[s%3]
        a+=x; b+=y; s=4*s+1
    return a,b
def lift(s): return 64*s+(49 if s%8==1 else 35)
def rot(s,v): return R(v) if s%8==1 else R(R(v))
for h in (4,5):
    M=64**h; I=keep=bad=blocks=0; seen=set()
    for j in range(h//3+1):
        p=h-3*j-2
        if p<0: break
        lo=4*64**(p-1) if p else 0
        for x in range(1,4*64**p,2):
            if x<lo or x%8==5: continue
            y=lift(x); z=lift(y)
            assert z<4*M and not seen.intersection((x,y,z))
            seen.update((x,y,z)); blocks+=1
            a,b,c=[A(M,s) for s in (x,y,z)]
            assert max(map(Q,(a,b,c)))<=3
            I+=3*Q(a)
            if {x,y,z}&V or b!=rot(x,a) or c!=rot(y,b):
                bad+=1; continue
            assert (a[0]+b[0]+c[0],a[1]+b[1]+c[1])==(0,0)
            keep+=Q(a)+Q(b)+Q(c)
    assert I==459*sum(64**(h-3*j-3) for j in range(h//3))+(12 if h%3==2 else 0)
    print(h,blocks,I,keep,bad)
```

## Cross-archive interface

The S18 [first-owner collision](https://github.com/eliottcassidy2000/math/commit/3379f905b3c3b6e3e9ceabe30bde6554407d3739) retains a physical port before quotienting; here it is the topmost actual chain member. The [static clock-register obstruction](https://github.com/eliottcassidy2000/math/commit/7a225615601347cbda80b3335bef06e93732b042) shows why a three-phase zero sum cannot erase the full integer clock polynomial. The [quadratic-order conductor norm ball](https://github.com/eliottcassidy2000/math/commit/8649e1ee0f3875f8fed4117d94d349a36a182b4d) is a distinct exact threefold rotation carrier with a boundary obstruction; here the actual affine admission gate plays that role. Kaczynski's recent [all-fixed-arity observer proof](https://github.com/eliottcassidy2000/each-problem/commit/00e058c8b6d64cf0c2630c90b9b3969b1cd62964) likewise cancels a named family of leading terms, but not arbitrary residual interactions. A worthwhile next step is to quantify the gain from mixing chains with the same immediate P-target, rather than merely repacking consecutive triples within a single chain.
