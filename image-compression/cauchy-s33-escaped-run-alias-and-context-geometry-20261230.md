# S33: larger Rice buffers do not fix the 16-bit run alias
Transfer 1413. Pinned [TGR3 source](https://github.com/eliottcassidy2000/math/blob/9c4608d693d4049024e442353b68708a01e4b2c4/04-computation/tic/tic_gr3.c). This is a distinct failure from the TGR2 short-buffer collision in transfer 1412.

## Exact collision without truncating a buffer
TGR3 encodes a zero-residual run of length L using a flag 1 followed by signed Rice coding of L−1 at k=3. The zigzag value is 2(L−1). If quotient exceeds 24 it writes 25 ones, zero, and the low 16 bits of that value. Thus escape begins at L=101; for every L≥101 the run words for L and L+32768 are literally identical. This is an alias in the code grammar, not a shortage of memory.

Consider width-one 32971-pixel grayscale pictures:
A: 101 zeros, then 32870 ones;
B: 32869 zeros, then 102 ones.
A width-one MED predictor is the preceding pixel. Their residual words are respectively 101 zeros, one +1, 32869 zeros; and 32869 zeros, one +1, 101 zeros. The sole nonzero residual is read from the same all-zero context with initial average 3 and k=2; neither preceding run updates the average. Its bit word is 0010. Both runs lie in escape range and swap two equal escaped codes (length 43 bits including run flag). So both green-plane bit words coincide, length 90 bits (12 bytes padded). Color-difference planes are zero; they each use one run with 43 bits (6 padded bytes). The common payload hex is green ffffffc01905ffffff803200 and each difference plane ffffffc03280. Header and length fields give 45 total bytes. The 16-bit dimensions are valid; no buffer overflow, cap truncation or C integer overflow is involved.

The decoder reads a wrapped count, not the true run. Without a bounded continuation protocol the enlarged capacity cannot cure this failure. A simple repair is split runs into positive chunks of length ≤32768 (zigzag ≤65534) and prohibit zero-length chunks. The decoder permits consecutive run records. A more compact protocol uses unsigned self-delimiting lengths; strictly verify total decoded length and bit exhaustion. These repairs still need safe capacity management as in transfer 1412.

## Exact reachable context register
The claimed 128 gradient contexts in TGR3 are mag×dir×sign. Define h=a−c and v=b−c, with magnitudes mag from |h|+|v|+|d−b|. If total magnitude is below 3, both |h|,|v|<3, so only the flat direction is possible. Exactly the twelve indices 4…15 are impossible.

All other contexts are attainable. For the four sign choices, choose signed magnitudes (1,1) for flat, (3,1) for horizontal, (1,3) for vertical, and (3,2) for diagonal. These obey the direction priority and have base magnitudes between 2 and 5. Take c near the center of the byte range, so a,b are valid and |d−b| can vary from zero through at least 127. That is enough to reach every positive magnitude bin including the bin starting at 130 (base + 127 ≥130 for the flat case? base=2 gives 129; choose c=126 so b=125 or127, max distance at least128, then base+128≥130). In fact for any b, max(b,255−b)≥128, hence this works for any chosen valid c. Magnitude zero with all four sign patterns is attained by (±1,±1) and d=b. Thus exactly 116 contexts are reachable. A direct signed-gradient interval census independently confirms 116: for feasible h,v, c ranges over [−min(0,h,v),255−max(0,h,v)], and |d−b| ranges over all integers from 0 to max(255−(c_min+v),c_max+v).

## Benchmark audit
The [archived table](https://github.com/eliottcassidy2000/math/commit/9c4608d693d4049024e442353b68708a01e4b2c4) gives 1,000,068 PNG bytes, 748,378 TGR2 bytes, and 961,801 TGR3 bytes. Ratio minus one is not percent reduction in original size: actual savings are 25.1673% and 3.82644%, respectively. The script's all_ok flag does not mark a missing executable false, and a missing/failed executable can enter the per-image min as zero; a strict benchmark must require exit status, valid sizes and every decoder's byte equality, using only successful complete cases. No new benchmark run here. Also Deflate is a bit-coded format, not a universal eight-bit-per-input-byte lower bound.

## Replay
```python
def run(L):
    assert L>=101
    return '1'+'1'*25+'0'+format((2*(L-1))%65536,'016b')
assert run(101)==run(32869)
a=run(101)+'0010'+run(32869)
b=run(32869)+'0010'+run(101)
def pack(s):
    s=s.ljust(8*((len(s)+7)//8),'0')
    return int(s,2).to_bytes(len(s)//8,'big')
assert a==b and len(a)==90
assert pack(a).hex()=='ffffffc01905ffffff803200'
assert pack(run(32971)).hex()=='ffffffc03280'
assert 21+len(pack(a))+2*len(pack(run(32971)))==45
```

Structural lenses: S350b's sparse-run marker, S348's modular invertibility and S352's literal relative quotient distinguish finite capacity from an algebraic alias. One context label alone is not a guarantee of injectivity. No claim of a new compression performance record or an unconditional major conjecture proof.
