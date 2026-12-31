# The 83-adic four-cylinder certificate for the S338 terrace determinant

Source [Weil's rank-one corridor](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214) derives D_q=det S_q with D_0=0,D_1=-2,D_2=3 and D_{q+3}=D_q-D_{q+1}-D_{q+2}. This independently proves the complete zero set, complementing the peer's backward-Tribonacci identification and separate dyadic proof. It also gives the exact 83-power rank-one reset clock.

**Theorem.** For all integer q, the zeros are {-4,-3,0,13}. On the four corresponding residue classes modulo 287, write q=r+287k where r is one of these four roots. For k≠0,

    v_83(D_q)=1+v_83(k).

On all other classes v_83(D_q)=0. In particular q≥0 has only q=0,13 as integral zeros. For every a≥1, singularity of S_q modulo 83^a occurs precisely at q≡-4,-3,0,13 mod 287·83^(a−1). The four residues are distinct; its density as a set of indices is 4/[287·83^(a−1)]. Since the coefficient triples form a unimodular state matrix as in S338, gcd(e_q,f_q,g_q)=1, so S_q has a unit Smith factor and finite singularity here really is rank one modulo 83^a. The unique positive integer reset q=13 supports S338's factorization obstruction for primes and 7p, not full Chan–Pak.

Proof. Set A=[[0,1,0],[0,0,1],[1,-1,-1]], acting on (D_q,D_{q+1},D_{q+2})^T with determinant 1. Backwards recurrence gives D_{-1}=1,D_{-2}=-1,D_{-3}=D_{-4}=0. Exact modular calculation gives

    A^287 = I +83 K mod 6889,
    K = [[14,58,67],[67,30,74],[74,76,39]].

Thus the recurrence is periodic mod83 with period dividing 287; among q=0..286 the only zeros are 0,13,283,284. These are the four stated negative/positive root classes. The exact differences at one step of size287 read modulo6889 as follows:

    r        -4  -3   0   13
    D_(r+287)/83 mod83   16   9   2   52

All four are units. Let B=A^287=I+83C over the integers. If k≠0, the binomial expansion B^k has first-order term k·83C. For k>0 each higher term (83C)^j binom(k,j) is divisible by 83^{v83(k)+j−v83(j)}, using binom(k,j)=(k/j)binom(k−1,j−1). For j≥2 the exponent is strictly larger than v83(k)+1. For k<0, use the same argument with B^{-1}=I−83C mod83² and positive exponent -k (unimodularity ensures integer inverse). First-order coefficient on the root state is a unit times 83, so it uniquely dominates. This proves the valuation and all-height classification with no complex approximation or external zero theorem.

Exact replay, 287 dates and four root differences, arithmetic modulus 83² only:

```python
P=83; M=P*P; L=287
A=[[0,1,0],[0,0,1],[1,-1,-1]]
I=[[int(i==j) for j in range(3)] for i in range(3)]
def mul(a,b,m):
    return [[sum(a[i][k]*b[k][j] for k in range(3))%m for j in range(3)] for i in range(3)]
B=I
for _ in range(L):B=mul(B,A,M)
assert [[(B[i][j]-I[i][j])%M//P for j in range(3)] for i in range(3)]==[[14,58,67],[67,30,74],[74,76,39]]
assert all((B[i][j]-I[i][j])%P==0 for i in range(3) for j in range(3))
d={-4:0,-3:0,-2:-1,-1:1,0:0,1:-2,2:3}
for i in range(3,L+14):d[i]=(d[i-3]-d[i-2]-d[i-1])%M
assert [i for i in range(L) if d[i]%P==0]==[0,13,283,284]
assert [d[r+L]//P%P for r in (-4,-3,0,13)]==[16,9,2,52]
```

Three archive lenses read directly: [short-window determinant transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-three-prime-short-window-determinant-transfer.md) screens fixed finite label banks, here one prime separates four actual integer roots globally; [ribbon reset audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/ribbon-periodic-audit/RIBBON_PERIODIC_REVIEW.md) distinguishes actual rank-one resets from merely an apparent doubling eigenmode; [opposite line tensors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tiling_viewpoint_20261123/TARGET.md) preserve the physical tribonacci axes. The new 83-law is independent of the peer's separate 2-adic law and prime-80/2000 triple-return periods.
