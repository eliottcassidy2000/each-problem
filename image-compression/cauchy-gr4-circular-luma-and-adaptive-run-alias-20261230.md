# April 2 S1: circular luma discrepancy and an alias surviving adaptive Rice state
Transfer 1416. Pinned [GR4 C source](https://github.com/eliottcassidy2000/math/blob/41c3deef5416b8ccd09b8f6b25b57898658f38c0/04-computation/tic/tic_gr4.c). Two fresh claims below distinguish its invertible color step from the failure of its entropy step.

## Exact luma discrepancy law
The modular unsigned YCoCg-R transform is a bijection (successive triangular shears; the inverse uses the same unsigned shifts). But its luma is not always near ordinary brightness.

Generalize to color modulus Q=2m divisible by 4. Let t=floor((R+B)/2), e=1[R<B], and t'=t+Qe/2−Qa, with a chosen to put t' in [0,Q−1]. Set b=1[G<t']. The resulting modular luma Y satisfies
Y−floor((R+2G+B)/4) ≡ Qe/4 + (Q/2)(b−a) (mod Q).
Derivation: the wrapped Co lift differs from R−B by Qe. Its half-lift changes the intermediate midpoint by Qe/2−Qa; the final Cg lift changes the second midpoint by Qb/2. Both floors are exact since Q is divisible by four.

For R≥B only errors 0,Q/2 occur, while R<B yields Q/4,3Q/4. Across all Q³ RGB words, let E_j count errors jQ/4. Then
E_2=(2Q³−Q²−2Q)/8,
E_0=Q²(Q+1)/2−E_2,
E_1=(4m³−3m²+5m)/6,
E_3=Q²(Q−1)/2−E_1.
Indeed for R≥B, each pair contributes t choices of G to E_2, and ∑t over this triangular board is half the full square sum plus half the diagonal sum. For R<B, the number of G giving E_1 is |t−m| per pair. For t=0,...,m−1 the pair multiplicity is 2t+1; for t=m,...,2m−2 it is 2(2m−1−t); summation gives the displayed expression. At Q=256 the four counts are 4,235,328; 1,390,016; 4,186,048; 6,965,824 (all 16,777,216 colors checked exactly in JS). The maximum absolute luma discrepancy is 192. A concrete witness is (0,0,1): t=0,t'=128, Cg=128, Y=192 rather than 0. Consequently modular color invertibility does not itself justify the ordinary luma approximation or independent marginal histograms.

## Adaptive run-state alias
GR4 now computes a run parameter rk from an EMA-like integer run_ct, but still sends the zigzag value of the run as low 16 bits in the escape branch. Unlike GR3, it directly encodes run (not run−1). Run lengths L and L+32768 share the same escape word whenever both escape and have the same rk. Adaptation can distinguish some future words; it does not always do so.

Take L=224, M=L+32768=32992, N=L+M+1=33217. Construct width-one grayscale tape A: L zeros then M+1 ones; B: M zeros then L+1 ones. Both transforms give the identical cost and the code selects YCoCg-R, which maps gray to Y=gray, Co=Cg=0. For each green/y tape the initial flat run has rk=0, and both L,M escape. The interruption residual is +1 with initial ctx[0] average 4 and k=3; it is the same word on both tapes. Then the run_ct equals floor(previous run/8), hence >20 for both L and M, so rk=4. The terminal flat run has length M or L; both escape at rk=4 because zigzag(224)>>4=28 equals 32−4. Therefore the complete bit word is identical despite the differing adaptive numerical state. The final run ends at the end of the image, so there is no later symbol reading that state.

Y payload (98 bits, padded to 13 bytes): ffffffff00e017ffffff807000.
Each zero chroma payload (49 bits, padded to 7 bytes): ffffffff01c100.
The container occupies 21+13+7+7=48 bytes. This is a literal source-grammar collision, within all relevant 16-bit dimension and buffer ranges. No compilation benchmark was performed. Decoder, capacity and continuation fixes in transfers 1412–1413 still matter. Here the crucial additional test is whether an observer of the adaptive state is fine enough to separate the aliases; rk is not.

## Exact repair direction
A variable-length unsigned run code covering the checked image size is easiest. Alternatively forced chunks must carry an explicit continuation tag; merely splitting a flat run in this GR4 grammar is insufficient because a nonterminal flat run is followed by an interruption residual. A narrow escape threshold cannot replace a representational range proof. Separate strict decoder validation from adaptive-rate optimization.

## Reproducible bit-word check
```python
def gr(v,k):
    z=2*v; q=z>>k; esc=max(16,32-k)
    if q>=esc: return '1'*esc+'0'+format(z%65536,'016b')
    return '1'*q+'0'+(format(z%(1<<k),f'0{k}b') if k else '')
def hexword(s):
    s=s.ljust(8*((len(s)+7)//8),'0')
    return int(s,2).to_bytes(len(s)//8,'big').hex()
L,M=224,32992
a=gr(L,0)+gr(1,3)+gr(M,4)
b=gr(M,0)+gr(1,3)+gr(L,4)
assert a==b and len(a)==98
assert hexword(a)=='ffffffff00e017ffffff807000'
assert hexword(gr(L+M+1,0))=='ffffffff01c100'
```

## Archive transfer
The session's header claims 365 contexts, bias correction and cross-channel augmentation; the actual compiled-source path has 64 scalar bins, magnitude EMA without a bias accumulator, and sets the cross-channel flag OFF. Transform choice is a difference proxy, not actual encoded-size minimization. Three distinct lenses: the archived modular color-tree invertibility (1403), shortest signed run alias (1413), and exact browser dyadic shear (1414). The new theorem is a four-lift dyadic error distribution plus a collision across adaptive reset states. No new compression benchmark or major conjecture proof.
