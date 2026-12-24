# S294 transfer: a finite tropical context bank and an actual four-digit excursion gain

Source: [math S294](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md), extending its 9→27 residual complementarity for uniform modules. This is an exact restricted Chan–Pak obstruction, not a coverage theorem.

## 1. The bank theorem

For a nonempty tournament T use the S294 odd-cycle-packing polynomial f_T(x), with f_T(0)=0, f_T(1)=H(T), and f_{T⊕U}=f_T f_U. Write F_k=Δ^k f(0), and use S293's physical uniform context gcd I=gcd_{k≥1}((k−1)! F_k). Define w(n)=v_p((n−1)!). For arbitrary integral f(0)=0,

    v_p(I)=min_{n≥1} (v_p(f(n))+w(n)).
    v_p(raw)=min_{n≥1} v_p(f(n)).

Indeed Newton inversion f(n)=Σ_{k≤n} binom(n,k) F_k shows the weighted minimum on evaluations is at least the corresponding minimum on differences, since w(n)≥w(k). Conversely F_k=Σ_{j≤k} (−1)^{k−j}binom(k,j)f(j) with f(0)=0 gives the reverse bound with the same monotonicity. This proof uses integral combinations, not a division by factorial; it applies at 2 as well.

For a fixed finite bank of nonempty tournament blocks B_i, put a(n)=(v_p(f_i(n)))_i. These are nonnegative finite integers because each polynomial has nonnegative coefficients and leading coefficient 1. For multiplicities r_i≥0, not all zero,

    v_p(I(⊕ B_i^{r_i})) = min_n (r·a(n)+w(n)).
    v_p(raw(⊕ B_i^{r_i})) = min_n r·a(n).
    v_p(H(⊕ B_i^{r_i})) = r·a(1).

Retain a positive address n only when no earlier address has all its coordinates ≤ a(n). Dickson's lemma (every infinite sequence of finite-dimensional nonnegative integer vectors contains an earlier coordinatewise smaller-or-equal vector) implies finitely many retained addresses. This one bank works for **every multiplicity vector**, simultaneously for raw and actual uniform-context gcd. Nonnegative r and monotone w justify discarding the dominated addresses.

There is an effective termination certificate: scan positive addresses ≤ p^B, keeping records. For each residue's first positive representative x≤p^B, calculate a_B(x) coordinatewise truncated at B, using f_i(x) mod p^B. If some record n≤x has a(n)≤a_B(x), certify the full residue, since actual evaluations have valuations at least a_B(x) and any positive representative is ≥x. Increase B until all residues pass. Termination follows from the finite record set and choosing B≥its largest valuation and p^B≥its largest address; then the true dominating record at each x also dominates its truncated vector. This yields finitely many exact affine chambers in multiplicity space. It is not merely separate minima at each prime or separate block minima.

For a power of any fixed block product g, let m=min_n v_p(g(n)), n_* the first address attaining m, c=w(n_*). Then

    v_p(I(g^r))=r m+c whenever r≥c,

since nonminimum valuations cost at least r(m+1), while all minimum addresses pay at least c. The bounded excess over raw may be nonzero permanently, whereas the scalar-context loss may grow linearly if v_p(g(1))>m. For any fixed bank, the raw-context excess is uniformly bounded by the largest w among its finite retained addresses. This is a different statement from an unbounded scalar-context loss.

## 2. Actual tournaments with four extra ternary digits

A=5 vertices, B,C=6 vertices. Orient each pair i<j as i→j iff the corresponding bit of the mask is 1, where bits increase in lexicographic order of pairs, else j→i. Take masks 40,80,88 respectively. Enumerating directed odd cycles gives
A: f=x^5+8x^3+6x; B: f=x^6+10x^4+16x^2; C: f=x^6+14x^4+18x^2.
The multiplicities count respectively (triangles, directed 5-cycles, disjoint triangle pairs)=(4,3,0),(5,6,1),(7,9,0). The polynomial coefficient uses 2c5+4pairs.

Take g=f_A f_B^3 f_C (29 vertices). For every positive n, use capped valuations min(4,v3(f_i(n))) on the mod81 residue. Their weighted sum a+3b+c is at least 10; equality occurs exactly at residues 11,16,38,43,65,70. At n=11 the actual triple is (2,2,2), and at 1 it is (1,3,1). Every nonminimum address has valuation ≥11. Since v3(10!)=4, the exact formulas for any r≥1 are

    raw exponent =10r; actual context exponent =min(11r,10r+4);
    scalar H exponent =11r.

Thus at r=4 and beyond the excursion factorial pays four ternary digits, not just S294's single digit, without a growing number of different block types. No claim that a single physical exterior realizes the gcd.

### Reproduction (Python 3, no dependencies)
```python
from itertools import combinations, permutations
def poly(n,mask):
    e=list(combinations(range(n),2))
    arcs=set()
    for k,(i,j) in enumerate(e):
        arcs.add((i,j) if mask>>k&1 else (j,i))
    cycles={}
    for l in (3,5):
        cycles[l]=[]
        if l>n: continue
        for S in combinations(range(n),l):
            for P in permutations(S[1:]):
                Q=(S[0],)+P
                if all((Q[i],Q[(i+1)%l]) in arcs for i in range(l)):
                    cycles[l].append(set(S))
    t=len(cycles[3]); q=len(cycles[5])
    d=sum(not (a&b) for a,b in combinations(cycles[3],2))
    return (1,2*t,2*q+4*d), (t,q,d)
F=[(n,poly(n,m)[0]) for n,m in [(5,40),(6,80),(6,88)]]
assert F==[(5,(1,8,6)),(6,(1,10,16)),(6,(1,14,18))]
def v(y):
    k=0
    while y%3==0: y//=3;k+=1
    return k
def row(x):
    return [v(sum(c*x**(n-2*i) for i,c in enumerate(L))) for n,L in F]
def score(row): return row[0]+3*row[1]+row[2]
assert row(1)==[1,3,1] and row(11)==[2,2,2]
scores=[score([min(4,t) for t in row(x)]) for x in range(1,82)]
assert min(scores)==10
assert [i+1 for i,t in enumerate(scores) if t==10]==[11,16,38,43,65,70]
assert min(scores[:10])==11
```

The code uses directed odd cycles, rather than class weights; the block count is literal. The finite residue certificate, not sampling powers of g, proves the infinite multiplicity law.

## 3. Structural links

* S294's 8^j observer and Collatz 27+16t→47+27t: a named evaluation address can hide a ternary branch for a long time; here an ordinary integer address exactly prices the first reachable witness.
* S294's square-sum induced linear forest with six components and 9-scaling: the factorial supplies a genuine obstruction even when low-run coefficients are absent instead of nonzero and divisible. The forest and tournament mechanisms should not be conflated.
* S293 positive cyclotomic cover / tariff and S289 ordinal grammar: one fixed finite bank furnishes an optimization over all multiplicities; here the slopes are valuation vectors and the offsets are factorial exposure, not state-space dimension or support growth.
* Fermat S6146 and Lagrange fixed-height tilt distinguish named center weights from large multiplicity asymptotics. Likewise one must retain the first minimizing address, not just its rate: the multiplicity-dependent scalar gap and fixed context offset are two different observables.

Open: uniform bound across arbitrarily changing banks (not established by Dickson), physical nonuniform endpoint-colored probes, and whether every target has a positive physical witness. No resolution of Chan–Pak or Collatz.
