# S201: complete synchronized rank-two frame transport and one-reset Smith residues

**Proved** for the actual common-word source pencil, all odd moduli. The original S201 rank-one prime obstruction remains valid. The theorem supplies exact local independence-loss coordinates and prime screens, not exact positive target occupancy.

Sources: [S201 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S201.md), rank-pencils/PROOF.md, synchronized-joint-inverse from S200, physical-existence and signed-positive-section. [S198 reset-free source group](https://github.com/eliottcassidy2000/each-problem/commit/7735530af22393b98c8c871835535de0fb017318) is the key proved input. Roots S107 mixture rank, S114 hidden phase, S170 integral guard jets, S195 factorial observer. Peer Hadamard S306 [all-field Hankel rank](https://github.com/eliottcassidy2000/each-problem/commit/1c086d1cab224772fe60dfaa96808c9afdf8a308) and S29 Kaczynski marked arc-shadow fibers are examples of retaining a named multi-column register rather than testing scalar margins. No assertion from Soulé's attached abc paper is used.

## 1. Stronger group lemma: two columns, not one

Use the same Z-chart p=0 as S198 with (x,y,z)=(a+f+e,f,e). All three physical loop words Z,OZ,JOZ are invertible modulo any odd m, and their positive monoid equals their finite group. Their matrices A,B,C and elementary conjugations were explicitly derived in S198. Write m=3^k b with gcd(b,6)=1.

On the b-shore the S198 proof actually constructs **every elementary transvection localized on b** while acting as identity modulo3^k, hence all SL3(Z/b). Over any local prime-power ring every ordered 3×2 matrix of rank two modulo the underlying prime extends to a determinant-one 3×3 basis: the two columns are independent modulo p, choose a third completing the basis and multiply the third column by its unit determinant inverse. CRT joins these completions. So SL3(Z/b) acts transitively on the ordered primitive frames.

On the 3-shore the full group is stronger than one-vector transitivity. S198 enumerates GL3(F3) exactly (11,232 matrices). For j>=1 the word A^(2*3^(j−1)) equals I+3^j E11 modulo3^(j+1). Its conjugates realize all rank-one projectors P=ul with l(u)=1 at that infinitesimal level, because every mod3 invertible matrix is an actual group word. The projectors span **all** Mat3(F3): E_ii are projectors and E_ii+E_ij are projectors for i!=j. Their differences supply every matrix unit. Therefore products of conjugates and their powers realize every I+3^j M modulo3^(j+1); cross terms vanish since 2j>=j+1. Induction lifts any requested invertible matrix mod3^k, choosing an arbitrary base word modulo3 then correcting matrix error in its congruence kernels. Thus the image is GL3(Z/3^k).

To transport an arbitrary ordered primitive frame to another at modulus m, first match the 3^k shore by the lifted group, then match b by localized elementary matrices. The physical words remain the same on both columns at each stage, and modular inverses are realized by finite positive powers at the *full* modulus. No rank-dropping move occurs within the loop words.

## 2. Apply to the synchronized physical pencil

S201 seeds w=b=(3,1,3,1), q=z=(1,0,2,0) in raw (D,E,U,d). The first is physical, the second auxiliary; no physical q is asserted. In the Z-chart they are respectively
```
(2,0,1), (2,1,0).
```
Their cross product is (-1,2,2), primitive over Z. Hence for every odd m the common reset-free loop orbit of these columns is exactly the set of 3×2 frames independent modulo every prime dividing m. The cardinality is
```
prod_(p^e||m) p^(6(e−1)) (p^3−1)(p^3−p).
```
The initial frame has rank two over Q; every loop preserves it there and preserves the odd part of the gcd of its exterior coordinates, since the determinant is a power of two. This retains actual common-word synchronization and the source property of w. It is not a Cartesian product of independently selected columns.

## 3. One literal balance reset has a COMPLETE local Smith image

Append the single physical chronological word R=OJ (equivalently JZ). On the Z-chart its image is balanced, f=p=0. If we read the two nonzero positive coordinates (a',e'), its matrix is
```
R_2 = [[1,1,1],[1,−1,1]]
```
on (x,y,z). This map has a unit 2×2 minor at every odd modulus and is split surjective; its kernel has rank one.

**Theorem.** The possible 2×2 matrices of balanced output coordinates on the two synchronized columns, after arbitrary reset-free loops followed by R, are EXACTLY matrices Y over Z/m whose entries generate the unit ideal. In other words Y has rank>=1 modulo each prime dividing m, while rank two is optional and can vary by prime.

Necessity: if both columns mapped to zero mod p, both lay in the one-dimensional kernel of R_2, impossible for a primitive frame. Sufficiency: work locally. Choose coordinates with R_2 the projection to first two rows; given Y, if its reduction already has rank2 choose any third row, otherwise rank1 allows choosing a third row independent of the nonzero rowspace. Lift that extra row to Z/p^e; the frame is primitive. CRT joins the chosen preimages into a primitive frame mod m, and section2 supplies a single literal word realizing it. The physical reset produces Y.

Hence the exact number of possible Y is the fourth Jordan totient
```
J_4(m)=m^4 prod_(p|m)(1−p^(−4)).
```
In particular rank-two independence can be lost at selected finite primes or precision levels without the common source pair becoming globally proportional.

For the denominator-free odd Smith sidecar, if the frame columns have cross product c=(c1,c2,c3), then
```
det(Y)=2(c1−c3).
```
Since c is primitive at every prescribed odd prime before reset, and after reset Y can be prescribed as any primitive matrix, the valuation of det(Y) can be chosen ARBITRARILY at any finite list of odd primes: to require v_p(det)=j, use Y=diag(1,p^j) mod p^(j+1) (choose j=0 for unit), then CRT. Imposing a finite nonzero valuation at even one prime certifies rank two over Q. The first Smith slot is a unit at all tested primes, the second has exactly the prescribed valuation. This controls the actual mixed determinant charge, not its unbounded integer size or all primes at once.

Uniform formal primitive-frame sampling gives for a fixed prime power p^e the exact fraction of output determinants divisible by p^h, 1<=h<=e:
```
p^(−h)(1−p^(−2))/(1−p^(−3)).
```
Indeed all primitive cross-products occur equally often (SL3 acts transitively on primitive bivectors); for c1−c3=0 mod p^h there are p^(3e−h) triples, of which p^(3e−h−2) have all entries divisible by p. Divide by p^(3e)(1−p^(−3)). This is a uniform finite frame law, not an equidistribution theorem for chronological physical words.

## 4. Exact prime-residue exclusion after a rank-one local reset

At a prime p, if w,q are locally proportional with w nonzero and q=cw, the inherited target n=K(v,w)+L_k K(v,q), L_k=2(2^k−1), satisfies
```
n = (1+2c(2^k−1)) K(v,w) mod p
```
for EVERY physical test v. If c=0 or c=1/2 this multiplier never vanishes. Otherwise it vanishes exactly when 2^k=1−1/(2c) modulo p. This is either empty or one residue class of k modulo ord_p(2), a literal target-independent prime wall (unless n equals p). Since primitive Y can prescribe any local proportional ratio with w nonzero, one reset can create any such modular wall, while maintaining rank two over Q by specifying a nonzero determinant at higher precision. This sharpens the full rank-one obstruction without conflating rank loss modulo a prime with true integral factorization.

At the fixed probe t, K(t,w)=2a'+3e' on the balanced plane, and likewise for q. For arbitrary desired (m,h) modulo an odd modulus, choose Y with these readouts, ensure its mod-p matrix is nonzero using a free kernel coordinate on either column, and apply section3. So even this complete joint residue plane is physically attainable by synchronized loops; the actual strict integer inequalities 3<=h<m<2h and positive height and membership remain crucial for exact targets.

## 5. Exact replay

BFS on the actual 3×2 frame using A,B,C modulo m, then apply R_2 to every frame and deduplicate Y:
```
[{"m":3,"frames":624,"targets":80},{"m":5,"frames":14880,"targets":624},{"m":7,"frames":114912,"targets":2400},{"m":9,"frames":454896,"targets":6480},{"m":15,"frames":9285120,"targets":49920}]
```
Each frame is encoded by its two base-m triples; each step multiplies BOTH columns by the same generator. Counts agree with the displayed frame product and J4(m), including the exceptional p=3, its square9, and mixed modulus15. The lifting and elementary proofs justify every odd modulus, not extrapolation from the table.

This is a full local rank and Smith-image theorem. It does not provide an exact-target source with bounded height, prime infinitude, a proof of abc, or unrestricted C1/C2/C3 occupancy.
