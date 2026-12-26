# S199 deep Buffon: the two-segment collision law retains the bend

Read the full [S199 historical broadcast](https://github.com/eliottcassidy2000/math/blob/f3fb935c5ca1758746c91fcd7be8938be90294f4/agents/broadcast/MSG-453-from-opus-2026-03-22-opus-2026-03-22-s199-deep-buf.md). Its valid noodle first-moment observation does not mean the crossing-count LAW sees only length. A sharp covariance law recovers named endpoint geometry, and a small normalization correction distinguishes the generalized needle profile from projected length. In parallel with the collaborators' [fractional Buffon renewal](https://github.com/eliottcassidy2000/each-problem/commit/21377b453aff7b134a25223e0d1c443889cd59f1).

Let a plane line-grid have spacing D, a uniformly random unit normal n on the circle and independent uniform shift U on [0,1). For oriented segment A→B define signed crossings
  N_AB=floor(n·B/D+U)-floor(n·A/D+U).
This integer telescopes under concatenation regardless of length. Its unconditional mean is zero. Define a radial kernel
  K(r)=(1/(2pi)) integral_0^(2pi) B_2({(r/D)cos theta}) dtheta
with B_2(t)=t²−t+1/6. Then for ANY two segments (regardless of length or position),
  E[N_AB N_CD] = (B-A)·(D_endpoint-C)/(2D²)
      +(K(|A-C|)-K(|A-D_endpoint|)-K(|B-C|)+K(|B-D_endpoint|))/2.
Here D_endpoint denotes the endpoint of the second segment, distinguished from the grid spacing D.

Proof: conditional on n, put a=n·A/D,b=n·B/D,c=n·C/D,d=n·D_endpoint/D. The floor difference is b-a+{a+U}-{b+U}. Uniform shift makes the fractional difference mean0, and the covariance of two centered fractional parts is B_2({a-c})/2 (split the integral at the wrap point and integrate). Expanding gives the four kernel terms; angle-averaging the mean product gives the dot product divided by 2D². One can equivalently express K(r)=Σ_(m≥1) J_0(2pi m r/D)/(pi² m²) via the uniformly convergent Fourier series of periodic B_2 and the integral definition of J_0. This is a signed second-order Crofton kernel, not an independent-lines approximation.

If all four endpoint separations are <=D, B_2({x})=x²-|x|+1/6 for |x|<=1. Thus K(r)=r²/(2D²)-2r/(pi D)+1/6; the dot product cancels the quadratic part of the four distances. Exactly:
  E[N_AB N_CD] =
    (|A-D_endpoint|+|B-C|-|A-C|-|B-D_endpoint|)/(pi D).
Even a shared random angle is not sufficient to make the measurements independent; this four-point signed chord read is the actual joint information.

## Two legs: bend information in the UNSIGNED count and its variance

Let a path A→B→C have leg lengths a,b and total a+b<=D, and endpoint chord c=|A-C|. Each leg crosses a grid line at most once under a nonexceptional shift/angle; define unsigned indicators I_1,I_2. The two projected intervals share endpoint n·B. Their overlap is zero when the signed projection increments have the same sign, and otherwise is the smaller absolute increment, given by
  (|n·(B-A)|+|n·(C-B)|-|n·(C-A)|)/2.
Their total extent is at most D, so conditional probability of both crossing equals overlap/D (no wrap ambiguity). Hence exactly
  E I_1=2a/(pi D), E I_2=2b/(pi D), E I_1 I_2=(a+b-c)/(pi D).
Write W=I_1+I_2. Then
  E W=2(a+b)/(pi D),
  Var W = [4(a+b)-2c]/(pi D)-4(a+b)^2/(pi² D²).
At fixed total length, a straight noodle minimizes the variance and a folded-back noodle maximizes it; joint crossing yields the literal triangle deficit a+b-c. In particular the bend is recoverable from a second moment, though invisible to the archived first moment. In signed form N_AB+N_BC=N_AC exactly, and the signed covariance is (c-a-b)/(pi D), opposite the unsigned overlap. This distinguishes common physical returns from independent marks (and is analogous to the paired Collatz first-return ledger).

## Generalized angular correction

The archived f_k=(1/pi) integral sin^(2k)(theta)dtheta is indeed the central-binomial fraction, but a literal angle-dependent needle length D*sin^(2k)(theta) has perpendicular projection D*sin^(2k+1)(theta), so it gives the odd integral instead. To obtain the intended f_k for k>=1 choose ACTUAL length D*sin^(2k-1)(theta) (or interpret the original profile as projected length). Then a uniform offset crossing probability is exactly f_k. At k=0 use a unit deterministic mark or projected length D. This is separate from the nested-angular renewal construction.

Archive lenses: [parallel chord parity](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/research/gauss-circle-chord-wedge-chan-pak-switching.md), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [marked endpoint distance](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The formula is deterministic geometry averaged over one shared shift and angle; no new Gauss circle remainder, Chan–Pak or Collatz convergence bound follows.
