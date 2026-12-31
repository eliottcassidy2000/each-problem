# S334 — the exact two-stride circular difference Smith tariff

Archive source: [opus S334, actual complete 399-line tournament_demo.py diff](https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116), read to EOF. The seven transforms are raw-to-zlib, delta, XOR, delta², Gray+delta, stride-2, stride-4; raw bz2 and lzma supply two further candidates. No tournament enumeration occurs in the compressor. The source reports its benchmarks; no external executable was run here.

Source stride constructor retains its first s bytes verbatim and encodes every subsequent element by x_i-x_(i-s) mod 256. With zero extension at the left this is unit triangular and invertible over every coefficient ring. The boundary is essential. Here is the exact alternative if those same strides are put around a cyclic tape and the boundary anchors are removed.

## Theorem (all moduli, all pairs of strides)

N>=1, M>=2, s,t integers. On (Z/M)^N with cyclic indices, D_s x_i=x_i-x_(i-s). Set a=gcd(N,s), b=gcd(N,t), g=gcd(a,b), L=N/lcm(a,b). Then
|ker(D_s D_t)| = M^(a+b-g) gcd(M,L)^g.
Every attainable residue has that same number of predecessors. The integer Smith normal form of D_s D_t has a+b-g zero diagonal entries and, if L>1, g nonunit positive entries all equal to L; every other nonzero entry is 1.

Proof: y=D_t x must be constant on each D_s orbit, which is exactly a residue class mod a. The image of D_t is the set of tapes whose sum on each residue class mod b is zero (integrate around each orbit; this proof does not divide by an orbit length). The two classes i mod a and j mod b intersect iff i=j mod g and then have L physical sites. Therefore the condition on y is, for every h mod g,
L * sum_(i mod a, i=h mod g) y_i = 0 mod M.
Within each disjoint h bank, the coordinate sum can take every value and has M^(a/g-1) preimages; there are exactly gcd(M,L) allowable sums. This counts y and each has M^b preimages under D_t, proving the formula. Over Q the exact same calculation gives nullity a+b-g. In the integer SNF test modulus p^e for every prime p and e>=1; the remaining factor p^(g min(e,v_p(L))) forces exactly g p-primary valuations v_p(L) if p divides L, none otherwise. Sorted divisibility aligns these across primes and gives the claimed Smith factors.

Special cases: D_1² has M*gcd(M,N) preimages per attainable residue, since slope must satisfy N slope=0; D_s and D_t observed separately have common kernel of size M^g by the gcd orbit condition. This distinguishes composition from simultaneous observers. At N=8, s=2,t=4, M=256 the composition has exactly 4*256^4 possible originals for each image, whereas the simultaneous pair has 256². At least ceiling(log2 kernel size) binary side bits are required in the worst case for circular decoding (the bound is attainable with a finite rank in the affine fiber). In contrast the source's anchored composition loses no information. Repeated stride differences do not justify universal compression.

## Additional literal source audit

The TD01 wire for nonempty input is 9 bytes of magic, transform ID, and uint32 length, then the selected compressed candidate. The raw transform candidate passes through zlib; it is not a direct raw fallback. If candidate sizes all reach its initial n+1000 sentinel the implementation has no chosen payload. The four-byte magic alone is accepted as empty by its <9 shortcut, as are all length 5..8 strings with correct magic. Unknown IDs fall through to untransformed zlib output; declared sizes are truncated rather than checked. The docstring mentions image mode but main only branches on "file" and "math." The score-halves-entropy commentary is not a mathematical basis for those preprocessors; reversible transforms preserve entropy of the entire data and only change representation for a particular backend.

## Independent finite check

420 combinations of N=1..7, M=2..4 with M^N<=20000, both s,t=1..N, exhaustively scanned 1,131,394 input vectors and matched the kernel formula.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
for(let N=1;N<=7;N++)for(let M=2;M<=4;M++){
 if(M**N>20000)continue;
 for(let s=1;s<=N;s++)for(let t=1;t<=N;t++){
  let a=gcd(N,s),b=gcd(N,t),g=gcd(a,b),L=N*g/(a*b),n=0;
  for(let code=0;code<M**N;code++){
   let x=[],q=code;for(let i=0;i<N;i++){x.push(q%M);q=Math.floor(q/M)}
   if(x.every((v,i)=>(v-x[(i+N-s)%N]-x[(i+N-t)%N]+x[(i+2*N-s-t)%N])%M===0))n++;
  }
  if(n!==M**(a+b-g)*gcd(M,L)**g)throw Error("kernel");
 }
}
```

This is an exact cyclic carrier extension to the causal codec, not a claim that TD01 itself has these fibers, and not a proof of a prime-gap, Collatz or Hamilton conjecture. Compare [named orbit parity](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), and [ramified Frobenius gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The gcd classes and their common intersection multiplicity are literal, unlike an unmarked average.
