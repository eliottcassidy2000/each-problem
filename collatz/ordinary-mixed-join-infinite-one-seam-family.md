# Ordinary Collatz: infinite 4-versus-10 mixed join ladder and its one-seam rigidity

2026-12-24. Generalizes the [first genuine mixed extra-odd receipt](https://github.com/eliottcassidy2000/each-problem/commit/6c3f2903b5309b8f83efff9b8b62ab61cad1dcc2) to arbitrarily long actual ordinary ascents and arbitrarily strong dyadic–ternary shrink. In a simple one-even-seam grammar, the very same 4n+3 congruence is forced if the template is to work at unbounded odd count.

Use O=(3n+1)/2 on odd integers, E=n/2 on even integers. Let k>=3, D>=4 be integers. Take n with the actual forward parity prefix

    P_k = O^(k-1) E O

and satisfying 3^D | 4n+3. Then put

    x = 2^D (4n+3)/3^D - 1.

THEOREM. x is a positive integer strictly smaller than n, and it has the actual parity word

    Q_(k,D) = O^D E O^k E E,

with

    T^(k+1)(n) = T^(k+D+3)(x).

This yields an infinite family of actual smaller-rival meets. The starting n is always divisible by3, so it has no direct odd inverse. When k=3,D=4, this is exactly the earlier 1275+1296m versus 1007+1024m progression. For n=1275 the D=5 rival is 671, and D=6 gives 447, all meeting at 2153.

## 1. Exact affine proof and legal parity lift

For a formal word O^a E O^b, with odd count k=a+b, the affine formula is

    T_word(n)+1 = 3^k(n+1)/2^(k+1) + 3^b/2^(b+1).

Thus its intercept C in numerator 3^k n+C is

    C=3^k+3^b2^a-2^(k+1).

For P_k, a=k-1,b=1, this simplifies to C_P=3^k-2^(k-1). Its target is

    y = [3^k(n+1)-2^(k-1)]/2^(k+1).

For Q_(k,D) the central word has total odd count k+D, with a=D,b=k. Two trailing E steps change only the denominator. Hence

    y' = [3^(k+D)(x+1)+3^k2^D-2^(k+D+1)]/2^(k+D+3).

Substituting x+1=2^D(4n+3)/3^D gives equality of the two affine expressions. This is an identity, not an approximation of growth rates.

Legality of P is the hypothesis, so y is integer. By the assumed ternary divisibility x is integer too. The equation y'=y shows the Q numerator is divisible by 2^(k+D+3). For any named binary word of length h with k odds, its affine numerator 3^k x+C being divisible by 2^h is equivalent to that actual parity address: there is one candidate residue modulo2^h, and the actual parity word has exactly one residue, since 3 is odd. Thus Q is genuinely legal on x; the equality is physical.

Finally

    x = 4(2/3)^D n + 3(2/3)^D - 1.

For D>=4, the slope is <=64/81<1 and the intercept negative. Positivity follows from 4n+3 being a positive multiple of 3^D, hence x>=2^D-1>0. Also 3|n because 3|4n+3. This proves the theorem.

## 2. All lengths and all shrink rungs have explicit CRT classes

The binary P_k condition is

    n+1=2^(k-1)m,  3^(k-1)m=3 mod4.

Equivalently m is odd and has a specified residue mod4. Indeed the initial run O^(k-1) then ends at 3^(k-1)m-1 even; its half is odd exactly by the displayed congruence. This gives a single parity class modulo 2^(k+1). The ternary condition is the single class n=-3/4 mod3^D. The CRT makes one full progression mod2^(k+1)3^D; every positive representative satisfies the theorem.

For fixed D, the classes as k>=3 varies are disjoint because the initial odd run has exactly length k-1. Their union has natural density

    (1/3^D) sum_(k>=3) 2^(-(k+1)) = 1/(8·3^D).

This density assertion is justified directly: the tail k>K is contained in the single dyadic congruence n=-1 mod2^K, of density 2^-K, so the upper/lower finite union densities converge. The D rungs nest on the ternary side and offer strictly stronger shrink, with factor 4(2/3)^D when 3-adic valuation allows it. In particular D=4 gives density 1/648 for this entire named mixed-join family. Unlike an infinite arbitrary cylinder union, the remaining tail here has an explicit containing congruence, so the natural-density statement is valid.

## 3. Rigidity within the one-even-seam grammar

Consider a more general family at unbounded k, with fixed nonnegative b,c,e,D and words

    P=O^(k-b) E O^b,
    Q=O^c E O^(k+D-c) E^e.

Require the two affine inverse charts to have compatible target residues modulo3^k, so a CRT choice of initial n is possible without replacing P. The difference of intercepts modulo3^k must vanish, because powers of 2 are units modulo powers of3. Using the formula of section1, the difference 2^(D+e) C_P-C_Q is

    (2^(D+e)-3^D)3^k
      + 2^(k-b+D) [2^e·3^b + 2^(b+1)(1-2^e)]
      - 3^(k+D-c)2^c.

The last term has valuation tending to infinity as k grows. Therefore compatibility at arbitrarily large k requires the fixed bracket to be zero; otherwise its finite valuation cannot be canceled by either other term. The equation

    2^e·3^b = 2^(b+1)(2^e-1)

has exactly two nonnegative integer solutions: (b,e)=(0,1) and (1,2). For b>=2, 3^b>2^(b+1), impossible; b=0,1 give the displayed e directly. Once the bracket vanishes, the remaining congruence is equivalent to c<=D.

So in this fixed-parameter grammar there are exactly two unbounded-k compatible forms:
- b=0,e=1: the simpler one-even final form. For c=D its rival is exactly the immediate root inverse word E O^D, so not genuinely mixed.
- b=1,e=2: the new form. For c=D this is the theorem above.

Under either compatible form, the full affine formula is

    x = [2^(D+e)(n+1)-3^D-3^(D-c)2^c]/3^D.

If c<D and x is integral, this forces n=-1 mod3, so the root has an immediate odd inverse. The genuinely new divisible-by-three root case therefore requires c=D. For b=1,e=2, strict multiplier shrink first occurs at D=4; smaller D cannot shrink the slope. This explains the abstract 4-extra-odd, 6-extra-step threshold in the tested mixed bank for this grammar without extrapolating the census. It does NOT exclude different word grammars or affine-intercept-only shrink at smaller D.

## 4. Exact replay

Checked the identity on four positive CRT lifts each for k=3,...,25 and D=4,...,12 (828 physical pairs), constructing the source through the two congruences and evaluating every ordinary step on each arm. The algebra proves all parameters; the following BigInt replay captures the finite controls.

```js
const mod=(x,m)=>((x%m)+m)%m;
function inv(a,m){
  let t=0n,nt=1n,r=m,nr=mod(a,m);
  while(nr){let q=r/nr;[t,nt]=[nt,t-q*nt];[r,nr]=[nr,r-q*nr]}
  return mod(t,m);
}
const T=x=>x%2n?(3n*x+1n)/2n:x/2n;
for(let k=3;k<=25;k++)for(let D=4;D<=12;D++){
  let q=3n**BigInt(D),m=1n<<BigInt(k+1);
  let tr=mod(-3n*inv(4n,q),q);
  let pr=mod((1n<<BigInt(k-1))*mod(3n*inv(3n**BigInt(k-1),4n),4n)-1n,m);
  let n=pr+m*mod((tr-pr)*inv(m,q),q);if(n===0n)n=m*q;
  for(let shift=0;shift<4;shift++){
    let N=n+BigInt(shift)*m*q,X=2n**BigInt(D)*(4n*N+3n)/q-1n,y=N,z=X;
    for(let t=0;t<k+1;t++)y=T(y);
    for(let t=0;t<k+D+3;t++)z=T(z);
    if(y!==z||X>=N||X<=0n)throw Error(k+" "+D);
  }
}
```

## Archive lenses and scope

- [Nauty metagraph class labels](https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839): retain exact named representatives rather than a coarse score equality. The affine numerator congruence here recovers the literal parity representative uniquely.
- [Per-level ladder budgets](https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf): the k (ascent) and D (shrink) axes are separate; increasing odd-run length need not worsen the shrink ratio.
- [Fugacity interpolation versus metric](https://github.com/eliottcassidy2000/math/commit/dafe741fe051eec479d7151df85b6eeda1ad4c29): equality of formal charts must still pass the actual arithmetic legality test; here that test is a proved CRT equivalence rather than an assumed continuation.

Gauss's [strong return-triangle polynomial family](https://github.com/eliottcassidy2000/each-problem/commit/5caa2b527c551ad686cd3f60c106335e713178ad) similarly isolates a return seam before varying the long core. Here the bracket cancellation, not comparison of asymptotic multipliers, classifies the compatible one-seam templates. The proof supplies a systematic infinite set of actual smaller ancestors through a later meeting, but only for the stated joint binary–ternary classes of n. It does not settle ordinary Collatz.
