# Fixed multiplicative one-swap grammar: eventual absence of three consecutive odd values
2026-12-27.

This is an absolute obstruction, stronger than a polylogarithmic counting bound or modular failure. It concerns only a fixed finite multiplicative alphabet and the stated positive context, not all strong tournament Hamilton counts.

Let S be any fixed finite prime set. Consider values N=U+V, with U,V positive integers supported on S, U a multiple of 36 and V odd. In a one-swap guarded context specialize to
U=36*336^s*8192^m*1372^g,
V=33^s * 101^(g-j) * 113^j * W,
s,m,g>=0, j in {0,1}, j<=g,
where W is an odd S-smooth product of the fixed other seed Hamilton values, and require g>=1 when using the guard. Any additional restrictions on the slot bank only reduce this set.

**Lemma (adjacent values must share centers at high height).** Outside a finite set of adjacent odd pairs N,N+2 in the ambient S-unit sum set, every representation N=U+V, N+2=U'+V' has exactly the same center U=U'.

Proof. The equality U'+V'-U-V=2 is a four-variable linear equation in a finite-rank multiplicative group (divide all terms by 2 if desired, or use rational coefficients 1/2). By the nondegenerate S-unit theorem of Evertse–Schlickewei–Schmidt, it has only finitely many solutions with no vanishing proper subsum of its left-hand side (Annals of Mathematics 155 (2002), 807–836, https://annals.math.princeton.edu/2002/155-3/p04). For a degenerate solution the vanishing proper subsum has two or three terms. A three-term subsum would leave the remaining single signed term equal to 2, impossible because centers are multiples of 36 and offsets are odd. A two-term subsum pairs terms of opposite signs and equal magnitude. Center cannot equal offset by parity. Equal offsets would require centers to differ by 2, impossible modulo 36. Only equal centers remain, with V'-V=2. The finite nondegenerate solutions account for a finite exceptional set of actual integer pairs, so the assertion holds for every representation once N is beyond it. This invokes a finiteness theorem, not an effective height cutoff.

**Guarded grammar theorem.** For all sufficiently large N, the grammar with at least one guard g>=1 cannot contain all of N,N+2,N+4. In fact an adjacent pair at large height must have s=0,g=1 and use opposite swap choices.

Indeed for same center, v3(U)=2+s and v7(U)=s+3g fix s,g, and v2(U)=2+4s+13m+2g then fixes m. Adjacent offsets differ by two. If s>=1 they share divisor 33, impossible. If g>=2 they share divisor 101^(g-1), impossible. With g=1 they cannot share their swap choice, because it would give common divisor 101 or 113. If three consecutive odd values were present at large height, the lemma applied to both adjacent pairs forces all three centers identical; the choices alternate, so first and third offsets share a guard prime >=101. Their difference is 4, contradiction.

If g=0 is also allowed, this last guarded conclusion need not apply to the guard-free subgrammar. Still, for any sufficiently high run of consecutive odds in the full fixed S-unit sum set, all representations share a center and the offsets advance by 2. Let p be any odd prime outside S. Among p consecutive offsets some is divisible by p, impossible. Thus the eventual length of every such run is at most p-1. This is stronger than zero density alone.

Full CRT coverage for a restricted family of moduli is therefore compatible with a finite upper bound even on *local consecutive runs*. The absolute obstruction is the common center and its shared guard factors, not missing residues modulo the covered primes. Changing the finite alphabet, allowing a new nonmultiplicative operation, or leaving this context may evade it; no unrestricted Chan–Pak conclusion follows.