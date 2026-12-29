# S332: Gray double-difference orbit law and exact ring score capacity

Source: [opus S332, production ring codec](https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6). The implementation Gray-encodes the byte and XORs each Gray plane with the preceding more significant plane. The ring coder is causally valid (all predictions use completed rings), but its score header has a capacity fault, and its actual payload is a pickled residual tuple rather than the documented combinadic rank.

## Exact transform and orbit
On a b-bit pixel let S mean right shift one with zero fill; work over F2. Gray is G=I+S; interplane difference is another G. Their composite is **T=G²=I+S²**, not a second independent predictor. It acts separately on even and odd bit positions. For r=2^j, T^r=I+S^(2r). The order P of T is the least power of two r with 2r>=b (b=1 also has P=1). Fixed vectors of T^r have free lowest min(b,2r) bits, so for M named pixels with a common global transform phase the fixed point count is F_r=2^(M min(b,2r)). The exact number of phase orbits of length r is (F_r-F_(r/2))/r for r>1 and F_1 for r=1. This follows directly from the divisor lattice of a power of two; no independence of individual phase choices is used. For a byte the pixel census is 4 fixed, 12 period-two, 240 period-four; the common image-phase quotient has 4^M+(16^M-4^M)/2+(256^M-16^M)/4 orbits. Canonical representatives plus the actual orbit phase give an exact inverse, and adaptive choice of the shortest ring encoding across phases requires a phase index (at most two bits in the byte case). This is not a proof of improved compression for arbitrary input. The observation also separates the lower bits of a fixed pixel from the full global shared phase.

For general r, binomial expansion gives T^r=sum_{j subset of binary digits of r} S^(2j), truncating at b. This is a literal Pascal/Rule90 decimation with zero boundary, not a wrapped cellular automaton. Inverse T=sum_{j=0}^{floor((b-1)/2)} S^(2j). A header can be omitted ONLY if the decoder has a unique phase convention or an independently decodable orbit mark; a reversible pixel transform does not itself compress uniform information.

## Exact raw score capacity
For odd N=2k+1 the largest square ring has 8k=4(N-1) bits. For even N=2k, the complete inner ring sizes through k-1 are 8j, and the final clipped ring has 4k-1=2N-1 bits. Thus with byte scores all residual weights are representable exactly iff N<=64; at N=65 the outer ring has 256 sites and weight 256 is legal. In particular choose all inner pixels zero and outer pixels one: the predictor is identically zero on the outer ring. The byte conversion throws even though the unsigned-short dimension header still allows N. The general per-ring weight field needs ceil(log2(s+1)) bits for a ring of size s. Each score tuple can instead be encoded by a mixed radix integer with radices s+1; each residual by its combinadic rank in [0,binom(s,w)), preferably with joint mixed radix for the named score packet. The causal inverse is exactly the source's ring reconstruction; arbitrary untrusted pickle parsing is unnecessary. For rectangular images retain the dimension and predictable zero padding rather than treating dummy pixels as independent data.

## Checks
Enumerated every pixel for b=1..16 (131070 values); iterating T gives exactly the periods predicted above. Replay:
```python
for b in range(1,17):
    P=1
    while 2*P<b: P*=2
    counts={}
    for x in range(1<<b):
        y=x; r=0
        while True:
            y ^= y>>2; r+=1
            if x==y: break
        counts[r]=counts.get(r,0)+1
    r=1
    while r<=P:
        assert counts.get(r,0)==2**min(b,2*r)-(0 if r==1 else 2**min(b,r))
        r*=2
```

## Cross-archive
- [S116g4 partial-bit accumulation](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915): actual orbit phase has log2(r) bits, not a nominal log2(P) for all fixed vectors.
- [S92u Cayley changing coordinate](https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af): composition of two equivalent coordinate maps has a new exact order here, rather than an asserted equivalence of unrelated mathematical categories.
- [S199 additive resonance and step-seven counterexample](https://github.com/eliottcassidy2000/math/commit/fcc2a9c40278a6ce6f2dec3fb682052646cab6fb): retaining stride is essential; here the stride-two operator has two invariant lanes, and the finite cutoff comes from nilpotence.
- The [marked matrix-half concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) requires named slots before folding; the common phase orbit achieves this. Shannon's recent low-complexity macro-tape exclusion likewise distinguishes shared finite-state factors from exact arithmetic trajectories: our finite phase orbit is a literal finite reversible register, not evidence for a finite Collatz state space.
