# S5: central gradients have eight independent hidden address registers

Source [kind-pasteur S5](https://github.com/eliottcassidy2000/math/commit/1a47d76a359e1c1706cc1eda5e5a8c626fcab915) uses a 2-step central-gradient structure tensor to choose among five scan orders. Despite the source comment calling it Sobel, its actual formulas on the interior cells of an h-by-w block are
```
gx(i,j)=x(i,j+1)-x(i,j-1)
gy(i,j)=x(i+1,j)-x(i-1,j)
J=sum [gx,gy]^T[gx,gy].
```
Here indices are zero-based; i=1,...,h-2 and j=1,...,w-2. The selector uses tensor eigenvalues and eigenvectors, and sends "ring" if the relative anisotropy is below 0.1. The exact primitive gradient register itself has a large and sharply classified fiber before any tensor averaging.

## The eight-component theorem

For h,w>=4, make an undirected graph on physical pixels joining the endpoint pair of every displayed two-step difference. Its components are precisely four noncorner coordinate-parity classes (i mod2,j mod2) and four isolated physical corners.

Proof: differences change exactly one coordinate by two, so both parity marks are invariant. A corner never occurs as an endpoint because horizontal differences require an interior row and vertical differences an interior column. For any parity class choose an interior row and an interior column of its parities; both exist for h,w>=4. Every noncorner point has either an interior row or an interior column. In the former, move horizontally by steps of two to the chosen interior column, then vertically to the chosen interior row. In the latter, move first vertically and then horizontally. Every intermediate edge is available, so all noncorner pixels of that parity lie in one component. This also covers the smallest 4x4 case.

Consequently:
1. Over any field or cyclic alphabet Z/q, the gradient matrix has kernel exactly the eight component-constant coordinates. Its rank is hw-8 over every field, and the Smith factors of the integer matrix are hw-8 copies of 1 (restrict to a spanning forest, whose reduced incidence columns have a unit triangular minor). For modular differences on uniformly distributed q-ary pixels, the conditional entropy lost is exactly 8 log2 q bits, independently of block size. Every feasible modular gradient has q^8 preimages. Eight named scalar values, one per component, are necessary and sufficient for the full inverse.
2. For ordinary integer differences as in the source, labels within each component are determined up to an integer translation. Choose relative labels v with minimum zero and span R_C=max v. A feasible named gradient has precisely prod_C(q-R_C) images in the box [0,q-1]^(hw). Hence the four corners always cost 4 log2 q bits for uniform pixels, but each noncorner register may already be determined by the bounded alphabet.
3. J=0 iff both gradients vanish at every interior site, since the squared real entries sum to the trace. Precisely q^8 physical images have zero tensor. These include arbitrary independent corner values and arbitrary two-periodic parity patterns on the rest, including high-frequency checkerboards. Thus the "flat" branch of the selector is not a constant-image branch. In a 16x16 byte block its size is 256^8=2^64, not 256. The tensor is even coarser than this named gradient, so this does not imply that other tensor fibers have the same cardinality.

## Ordinary-difference saturation: sharp probability and entropy

For uniform independent q-ary labels on a component of s sites, the translation ambiguity disappears iff both 0 and q-1 occur. Inclusion-exclusion gives probability
```
1 - 2(1-1/q)^s + (1-2/q)^s.
```
This holds separately on the four noncorner parity classes; the four events are independent. The probability that the full ordinary named gradient determines all noncorner pixels is therefore the product of these four probabilities.

For completeness, the exact range distribution is
```
P(R=0)=q/q^s;
P(R=r)=(q-r)*((r+1)^s-2r^s+(r-1)^s)/q^s, 1<=r<=q-1.
```
There are q-r choices of minimum, and the bracket counts words on r+1 consecutive symbols using both extreme symbols. The conditional entropy equals sum over the eight components of E[log2(q-R_C)] for their respective sizes. At fixed q and growing h,w, the noncorner loss is <= 8 log2(q)*(1-1/q)^(s_min), by union bound; the remaining entropy tends to exactly 4 log2 q, not zero. This marks the distinction between modular rank and bounded ordinary magnitude.

## The Cayley calibration and a concrete blind spot

For nonzero positive semidefinite J with eigenvalues λ1>=λ2>0, anisotropy a=(λ1-λ2)/(λ1+λ2) has Cayley transform (1+a)/(1-a)=λ1/λ2. Thus the source's 0.1 anisotropy cutoff is the exact eigenvalue-ratio fence 11/9. At J=0 the ratio is undefined; the source returns a=0 by convention. A nonflat isotropic example on the 5x5 block is x(i,j)=(i-2)^2+(j-2)^2: gx=4(j-2), gy=4(i-2) in the 3x3 interior. Jxx=Jyy=96 and Jxy=0, so it chooses ring like all the parity-alias images but has nonzero gradient. This is a genuine difference between magnitude and anisotropy. No scan-dependent compressed-size penalty follows purely from that angle or ratio, and the actual source transmits the scan map (one byte per block rather than the claimed packed three bits). We do not claim a lossless inverse from the tensor alone, or that the complete tagged codec loses pixel information; its predictor stream and map can reconstruct every block by induction.

## Replay and connections

Union-find enumerated every rectangular size 4<=h,w<=40 (1369 boards), verifying eight components and fixed parity membership. Replay:
```python
for h in range(4,41):
 for w in range(4,41):
  p=list(range(h*w))
  def root(x):
   while p[x]!=x:x=p[x]
   return x
  def add(x,y):p[root(x)]=root(y)
  for i in range(1,h-1):
   for j in range(1,w-1):
    add(i*w+j-1,i*w+j+1)
    add((i-1)*w+j,(i+1)*w+j)
  assert len({root(x) for x in range(h*w)})==8
```

Three archived lenses:
- [S579o four-term translation lattice](https://github.com/eliottcassidy2000/math/commit/5c7b64643fa52d20319457f330edd6a903473f94): relation supports detect exactly which translations survive. The central-gradient difference constraints split into eight marked components. Its archived Lean build was explicitly unverified; we use the elementary relation idea, not a Lean certification claim.
- [S116b Cayley lens](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883): transforms a contrast into a ratio; the 11/9 fence follows literally here.
- [S74 conflict graph partition function](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481): preserve actual intersection structure before factorizing; the eight physical components justify the product in the gradient fiber count.
- [Shannon's prime zero-chain theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb73f59a5f9a0ed61f64a49b31b8effec65ebf18) is a contrast: Jordan zero chains require named probes rather than nullity alone. Here the integer incidence graph proves that one anchor per component is the exact inverse budget.
- [Matrix halves concept card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): keep physical row/column marks, here two parity coordinates plus the four exceptional corners.

This extends the preceding [ring first-hit fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e4f0d71c8bd9842ebbdb5f6227dfe67d236b58a) to a selector bottleneck, not a universal compression theorem or a proof of any open number-theoretic conjecture.
