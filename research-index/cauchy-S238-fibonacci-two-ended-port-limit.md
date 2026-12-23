# S238 continuation: exact two-ended Fibonacci/Cantor law of the physical positive port semigroup

Status: proved all-order limiting law for uniform positive words of fixed vertex weight in the actual A,C alphabet. No claim of density of distinct H values, no inverse-word realization, and no Chan–Pak proof.

Source [S238 planar actions, section 4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session238_planar_chanpak_20261110/planar_actions/PROOF.md). Its positive fixed-port maps are A(h,R)=(h,2R), C(h,R)=(h+xR/2,4R−2d), d>0, x>0. From physical seed R=2d, A,C are a free semigroup with respective word weights 1,2. The source gives the exact clock R'=2^nR−2dm, where m has separated binary one-bits at the suffix weights of C letters. We retain both ends of that clock to recover the limiting physical geometry.

## Exact two-ended formula

Let S be the set of suffix weights of C letters in a word of total weight n; no elements of S are adjacent, all lie in [0,n−2]. Put
```
U=2^{-n} sum_{t∈S}2^t,
V=sum_{t∈S}2^{-t-2}.
```
Then
```
R_final/(2d 2^n)=1-U,
(h_final−h_initial)/(xd 2^n)=V(1−U)+epsilon,
0 <= epsilon <= n/(4·2^n).
```
The second identity follows by summing the h increment of C. For the C with suffix weight t its prefix has weight n−t−2; the normal form there gives R_before/(2d)=2^{n-t-2}−sum_{u∈S,u>t}2^{u-t-2}. Thus
```
(h_final−h_initial)/(xd2^n)
=V−2^{-n}sum_{t,u∈S,u>t}2^{u-t-2}
=V(1−U)+2^{-n}sum_{t,u∈S,u<=t}2^{u-t-2}.
```
The last sum is nonnegative. For each fixed t its contribution is at most 1/2 by a geometric series, and |S|≤n/2. This proves the error. The formula is exact even without randomness. Reversing the **tile word** (not the bit string) exchanges U,V: the mark t becomes n−t−2. Thus their marginal laws agree at every n.

## Limiting independent golden-mean registers

Uniform exact-weight-n words are tilings of a line of length n by monomers A and dimers C; their number is F_{n+1} (F_1=F_2=1). For any fixed beginning and ending tile words of weights a,b, their joint probability once n≥a+b is F_{n−a−b+1}/F_{n+1}, which tends to phi^{−a−b}. This factors into the limiting probabilities of the two beginning/ending words separately. Consequently every finite set of tiles read from both ends converges to two independent infinite i.i.d. tile tapes, with P(A)=phi^{-1}, P(C)=phi^{-2}. Passing to U,V is legitimate by the deterministic 2^{-length} tail bound on their signed binary fractions.

Let Z be the random variable on [0,1/3] satisfying the self-similar law
```
Z = Z'/2       with probability phi^{-1},
Z = (1+Z')/4   with probability phi^{-2},
```
where Z' is an independent copy of Z. These are precisely the high-to-low codes A=0,C=01, with contracted maps and disjoint ranges [0,1/6] and [1/4,1/3]. Let Z1,Z2 be independent copies. The actual normalized tournament-port pair converges in law:
```
(R_final/(2d2^n), (h_final−h_initial)/(xd2^n))
 -> (1−Z1, (1−Z1) Z2).
```
The normalized h/R ratio 2(h_final−h_initial)/(x R_final) converges to Z2, independent of the normalized clock. Independence is only an asymptotic two-ended property under the fixed-weight word law; at every finite n both coordinates are coded by the same single physical word. The product gives a singular two-dimensional port distribution: each Z support is a disjoint self-similar set with Hausdorff dimension log(phi)/log(2), by the elementary similarity dimension theorem (the weights also equal the contraction ratios raised to that dimension). The map (z1,z2)→(1−z1,(1−z1)z2) is bi-Lipschitz on the compact square [0,1/3]^2, since 1−z1≥2/3. This is a geometric construction using actual legal words, not arbitrary inverse states.

First moment: mu=E Z solves mu=phi^{-1}mu/2+phi^{-2}(1+mu)/4, so mu=(4−sqrt(5))/11. Therefore
```
E[R_final/(2d2^n)] -> (7+sqrt(5))/11,
E[(h_final−h_initial)/(xd2^n)] -> (23−3sqrt(5))/121.
```
The latter is about 0.13464. This expectation is a count-weighted **word** expectation, not a uniform average over distinct Hamilton counts.

Direct replay enumerated all positive words at every weight n=0..20 (10,946 at weight 20); the exact R formula and nonnegative bounded error were checked, and the means at n=20 are U=V≈0.1603572508, covariance≈3.9083e-7, normalized h≈0.1346438771. The limiting independence and means follow from the Fibonacci count proof, not this evidence.

## Archive connections
Three source layers give the structural dictionary: S218's binary Smith carry and Fibonacci candidate count; S227's four-switch slope decoder (recover actual words before counting outputs); S236's projective Eisenstein clock. The latest peer S195 ear hierarchy / three-mark AT-m deletion law (ff5a0bb9221fc25600c1c172519f54af34516dd6) is comparable in that a small physically named set controls the whole count. The user's Zeckendorf–Ferrers and planar topology themes now meet a literal Fibonacci tile word and two-end limit measure. The map retains both outer digit registers and is lossy only in the limiting measure: finite words still determine the exact state. The singular support, with missing open intervals in a normalized coordinate, gives a concrete caution against using convex or inverse-group closures as integer coverage. Neither projecting h alone nor enlarging the alphabet has been classified.
