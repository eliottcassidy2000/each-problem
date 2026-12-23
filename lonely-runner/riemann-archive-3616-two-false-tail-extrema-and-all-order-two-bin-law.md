# Archive 3616 — two false tail extrema repaired on all APs; all-order two-bin geometry

Source [Klein S254](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) and actual [THM-717](https://github.com/eliottcassidy2000/math/blob/eb365f33823562e249ac53b0e32b43e9775f7301/01-canon/theorems/THM-717-k9-base-tail-decomposition-isolates-cancellation.md), frozen index 3616. Its Abel identities are correct; BOTH proposed negative-tail extremal bounds are false beyond the historical boxes. The same applies to the asserted vanishing with diameter. This note proves the exact repaired extrema over all positive APs and derives an all-order independent and physical two-bin law. General base remains open.

## 1. The two literal counterexamples

N=empty count among seven bins, p_i=P(N=i), T_i=P(N≥i). Source k9 defines POS9=6T1+4T2+2T3, J=POS9−2(p5+3p6). The conjecture p5+3p6≤1/7 fails on **E={1,8,15,22,29,36,43,50,57}**: exact p5=1/19, p6=2/57, so p5+3p6=3/19=1/7+2/133. The source's identification of all two-bin bunching with a single contiguous 2/7 arc is not valid: of p5, 2/57 is adjacent bins and **1/57 is bins at cyclic distance three**. 

Source k8 defines POS8=(2/3)T1+(37/126)T2+(5/126)T3, NEG8=(2/21)T4+(1/9)T5+(1/126)T6. Its NEG8≤655/24696 fails on **E={2,9,16,23,30,37,44,51}**: exact p4=2039/20757, p5=1/17, p6=2/51; NEG8=1448/48433>655/24696. The striking pair of failures is the same seven-step resonance, but a different leading register (1 for nine terms, 2 for eight terms).

All numbers here verified by literal rational event sweep. They refute the all-core separation conjecture, not the underlying J or cubic requirement.

## 2. Sharp all-height repair on the positive AP subclass

Use the already proved [3615 AP Bernoulli jump formula](https://github.com/eliottcassidy2000/each-problem/commit/792307c97f55f9beb70db91dd0a8d1f4d1b85274). For E=a+b{0,...,k−1}, a,b>0, normalize gcd=1. Let U be torus mean and W_j the absolute cyclic jump weights for a statistic f. The physical bound is |F_f−U|≤g²/(112b) Σ W_j/(a+jb), g=gcd(7,b), with exact signed B2 formula for survivors. Four new extremal screens:

statistic | exact AP extremum | unique coprime pair | torus mean | rectangle | survivors
---|---|---|---|---|---
POS9 min | 4717/882 | (1,1) | 1705/294 | (1691,266) | 346
p5+3p6 max | 3/19 | (1,7) | 39/392 | (240,91) | 38
POS8 min | 1457/2520 | (1,1) | 9868/15435 | (1032,210) | 205
NEG8 max | 1448/48433 | (2,7) | 719/30870 | (489,113) | 79

Thus the CORRECTED separated inequalities still settle both requirements for every positive AP, without pretending their extrema align:
J≥4717/882−6/19=84331/16758>432/91, margin 62095/217854≈0.28503.
Eψ8≥1457/2520−1448/48433=9559703/17435880>2025/4004, margin 9640889/226666440≈0.04253.
These are sharp separate component bounds but not a claim that the difference bound is simultaneously attained. The proof is finite with analytic exclusion of all other pairs; no infinite tail is left within the stated subclass. 

Reproduction: use atlas(k), bank(), exact() and certify() from the complete standalone code in 3615. For lower bounds negate f and target. Add these calls:
```python
for k,f,X in [
    (9,[0,-6,-10,-12,-12,-12,-12],-F(4717,882)),
    (9,[0,0,0,0,0,1,3],F(3,19)),
    (8,[0,-F(2,3),-F(121,126),-1,-1,-1,-1],-F(1457,2520)),
    (8,[0,0,0,0,F(2,21),F(13,63),F(3,14)],F(1448,48433))
]:
    P,L=atlas(k); Q=bank(k,f,P,L)
    print(certify(Q[0],Q[1],X,lambda a,b:exact(a,b,Q)))
```
The actual run screened the above rectangles and reproduced 142 physical literal sweeps. For NEG8 the initial target at (1,7) was 4033/135450, smaller than the true max, so 79 surviving pairs are sufficient to prove the larger target: all others were already below the smaller bound. W arrays provide independent checks:
POS9 [272,256,224,120,0,120,224,256,272];
Bunch9 [12,4,0,0,0,0,0,4,12];
POS8 [1828,1660,874,178,178,874,1660,1828]/63;
NEG8 [104,76,48,0,0,48,76,104]/63.

## 3. A closed all-order two-bin geometry, with no full atlas needed

Let k≥3, phases α+jβ on the circle. If they occupy at most two of the seven sectors, at least two among the first three phases share a bin, forcing either near-zero step ||β||<1/7 or half-step ||2β||<1/7. After separating overlaps, there are exactly two types:

A. β near 0 (or 1): every step advances at most one bin along a fixed cyclic direction, so occupied bins are adjacent or identical. Reflect to β≥0, write y={7α}, z=7(k−1)β. One bin iff y+z<1; at most two adjacent bins iff y+z<2. Endpoints are ignored on Haar null sets. Since both conditions require z<2, these formulas stay within the near-zero step range.

B. β=1/2+δ with |δ|<1/14: the first two phases lie in bins at cyclic distance three. Each parity subsequence moves by 2δ, at most one bin, and cannot change to the other of these two bins. Thus both parity chains must each stay in their respective initial bin. Reflect to δ≥0, write u=7δ, m_e=floor((k−1)/2), m_o=floor((k−2)/2). Even constraint y<1−2m_e u; odd constraint {y+1/2+u}<1−2m_o u. The length of permitted y is exactly
(1/2−(2m_o+1)u)_+ + (1/2−(2m_e−1)u)_+.
Indeed split the odd phase at its wrap y=1/2−u and intersect with the even interval. The two cut lengths simplify because m_e−m_o is 0 or 1 and 0≤u≤1/2.

This exhausts exactly-two-bin and one-bin possibilities; cyclic distance two cannot occur for an AP of length≥3 occupying two bins. All three-way or more complicated occupancy configurations are outside this decomposition.

### Haar rank-two mean

With independent y,β uniform, integrate the triangles, counting both reflected halves:
P(N=6)=1/[7(k−1)],
P(N=5,adjacent)=2/[7(k−1)],
P(N=5,distance3)=1/28·(1/(2m_o+1)+1/(2m_e−1)).
Consequently Bunch=P5+3P6 equals 5/[7(k−1)]+ the distance-three term. These are the same means as the 3615 atlas, now closed formulas at EVERY k≥3.

At k=9 the mean is 39/392>0, so primitive E={1+j b} as b→∞ gives positive bunching limit, despite unbounded diameter. This rigorously refutes the source's diameter-vanishing rationale rather than merely finding a small numerical exception.

### Literal seven-step physical rails, all k≥5

For E={a+7j}, a=1 or2, the actual y is {aβ}, not independent. Integrating the same lines directly gives P6=P5_adj=2/[7(k−1)+a].
For a=1 the distance-three probability is 1/(14m_e+1): at β=1/2+δ, y=1/2+δ, even constraint δ<1/[2(14m_e+1)] is tighter than the odd constraint. For a=2 it is 1/(14m_o+9): y=2δ, and the even constraint δ<1/(14m_e+2) prevents additional odd wrap (k≥5); odd constraint δ<1/[2(14m_o+9)] is tighter. Therefore
Bunch(a=1)=8/[7(k−1)+1]+1/(14m_e+1);
Bunch(a=2)=8/[7(k−1)+2]+1/(14m_o+9).
Odd k,a=1 simplifies to 9/(7k−6), even k,a=2 to 9/(7k−5). For k=9, a=1 this is precisely 3/19. For k=8, a=2 these exact p5/p6 components are part of the maximizing NEG8; p4 comes from the full AP charge atlas. All-order claim here is the physical Bunch formula on these two rails, not their optimality across arbitrary k or nonAPs.

Verified exact 18 rank-two atlas cases k=3..20 and 32 physical rail cases k=5..20 independently of the extremal finite screens. Low k a=2 (k=3,4) can have a second wrap and is deliberately excluded from the physical formula.

## 4. Cross-branch dictionary

- [Omitted rungs as positive boundary pins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/omitted-rungs-as-positive-boundary-pins.md): removing a cross term can sharpen a symmetric gap bound only when its sign is controlled. The Abel decomposition is exact, but its two extremizers do not align; the two-bin parity chain carries precisely the missed branch.
- [Critical strips → simplex slack](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s46-strip-tiling-to-simplex-slack.md): rank-two torus strips retain an actual boundary instead of treating a pair of phases as independent. The two-triangle derivation is a direct elementary example.
- [20 book codegree and Pell return](https://github.com/eliottcassidy2000/numerology/blob/main/20/book-codegree-and-pell-return.md): codegree's equal coordinate and Pell's repeated diagonal are distinct uses of a shared index. The two parity chains likewise share a phase rather than multiply their probabilities.
- Peer Heraclitus [bilinear height-conditioned joint law](https://github.com/eliottcassidy2000/each-problem/commit/d98f65a34e50c8ef5916208e7e5b616ff1031332) makes the analogous distinction between raw Haar and actual coupled coordinates. Here the same triangle bank reads two different exact measures; the physical diagonal y=β raises Bunch above the incorrectly conjectured extremum.

Open: do the corrected pair of component bounds hold on NON-APs, or does a new resonant shape exceed them? The positive AP proof and all-order tail classification make precise where the prior decomposition failed. They do not establish THM-661, LRC14, or a universal covering-supply theorem.
