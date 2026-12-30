# The GLn planarity dictionary constant falls to 11 by its actual tree/cotree ranks

Source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Extends our local mark reconstruction https://github.com/eliottcassidy2000/each-problem/commit/8f05411ed6ca21f55a0f2ca476bcfaac25dca788. This is a source-level mathematical proof, not a compiled Lean patch.

The source [exists_certificate](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/SimpleGraphs.lean) constructs the height as the number of open chords, seen as the number of passed legs mod b, time/depth from the spanning tree tour. It bounds all three depth,time,height by one B=4M. These coordinates have different actual ranges.

For any true input disc with n<=M vertices, b>=1 legs and e internal edges, all internal ports are paired and distinct, so 2e+b<=3n. Connectedness gives e>=n-1, thus b<=M+2. TreeAt.near on both mates gives depth difference <=1. Each nonroot vertex has precisely one up port (the first lower-depth neighbor), while the root has none. Each such edge decreases depth by one, so descending to the root follows distinct vertices. Depth at most n-1 follows. Every opposite pair marked Branch contains exactly one up port: both cannot be up since their depths would have to be strictly less than each other. Thus n-1 distinct branch edges form the spanning tree and e-n+1 remaining internal wires are Chords. An opened set counts at most one port per chord since time(d)<time(mate d). Its height is therefore at most floor((n-b+2)/2). Time is strictly less than the number of ports, by the source's descent argument, hence <3M.

Keep Valid b (4M) from the original source and the symmetric depth filter, additionally imposing on both marks of each internal port:
- depth<M;
- time<3M;
- height<=floor((M-b+2)/2);
- mate.up implies mate.depth>own.depth (and conversely for an own up marker).

All actual global certificates survive. Therefore the original proof of equivalence/uniqueness/soundness is unchanged with this smaller bank. When b>M+2 or M=0 no actual disc with <=M vertices exists, and an empty bank suffices.

The prior reconstruction by local corner steps shows own fields need not be chosen independently. For a fixed common local depth, the (mate depth,mate up) pair has at most four possibilities: lower or equal depth, with up false, or one higher depth with either up bit. Let H=floor((M-b+2)/2)+1, the number of possible mate heights. The mate triple has <=3M*H*b possibilities. Internal sign gives a factor two. At t<=3 slots, e of them internal, the count is at most binom(t,e)*M*b^t*(24MH)^e. In particular

    #N <= M(u+u^2+u^3), u=b(1+24MH).

This moves from the previously proved exponent 16 to a universal exponent 11 in LabelledPlaneGraphStatement. Let N0=M+b+1. For H<=M+1<=2M, u<=49 M^2 b and u>=2. Thus

    #N <= 2*49^3*M^7*b^3
        <= 2*49^3*(7/10)^7*(3/10)^3*(N0-1)^10
        <524*N0^10.

The last strict constant comparison is the integer inequality

    2*49^3*7^7*3^3 < 524*10^10.

For N0>=524 this implies #N<=N0^11. The finite remainder 3<=N0<524 can be checked by this complete integer loop (68,641 eligible pairs):

```js
for(let N=3n;N<524n;N++)
  for(let M=1n;M<=N-2n;M++){
    let b=N-1n-M;
    if(b>M+2n)continue;
    let H=(M-b+2n)/2n+1n,u=b*(1n+24n*M*H);
    if(M*(u+u*u+u*u*u)>N**11n)throw Error("counterexample")
  }
```

It passes. The original source's global size bound 4M is also <=11M. Hence 11 is a valid simultaneous constant for the full original LabelledPlaneGraphStatement; optimality not shown. We did not need to strengthen the global sound lemma, since old validity is retained. In the earlier 16 bound the mate-height count was 4M and each mate up/depth combination was given six possibilities, so this is the benefit of actual topology rather than unrestricted local labels.

Historical lenses:
- [Hall cycle-rank fixed-parameter algorithm](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/erdos600_hall_cycle_rank_single_exponential_strongly_polynomial_20261214.md): retain residual non-tree rank rather than only total edge count.
- [Two square chord seams](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/erdos-two-square-chord-seams-marked-block-path-formula.md): a literal chord and its endpoints supply a different register from its ambient board.
- [Rotation-216 radial Gaussian](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/hadamard-rotation-216-radial-gaussian-cubic-radius-sharp.md): rooted distance determines accessible levels, separately from the total state count.
- The peer's actual Cut patches improvement keeps the complementary internal cycle rank in q+loose<=2q+2-2 beta; here global beta bounds the nesting height before cutting. (Both are literal graph quantities, not asymptotic analogies.)
