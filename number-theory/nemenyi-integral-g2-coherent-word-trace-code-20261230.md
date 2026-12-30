# Integral coherent G2 code: good-prime normalization and finite trace recovery

This extends the [characteristic-zero tensor-line normalization](https://github.com/eliottcassidy2000/each-problem/commit/886dc15589ce7e0e400553ca974a1c442cea24d1) to actual finite congruence rings rather than merely matching field-valued characters.

Let O be a DVR of residue characteristic p>3, R=O/(π^h). Use the standard octonionic G2 model on the imaginary basis of an eight-dimensional octonion algebra, with primitive alternating three-form φ and inner product Q. In the following explicit chart, Q is the identity matrix and the form is

φ=e123+e145+e167+e246−e257−e347−e356.

(The assertion uses this octonion model, or a transported integral chart; for an arbitrary integral form one must check the chart is an isomorphism.) Let rho,rho' be marked generator tuples in its G2(R), and suppose the reduction of rho acts absolutely irreducibly on the seven-dimensional residue module. Then:

1. The common invariant space in Λ³ over R is exactly Rφ. This holds even at p=7, without dividing by seven.
2. If C in GL7(R) intertwines the two tuples, C*φ=λφ with λ a unit, and **H=λ² C/det C** is an actual G2(R) intertwiner. No root extraction or unramified extension is needed.
3. The 49-word named Gram/successor code of length≤97 from the field case certifies congruence-ring conjugacy as well: if both tuples have equal code values mod π^h, there is a G2(R)-intertwiner. In particular equality mod π^h does not merely give equality over the residue field.

## 1. Integral decomposition without a traceless division

Define the map
```
Sym_Q(V) ⊕ V -> Λ³ V*
(A,w) -> [φ(A·,·,·)+φ(·,A·,·)+φ(·,·,A·)] + i_w(*φ).
```
This is G2-equivariant for the fixed Q, volume and φ. In the standard chart, the 28 independent symmetric matrix coordinates (including the full diagonal) and seven vector coordinates form an integral basis. The determinant on the 35 ordered three-form coordinates, using increasing tuples and the symmetric entries in lexicographic order, is **6442450944 = 3·2^31**. Exact recipe below. Thus the decomposition is an isomorphism over every ring with 2 and 3 invertible. This is stronger at p=7 than splitting symmetric matrices into the scalar and trace-zero spaces, which would require dividing by seven.

In the residue field, Schur's lemma gives exactly the scalar matrices among invariant symmetric endomorphisms, and no invariant vector. The invariant 3-form space is therefore one-dimensional; the primitive φ spans it. Over R, any invariant form reduces to a scalar multiple of φ; subtract that multiple, divide by π and repeat in the one-shorter quotient. Iterating proves that every invariant form is a multiple of φ mod π^h. This argument is about the actual joint generator equations.

## 2. A direct octonion proof of the scalar normalization over R

For an invertible C with C*φ=λφ, primitivity implies λ is a unit. Use the volume-valued bilinear form (i_x φ)∧(i_y φ)∧φ = 6 Q(x,y) vol. Its behavior under C shows

Q(Cx,Cy)=μ Q(x,y), with μ=λ³/det C.

Define P by Q(P(x,y),z)=φ(x,y,z). Then P(Cx,Cy)=(λ/μ) C P(x,y). The octonion norm identity Q(P(x,y))=Q(x)Q(y)−Q(x,y)², evaluated for two standard orthonormal basis vectors, gives λ²/μ=μ² and hence λ²=μ³. Put a=λ/μ=det C/λ². We have a²=μ and a³=λ. Thus H=C/a preserves Q, φ, and has determinant one (det C=λ³/μ=a^7). It preserves the octonion multiplication on scalar plus imaginary parts, so is in the octonion automorphism group G2(R). This proof is ring-theoretic, not a reliance on field-valued normalizers or a cube-root choice.

For exact representations over K=Frac(O), even a GL7(K)-intertwiner becomes integral after multiplying by a scalar to make it a primitive integral matrix: its reduction is a nonzero map from an absolutely irreducible residual representation to a module of the same dimension. This is invertible, so the primitive matrix belongs to GL7(O). The same normalization gives G2(O). This requires residual absolute irreducibility, not just irreducibility over K.

## 3. Congruence-ring word-trace code

Modulo π let W_i, 1≤i≤49, be a basis of Mat7 consisting of named words of length at most 48, with W_1=1. Such a basis exists via Burnside and increasing algebra spans. Their integral lifts form an R-basis by determinant unit/Nakayama. Their Gram matrix G_ij=Tr(W_iW_j) is unimodular. Compare in the other tuple G and the matrices Tr(s W_i W_j) for every marked generator s. Equal values in R imply the other 49 words are an R-basis too and determine the identical left-multiplication operators in these bases.

The linear basis transport commutes with generator multiplication and carries identity to identity, hence is a unital R-algebra isomorphism Mat7(R)→Mat7(R). Such isomorphisms are inner over this local ring: for transported matrix units E'_ij, pick a primitive generator v of im(E'_11), which is a rank-one direct summand; the seven vectors E'_i1 v form a basis (check mod π, then lift invertibility). In that basis all E'_ij are the standard matrix units. This provides C in GL7(R), then §2 supplies H in G2(R). Word lengths and read counts are ≤97 and 49²(1+|S|). For a finite algebra-generating subset of a non-finitely-generated group, the remaining actual group elements need their own marked reads to assert conjugacy of the whole group.

## Exact matrix determinant replay

```python
from itertools import combinations
T=list(combinations(range(7),3))
terms={(0,1,2):1,(0,3,4):1,(0,5,6):1,(1,3,5):1,
       (1,4,6):-1,(2,3,6):-1,(2,4,5):-1}
def sign(a):
    if len(set(a))!=len(a):return 0
    return (-1)**sum(x>y for i,x in enumerate(a) for y in a[i+1:])
def phi(a):return sign(a)*terms.get(tuple(sorted(a)),0)
def star(a):
    u=[i for i in range(7) if i not in a]
    return sign(a)*sign(u+sorted(a))*phi(u) if len(set(a))==4 else 0
C=[]
for u in range(7):
    for v in range(u,7):
        col=[]
        for t in T:
            s=0
            for pos,r in enumerate(t):
                if r==v:
                    z=list(t);z[pos]=u;s+=phi(z)
                if u!=v and r==u:
                    z=list(t);z[pos]=v;s+=phi(z)
            col.append(s)
        C.append(col)
for w in range(7):C.append([star([w,*t]) for t in T])
M=[list(row) for row in zip(*C)]
prev=1;sgn=1
for k in range(34):
    i=next(i for i in range(k,35) if M[i][k])
    if i!=k:M[i],M[k]=M[k],M[i];sgn=-sgn
    p=M[k][k]
    for i in range(k+1,35):
        for j in range(k+1,35):
            z=M[i][j]*p-M[i][k]*M[k][j]
            assert z%prev==0
            M[i][j]=z//prev
        M[i][k]=0
    prev=p
assert sgn*M[-1][-1]==3*2**31
```

Independently checked the volume identity coefficients (6I) and 1000 integer vector-pair norm cases in this chart; the norm identity itself is the standard composition-algebra identity, not inferred from random testing.

## Scope and links

The field-level proof was connected to [Paper XLV's coherent G-code warning](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex#L61) and the actual G2 descent. This integral result now supplies explicit coherent codes at good primes for a fixed residual-irreducible object. It is not a general integral comparison for reducible representations, an occurrence theorem, motivic ell-independence, or an all-place absolute-shtuka descent. No claim that an arbitrary unmarked local Satake deck yields the named word code.

Historical links: [Frobenius Gram vs integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [named Smith alignment](https://github.com/eliottcassidy2000/math/commit/ecdd62099fc73c63f0deb757d3d81fcdc37a585e), and [transversal Smith factors](https://github.com/eliottcassidy2000/math/commit/8a666241a69015e5ce8fd2da11bbd80605266be5) motivate the joint mark and the distinction between residual unit pivots and scalar character recovery.
