# Exact K-ladder by a single marked circular gap

Source: [Death-star S59l, THM-1295](https://github.com/eliottcassidy2000/math/commit/d7a8687ecfd0d2a7005487b02a3f478ecf48e2af), manifest index 4225 (pass 514). Its open ghost-channel ceiling has a direct geometric proof (compare [earlier ghost-packing transport](https://github.com/eliottcassidy2000/math/commit/42f8ec929926d91c7519c81e8fcd989eecf7ea61)). This proof does not require CRT casework, a bounded modulus, or a computer certificate.

**Theorem.** For every integer N>=2 and c>=1, let V={1,...,N-1,cN}, h(t)=min_{v in V} ||vt||. Then max h=c/(cN+1). For c>1 the only maximizers modulo one are +/-c/(cN+1). For c=1 they are a/(N+1) with gcd(a,N+1)=1.

Proof. The source's witness t=c/(cN+1) supplies the floor: the near speeds have residues c,2c,...,(N-1)c and the far speed has residue -c.

Assume h>1/(N+1). The N marked orbit points 0,t,...,(N-1)t are h-separated, because their nonzero differences are near speeds. Put delta=||Nt||. If delta>=h, all N+1 orbit points through Nt are h-separated, contradiction. Thus delta<h. Reflect t if needed so Nt has fractional part delta; delta=0 already forces h=0. Let g be the next gap to the right of the origin among the N original points. All the other gaps have length >=h; hence g<=1-(N-1)h. The point Nt lies strictly within that gap since delta<h<=g. Its difference from the first point following 0 is one of t,2t,...,(N-1)t, so g-delta>=h. Therefore

    delta <= g-h <= 1-Nh.
    h <= ||cNt|| <= c delta <= c(1-Nh).

Rearrangement proves h<=c/(cN+1). The excluded case h<=1/(N+1) already obeys this bound. No need to identify the potentially large numerator on a primitive grid.

For c>1, at equality delta=1/(cN+1), Nt=integer +/-delta. With Q=cN+1, write t=a/(NQ) where a == +/-1 mod Q; additionally equality requires all but the named gap exactly h and the named gap h+delta. Thus every original point is a multiple of 1/Q, as all gaps are integral multiples of 1/Q and 0 is among them. In particular t=b/Q. Then Nb == +/-1 mod Q and N inverse is -c modulo Q, so b=+/-c modulo Q. Conversely these attain the value. For c=1, the N+1 points including Nt must have every gap exactly 1/(N+1); precisely the stated units generate the orbit. QED.

**Quantitative local ledger.** For h>1/(N+1), write h*=c/(cN+1), epsilon=h*-h. The same inequalities yield h/c<=delta<=1-Nh, of interval width (N+1/c)epsilon. All gaps outside the marked one have total slack <=(N+1/c)epsilon because g>=h+delta. Thus nearly all the slack is forced into the marked gap as epsilon tends to zero, with a direct bound, not just a compactness argument. The unmarked spacing bank loses this location information.

**Replay.** Independent exact pair-sum grid scan over N=2..36 and c=1..16: 560 rows, 1,464,070 numerator checks, no violations and no non-reflected maximizers for c>1. The full proof is real-variable geometry; the finite scan is merely a check.

```python
for N in range(2,37):
 for c in range(1,17):
  Q=c*N+1; V=list(range(1,N))+[c*N]
  for q in {v+w for v in V for w in V}:
   for a in range(q//2+1):
    z=min(min(v*a%q,q-v*a%q) for v in V)
    assert z*Q<=c*q
    if c>1 and z*Q==c*q: assert a*Q==c*q
```

This is another instance of the [multi-fiber contiguous union](https://github.com/eliottcassidy2000/each-problem/commit/6b90110cb05e427718873f6c54641f8751204c27), but does not require c>=2 or multiple missing speeds; the exact phase follows from equality of circular gaps. It closes the stated K family, not the unrestricted Lonely Runner conjecture. The source's octal sample at n=7 is a positive realization check for H=35 and H=39; the absence of 7/21 in a sample is not independently a proof of permanent nonrealizability. The generated 4/367 and 6/1271 files were in flight in this source; no new Lean build is claimed here.
