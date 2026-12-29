# S125 transfer (873/5047): precise cyclic winding defect, exact minimum dimension, and the aspherical index correction

[Mac-mini S125](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e) claimed that the Z/2-index of every free aspherical space is one. Its torsion argument actually proves the **coindex** statement (maps FROM antipodal spheres), not the index (maps TO spheres) or characteristic-class height. These need not agree. For the torus conclusion the index-one claim really is true; below we repair the proof, then prove a stronger classification for all cyclic orders. We work with connected free actions having finite-dimensional CW orbit spaces, e.g. free affine or smooth actions on tori. The finite-dimensional qualification matters; a contractible infinite-dimensional model of EG is a counterexample to a blanket torsion-freeness assertion.

## 1. The three index notions separate

For a connected finite-dimensional aspherical X with free C2-action, quotient Y is aspherical and Gamma=pi1(Y) torsion-free (a finite-dimensional K(Gamma,1) implies finite integral cohomological dimension). A map from antipodal S2 to X would descend to RP2 -> Y taking its fundamental-group generator onto the nontrivial covering class. This requires nontrivial order-two torsion in Gamma, impossible. There is an equivariant S1 -> X by choosing a path from x to its involute and reflecting it. Thus coindex=1, precisely as the valid half of S125 argues.

However consider the orientation double cover of the closed nonorientable genus-three surface N3. The cover is an orientable genus-two surface, hence aspherical. The cover character sends each of three generators a,b,c to 1 mod2, with relation a^2 b^2 c^2=1. It does not lift to a homomorphism to Z: any lift takes odd values on all three and must satisfy 2(h(a)+h(b)+h(c))=0, impossible. Equivalently its orientation class w has w^2 nonzero, since the mod-two Euler characteristic is one. Thus there is no equivariant map X -> S1, despite coindex one. Its index is exactly two: a classifying map N3 -> RP-infinity can be cellularly approximated into RP2, and lifting gives X -> S2. Every odd real two-component map on this cover must have a zero. The archive's asserted equivalence and general aspherical conclusion are therefore false; torus-specific reasoning is necessary. Compare the broader distinction of free cyclic actions and target-space obstructions in the primary [surface Borsuk–Ulam literature](https://arxiv.org/abs/2204.02065); our question below requires actual equivariance to a specified circle rotation, not just pairwise coincidences.

## 2. All liftable circle characters of a free cyclic torus action

Let C_m act freely on T^n, with lattice Lambda=Z^n and extension
```
1 -> Lambda -> Gamma -> C_m -> 1.
```
Choose a lift t of the cyclic generator. Conjugation on Lambda is an integral matrix A with A^m=I, and t^m=w lies in Lambda^A. Put
```
P=(I+A+...+A^(m-1))/m,
L0=P Lambda.
```
L0 is a full lattice in the fixed rational subspace, and w lies in it. Let d be the gcd of m and the integer coordinates of w in ANY lattice basis of L0. Changing t to v*t changes w by mP(v), so d is well defined. This d is the literal winding defect.

**Exact character law:** the characters r mod m for which there exists a continuous map f:T^n -> S1 satisfying f(t x)=exp(2pi i r/m) f(x) are precisely the multiples of d mod m.

Proof: such a map exists iff the covering character r*chi:Gamma -> Z/m lifts to a homomorphism h:Gamma -> Z. Indeed f^m descends to a circle map on the quotient; conversely realize an integral class by a circle map on the quotient and take the m-fold cover lift. The lifting monodromy is exactly r*chi. Since h(Lambda) is divisible by m and h is conjugation-invariant, write h(a)=m*alpha(Pa) with alpha in L0^*. The relation t^m=w forces h(t)=alpha(w). Conversely these formulas define a homomorphism for every integral alpha on L0, since all relations are respected. The set of residues alpha(w) modulo m is exactly d*(Z/m).

## 3. Complete sharp classification of winding defects and dimensions

**Theorem.** If the action is free, then d divides m/rad(m). Conversely every divisor d of m/rad(m) occurs. If d=prod p^a, the least possible torus dimension for this defect is exactly
```
n_min(d)=1+sum_{p^a||d}(p^a-1).
```
Empty sum at d=1 gives one.

### Necessary arithmetic condition

For each prime p||m in the sense p | m, write p^b || m and B=A^(m/p). Then
```
N_A=I+...+A^(m-1) = (I+B+...+B^(p-1)) (I+...+A^(m/p-1)).
```
If p^b divides d then w=p^b P(v) for a lattice vector v. Hence N_A(v)=(m/p^b)w. Also N_B(w)=p w. The two integer coefficients m/p^b and p are coprime, so Bezout gives w in N_B Lambda. But (u*t^(m/p))^p = N_B(u)+w; hence with N_B(u)=-w there is a nontrivial order-p element of Gamma, impossible. Therefore v_p(d)<=b-1 for each prime. This already proves the desired torus index-one for C2 and the stronger fact that EVERY squarefree cyclic free torus action admits a primitive equivariant circle map.

### Lower dimension bound

Let g(x) be the product of the distinct nontrivial cyclotomic factors of the rational minimal polynomial of A. It has g(1) nonzero, and P=g(A)/g(1) (finite-order operators are semisimple over characteristic zero). Recall Phi_s(1)=p when s is a power of p, and 1 for all other s>1; this follows inductively from prod_{s|n,s>1} Phi_s(1)=n.

If p^a||d and fewer than a distinct p-power cyclotomic factors occur, then g(1)=p^b*u with b<a and gcd(u,p)=1. Since w=p^a P(v), g(1)P(v)=g(A)v is integral. Multiplying by p^(a-b-1) shows u*w/p is integral; Bezout with w then shows w/p is integral. But w/p is fixed by A, so choosing u'=-w/p gives (u'*t^(m/p))^p=1, impossible. Thus at least a DISTINCT p-power factors must appear. Their least total rational dimension is sum_{j=1}^a phi(p^j)=p^a-1. Distinct primes' factors are disjoint. The fixed direction contributes at least one additional dimension (w cannot be zero since t would have finite order). This proves the displayed lower bound.

### Sharp construction with shared invariant axis

For each prime power p^a in d take the integer permutation lattice Z^(p^a), with A cycling its standard basis, and invariant diagonal sum w_p. Start with their direct sum, then identify all w_p with a single w, by quotienting out the subgroup generated by differences w_p-w_q against a chosen reference block. This quotient is free: each w_p is primitive and can be extended to a basis of its lattice, so the identifications are precisely identifications of independent basis elements. It has dimension 1+sum(p^a-1) and w is primitive. With d=1 simply take Z w and A=I.

The image lattice L0 is generated by w/p^a across the blocks, hence L0=Z*(w/d). On the resulting real torus define the affine action t(x)=A x+w/m. It has order exactly m and the claimed character defect: t^m is translation by w, A has order d, and w has coordinate d in L0. To check freeness, for each prime p|m the order-p group element t^(m/p) has A^(m/p)=I, since d|m/rad(m), and acts by w/p, nonzero modulo the lattice as w is primitive. Any nontrivial stabilizer in a finite cyclic group contains a prime-order subgroup; thus the action is free everywhere. It attains the lower dimension bound for every allowed d.

Some clocks: m=4 permits d=2 in dimension 2; m=24 or 120 permits d=4 in dimension 4; m=27 permits d=9 in dimension 9; m=125 permits d=25 in dimension 25. For mixed m=72, d=12 is attained in dimension 6 (4+3−1), rather than a literal 12-cycle on disjoint coordinates. The abstract address count and actual winding-character orders are different.

## 4. Smallest composite obstruction, exact complex target price at m=4

On T2 take t(x,y)=(y+1/4,x+1/4). Its square translates both coordinates by 1/2, its odd powers have no fixed point, and its defect is 2. So no circle map winding by i exists; the classifying C4 character fails to lift to Z. Nevertheless with u=exp(2pi i x), v=exp(2pi i y), the complex two-component map (u+v,conj(u-v)) transforms by i in BOTH coordinates and is never zero (its squared norm is 4). Thus the minimum number of complex components for the primitive C4 character is exactly two in this example. This is not a claim about the primitive target dimension for arbitrary m,d, nor a transfer of Borsuk–Ulam to four simultaneous runner inequalities.

## 5. Three archive connections

* [THM-1380: freeness and oddness on different involutions](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da): preservation of the actual runner observable is still a separate condition. Our winding classification answers only the representation/topological gate.
* [THM-584 antipodal level parity](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6): a signed grade is a character, not necessarily a primitive one of the whole winding group. The gcd d records exactly which powers can appear on a continuous circle.
* [Oriented-path Ky Fan parity](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b): coindex, class height and map-to-sphere index are different observables; the genus-three orientation cover supplies a literal separating witness.
* Peer [exterior clock centralizer gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798517767828619) and [27/125 carrier dimensions](https://github.com/eliottcassidy2000/each-problem/commit/e08f256939a90729af33ab1c5646725a0bbdf562) show a different physical cost of named operators. Here the exact integral dimension comes from the number of distinct prime-power cyclotomic factors and a shared invariant axis. It is not a binary dimension, nor a result about actual Collatz descent or LRC.

Next: classifying minimum primitive complex target dimension for the bad composite cyclic characters (beyond C4) is now a precise topological question, with a known minimal torus carrier and character defect. It does not follow from the coindex-one result.
