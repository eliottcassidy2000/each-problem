# Mixed heptagon pressure: pay all 99 low/zero-winding words over a sparse physical terminal bank

This combines the peer [64-word nonpositive-odd-count forest](https://github.com/eliottcassidy2000/each-problem/commit/c263c1a14fcac79a08a3da7f7cb659275a3dacee) and [35-word balanced forest](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831). Arbitrary interleavings are permitted. Their union's unweighted sup rows actually expand through depth three, so separate sup contraction is not composable. Nevertheless an exact L^{3/2} certificate plus a *physical* height split pays the entire mixed union over every power-sparse integer root bank, unconditionally. In fact the height-split mechanism applies to any exponentially thin forward prefix language with bounded affine offset. This is not a claim that all bad arms have the required macrohistory or a proof of Collatz.

## Exact finite transfer

For a seven-shortcut parity word w with o ones and carry C, its forward affine map is (3^o x+C)/128. The mixed bank W contains exactly 99 words, all o<=4. Define on ternary residue functions

    R f(y) = sum_(w∈W, 128y=C mod3^o) (3^o/128) f((128y-C)/3^o).

This is well-defined on Z_3; the domain of an individual word has Haar mass 3^-o, and its inverse affine map on that domain sends normalized Haar measure to Haar measure on Z_3. Therefore ∫Rf=(99/128)∫f for every nonnegative integrable f, by the actual change of variables. In particular for f_m=R^m 1, ∫f_m=(99/128)^m. This is not a statement about actual root distributions.

Integer recursion f_m(y)=r_m(y)/128^m, with r_m periodic modulo 3^(4m), gives these exact maxima:

| m | max r_m | max f_m |
|---|---:|---:|
| 1 | 409 | 3.1953125 |
| 2 | 60412 | 3.687255859375 |
| 3 | 9068506 | 4.324200630187988 |

All 81+6561+531441=538083 residue rows checked. Recurrence (the previous row is indexed modulo 3^(4(m-1))):
```js
let W=[];
for(let w=0;w<128;w++){let C=0,o=0;for(let i=0;i<7;i++)if(w>>i&1){C=3*C+2**i;o++}
if(o<=4)W.push({C,p:3**o})}
let prev=Float64Array.of(1);
for(let m=1;m<=3;m++){
 let N=3**(4*m),cur=new Float64Array(N);
 for(let {C,p} of W){let a=0;while((128*a-C)%p)a++;
  for(let y=a;y<N;y+=p){let x=(128*y-C)/p;
   cur[y]+=p*prev[(x%prev.length+prev.length)%prev.length]}}
 let mx=0;for(let x of cur)mx=Math.max(mx,x);
 if(mx!==[409,60412,9068506][m-1])throw Error("row");
 prev=cur;
}
if(9068506n*99n**6n>=128n**9n)throw Error("certificate");
```
All additions, products and stored entries are exact integers below 2^53; the final cross multiplication uses arbitrary integers.

Put M=9068506/128³, a=(99/128)^3. Positivity yields ||f_(3j)||∞<=M^j. By interpolation against the exact first moment,

    ∫ f_(3j)^(3/2) <= M^(j/2) a^j,
    ||f_(3j)||_(3/2) <= (M a²)^(j/3).

The exact numerator and denominator of M a² are 8537818383723864906 and 9223372036854775808. Thus the ratio is .92567212399...<1, and its cube root rho=.9745835167...<1. The two intermediate residues m=3j+1,3j+2 only change a fixed prefactor, by the same argument using max f_1,max f_2 and their means. Therefore the complete formal gain series sum_m f_m has finite L^{3/2} norm; the late tail decays exponentially in that norm. This strengthens the separate pure-type bounds in a different currency, not a uniform pointwise mixed-row bound. A generic actual distribution on the ternary bank would need a bounded dual L^3 density to use Hölder directly.

## Physical root bank: no D2, no assumed density

Let B be ANY set of positive integer roots with #B∩[Y,2Y)<=C B Y^(1-delta) on dyadic Y, for some delta>0. The symbol C B denotes a constant depending only on B. The actual union of all positive integer ancestors reaching B by a finite sequence in W has finite sum of reciprocals.

We split by root-relative depth cap H(Y)=floor(log_3(Y)/4).

For y>12 every physical macroedge satisfies

    1/(x-12) <= (3^o/128)/(y-12).

Indeed C<=520 for o<=4 and 12(128-3^o)>=564, hence y-12 <= (3^o/128)(x-12). Such edges also satisfy x>y. For a depth m history its reciprocal source cost is at most its gain times 1/(y-12). All actual histories are included in formal rows (the latter need not be positive). Within the shell y∈[Y,2Y) and m<=H(Y), the residue period 3^(4m)<=Y. Each residue occupies at most twice its uniform share in this shell. Hölder on this *literal finite bank* gives

    (1/Y) sum_(y∈B shell) f_m(y)
      <= 2^(2/3) (#B_shell/Y)^(1/3) ||f_m||_(3/2).

Summing over 0<=m<=H(Y) and Y gives O(sum_Y Y^(-delta/3))<∞. This uses no unproved ternary equidistribution of the root bank and no strict-inverse D2 count. In particular the physical no-first-paid-return 7/4 terminal bank, whose power-sparse shell bound follows by the binary parity bijection and ballot estimate, satisfies the hypothesis. That bound was proved separately in the [Cesàro terminal note](https://github.com/eliottcassidy2000/each-problem/commit/b9e6cd0fa85fce663a28faba15118231d3f00128); its D2 premise concerns a different transport argument, not the shell count.

Now handle ALL long histories m>H(Y), without replacing the marked root by a uniform distribution. Each inverse seven-step macro satisfies x<=128y. Thus x<=128^m y<2*(128*81)^m<2*2^(14m). If x∈[2^k,2^(k+1)), m>=floor((k-1)/14). Its first t=floor((k-1)/14) forward heptagons are then in W. Since 7t<=k, each length-7t parity word appears exactly 2^(k-7t) times on this physical shell. There are 99^t allowed words. The number of distinct possible sources is at most

    2^k (99/128)^t.

Their total reciprocal mass over every shell is finite, with exponential shell exponent -log2(99/128)/14=.026474527... . This counts the UNION of sources, not all possible repetitions of terminal labels. For a deterministic chosen terminal it is also a bound on sources with that marked owner. Root heights <=12 can be included in the same long-side argument after discarding finitely many finite-depth ancestors.

Consequently arbitrary mixed low/zero-winding sequences ending in a sparse physical terminal bank are paid at first power, even with no uniform sup contraction. The complementary sources must use some high-odd (>4) heptagons en route, or have no such sparse owner. The actual birth multiplicity and the condition of belonging to this macro-language remain separate. For finitely many affine birth arms (with fixed bounded multiplicities/scale), this summability transfers to their source indices; varying diagonal multiplicities need their own tariff.

## More general entropy-height lemma

The underlying result does not require heptagon symmetry. Let b>=1 and a prefix-closed language of binary words of lengths bm have cardinalities <=C(2^b)^m exp(-eta m), eta>0. Assume actual selected inverse histories have bounded normalized total carry by c, so harmonic weight at roots y>2c is <=2G/y, G=3^o/2^(bm). Formal gain rows have exact mean <=C exp(-eta m), and sup <=2^(bm) since summing weights over ALL words is (4/2)^(bm). Choose p>1 sufficiently close to1 with (p-1)b ln2<eta; their L^p norms decay exponentially. With root cap floor(log_3 Y/b), residue period <=Y, the same finite Hölder gives O((#B_shell/Y)^(1-1/p)); power-sparse root banks are paid. Above that cap, x<=2^(bm)y gives log_2 x<=1+m b(1+log_2 3). A prefix of length b floor((k-1)/(3b)) at source shell k is certainly available. Prefix closure and the exponential entropy loss give a summable source union. Finite bounded depths at small roots are harmless. This is a general two-sided physical cutoff theorem for entropy-deficient prefix forests over sparse roots. Bounded affine total carry is essential; paid histories provide it when the corresponding suffix wall holds.

The heptagon certificate makes the interpolation exponent useful (p=3/2), rather than just p close to one. It gives a concrete way to combine separately paid sectors without assuming their operators contract in sup norm.

## Connections
- [Signed inverse entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md): different forward and inverse sampling measures; gain-weighting cancels the legal-domain Haar weight exactly.
- [Marked first-drop sharp rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md): use the actual parity prefix on the source shell, not a formal iterate beyond its finite address horizon.
- [Shallow-owner phase cone](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2276-shallow-owner-residue-aligned-crossing.md): keep the actual owner instead of pricing an unmarked marginal.
- Peer 64/35 disjoint macroforest proofs cited above; we deliberately do not sum two uniform row contractions. The physical split at the root address horizon instead converts the troublesome long tail into a forward entropy test.

No external paper or Lean theorem is assumed. Finding a sparse terminal owner and an entropy-deficient admissible prefix history for all actual birth failures would still be a further theorem, not established here.
