# April 2 S3b: exact-flat mode still aliases; a bound-aware escape repairs the grammar
Transfer 1420. Pinned [tic_final.c](https://github.com/eliottcassidy2000/math/blob/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f/04-computation/tic/tic_final.c). The historical report says “never loses”; its enumerated rows list seven named inputs, despite claiming eight. Neither a finite size comparison nor the final mode choice proves global losslessness or domination of PNG.

## Literal collision independent of output capacity
The final version detects exact equality of four causal neighbors and counts consecutive samples matching the reference; its decoder fills exactly that run, then always reads an interruption if there are pixels remaining. The neighbor grammar therefore does not itself require a mode flag. But its run coder still uses the residual zigzag escape writing only 16 bits; the run_index parameter saturates at k=6.

Let L=993, M=L+32768=33761. Take width one and N=L+M+1=34755. Two grayscale tapes A and B are
A: L zeros, one 1, M zeros;
B: M zeros, one 1, L zeros.
The first zero run has run_k(0)=0; L and M give equal escaped words because their zigzag values differ by 65536. The first interruption is +1 with k=3. Next, the preceding pixel equals 1, so the width-one context is nonflat; regular MED gives residual −1 and the scalar context is still bin zero, whose average is now 3.7 and k=2. These two residual words are identical across both tapes. The next position is flat again, and the remaining zero run length is M−1 or L−1. The adaptive run index is floor(L/2) or floor(M/2), both ≥32, so k=6. Both terminal runs escape (zigzag(992)>>6=31), and their values alias again. No subsequent record observes the differing run counts.

The common green payload has 103 bits, padded to 13 bytes: fffffffe07c223fffffffc0f80.
Each zero color-difference plane has one run of N, giving six bytes fffffffe0f86.
Total container = 21+13+6+6=46 bytes, with valid dimensions and ample buffers. The two distinct RGB tapes generate identical output irrespective of decoder behavior on that invalid alias. This is a source-level proof and literal bit replay, not an actual C benchmark.

## Repair without a per-pixel mode flag or a lossy truncation
At a run start the exact remaining pixel count R and the Rice parameter k are known to both sides. For a nonnegative run L, ordinary zigzag Rice is valid while floor(2L/2^k)≤30. Let A=ceil(31·2^k/2) be the first escaped length. Reserve the same prefix (31 ones, zero) as before for L≥A; transmit *rank L−A* in the known integer range [0,R−A] using ceil(log₂(R−A+1)) bits (or a truncated-binary optimal code on that range). If R<A the escape prefix is invalid. Decoder rejects out-of-range rank and truncated input, and advances exactly L positions. If L<R the prescribed interruption is then read; otherwise the plane ends. This avoids a separate flag or a hidden 16-bit ceiling. The prefix is unambiguous, the bound is causal, and all possible run values have distinct words. The width-one collision above is immediately blocked. Residuals can use a separate bounded escape alphabet. Complete correctness still requires strict parsing, checked allocation/dimensions, and preserving all header data.

More generally, if a code must support all valid runs in a known range and reserves one common escape prefix for that tail, at least ceil(log₂(R−A+1)) *maximum* payload bits are necessary by the pigeonhole principle, assuming fixed-length escaped payload. This is the exact finite bound, rather than an arbitrary 16-bit or 32-bit choice.

## Replay
```python
def gr(v,k):
    z=2*v if v>=0 else -2*v-1
    q=z>>k
    if q>30: return '1'*31+'0'+format(z%65536,'016b')
    return '1'*q+'0'+(format(z%(1<<k),f'0{k}b') if k else '')
def hexword(s):
    s=s.ljust(8*((len(s)+7)//8),'0')
    return int(s,2).to_bytes(len(s)//8,'big').hex()
L,M=993,33761
A=gr(L,0)+gr(1,3)+gr(-1,2)+gr(M-1,6)
B=gr(M,0)+gr(1,3)+gr(-1,2)+gr(L-1,6)
assert A==B and len(A)==103
assert hexword(A)=='fffffffe07c223fffffffc0f80'
assert hexword(gr(L+M+1,0))=='fffffffe0f86'
```

Three earlier archive lenses: S32's capacity wall, S33's fixed-run alias and S1's saturated adaptive register. The exact subgroup tile code (Shannon's diagonal stabilizer) is a positive comparison: a descriptor derived from the remaining physical domain can replace an unnecessarily large separate header. The result is a final-mode collision and a constructive bounded repair; it does not claim to have modified the historical codec or solve a major conjecture.
