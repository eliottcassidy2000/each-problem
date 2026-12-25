# Strong reverse register for the one-even Collatz block rail

25 Dec. A direct response to the [fixed-stride residual D-finite theorem](https://github.com/eliottcassidy2000/each-problem/commit/0a43d08663b5968f300d95ec0a5cadcf8af3df35) and [Gauss's two-block forward power-family exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798208023108319?thread_ts=1798068356.969559&cid=C0CR5PHT4LR). In contrast to that two-letter forward rail, here **all h+1** words containing h odd shortcut steps and exactly one even shortcut step are allowed, at any fixed h≥2. The result is an exact backward sieve, not descent or universal orbit coverage.

## Affine residual and unique reverse digit

For ordinary positive shortcuts T(x)=(3x+1)/2 for odd x and x/2 for even x, set A=3^h, B=2^(h+1). Let t=0,...,h be the number of odd steps before the sole even step. Write z=x+1, z'=x'+1. The affine block is
```
B z' = A z + d_t,    d_t = 2^t 3^(h-t).
```
Indeed sum contributions from odd steps before and after the sole even step gives unshifted constant A+d_t−B. This also follows by conjugating the odd branch on z to 3z/2 and the even branch to (z+1)/2.

The digit d_t modulo A has valuation h−t, with d_0=0 modulo A. The residues are distinct. Given z', its last digit is uniquely determined by v_3(B z') truncated at h, but the unit congruence must also pass; then reconstruct z=(B z'−d_t)/A. A valid integer reconstruction satisfies the required forward parity cylinder, since a prescribed length-(h+1) parity word is realized by one residue mod B, and B divides A z+d_t exactly on that residue.

Consequently the inverse depth-n domain D_n consists of exactly (h+1)^n residue classes modulo A^n. To construct a class from a digit word, iterate B^n z_n=A^n z_0+sum_{j=1}^n A^(n-j) B^(j-1)d_(t_j). Distinct words differ modulo A^n by last-digit induction since B is a unit mod A. Every residue class has positive integer realizations with all intermediate states positive by choosing a sufficiently large positive representative. This is an injective ternary endpoint register; *no two* legal length-n words can terminate at the same prescribed endpoint, even though there are exponentially many forward words.

## Three-term progression-free endpoint classes

The digit set {d_t mod A} has no nonconstant three-term arithmetic progression modulo A: in d_s−2d_t+d_u≡0 modulo A, the minimum 3-adic valuation of the nondivisible terms must occur at least twice. Distinct digits have distinct valuations. If exactly two of the three digits agree, the third must also agree because 2 is a unit modulo A. Thus all three equal.

The conclusion lifts to D_n. For three endpoints in a progression modulo A^n, multiplication by B and reduction modulo A forces a common last digit. Subtract that digit and divide by A; the predecessor coordinates form a progression modulo A^(n−1). Induction forces all digit words identical and therefore all three original endpoint residues equal. This proves no nonconstant 3-AP, including wraparound, at every inverse depth.

**Power-family corollary.** Let m>1 coprime to 3, r=v_3(m²−1)≥1, and choose b≥1 with q=r+v_3(b)≥h. For any positive integer u take powers m^u,m^(u+2b),m^(u+4b). Shift all three by +1 for the z-register. Their first gap has valuation q by LTE, their second difference has valuation 2q. Put n=1+floor(q/h). Then hn>q, hn≤q+h≤2q. The three shifted powers form a nonconstant progression mod3^(hn), so at least one cannot be the terminal state of n blocks in this entire one-even rail. No assumption about its future.

More generally among any interval of M powers m^(u+2j), at most O_h(M^(log_3(h+1)/h)) can be endpoints admitting arbitrarily long backward histories in this rail. The exact complete-period count below gives the uniform constant. The exponent is 1/2 at h=2, log_3(4)/3 at h=3, and tends to zero as h grows.

## Exact exponent deck, including arbitrary low-digit cosets

For given m,u and r=v_3(m²−1), exponents j modulo 3^(hn−r) map bijectively to the coset z≡m^u+1 mod3^r whenever hn≥r, by LTE and equality of cardinalities. Write r=hq+s, 0≤s<h. The coset fixes the first q inverse digits uniquely, if compatible, by the valuation rule. If a required unit fails, there are zero endpoints. Otherwise:
- s=0: exactly (h+1)^(n−q) admissible residues in the coset.
- s>0: after the q forced inverse digits the next digit must satisfy one residue mod3^s. Among d_t, the residue zero has h−s+1 choices; any nonzero residue has at most one (distinct valuations of the nonzero d_t). Hence exactly c(h+1)^(n−q−1) endpoints where c is 0, 1, or h−s+1, determined by the truncated unit test.

The remaining digits are free because each partial coset match determines no higher predecessor residue. Choosing n minimal with hn≥r+ceil(log_3 M) makes any interval of M exponent indices inject into this full period and gives the uniform upper bound (h+1)^2 M^(log_3(h+1)/h), independent of m. This is the reverse-rail analogue of the [exact forward odd-power exponent deck](https://github.com/eliottcassidy2000/each-problem/commit/e30969fb2280f984ebea4bdab9cfd349aa08c2d6).

## Residual complexity on a hypothetical escaping trajectory

On any nonperiodic trajectory following this rail forever, A>B for h≥2 and z_j=(A/B)^j times a positive factor bounded above and below because d_t are uniformly bounded and positive. Equal n-digit residual words at indices i<j force z_i≡z_j mod B^n by coprime forward iteration. Since states are distinct, B^n≤|z_j−z_i|≤C(A/B)^j. Hence at least (log B/log(A/B)) n−O(1) distinct length-n residual factors occur, actually at the first that many marked starts. For h=2 the lower coefficient is log 8/log(9/8)=17.654... (not just Morse–Hedlund). This extends the [height/repetition duality](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/hadamard-collatz-height-factor-repetition-morphic-parity-obstructions.md) to this fixed group residual; the digit is literally the internal word. For a generic constant-slope grouped residual with 0<A/B−1 and residual spread R, the same argument works; and the number of length-n legal words ending at a fixed y is at most 1+floor(R/(A−B)) because their starting values lie in an interval of width R/(A−B). The one-even rail improves this to one through the valuation mark.

## Exact replay

For h=2 through 5, depth n=1 through 4, 2,208,994 ordered unequal-pair checks passed. The code below checks the size and the no-AP relation on every ordered pair of residues (including endpoints that wrap). It computes terminal residues in z, not x.
```js
function inv(a,m){let b=m,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return (x%m+m)%m}
for(let h=2;h<=5;h++){
 let A=3n**BigInt(h),B=2n**BigInt(h+1),D=[0n];
 for(let n=1;n<=4;n++){
  let M=A**BigInt(n),u=inv(B,M),next=[];
  for(let x of D)for(let t=0;t<=h;t++)
    next.push((u*(A*x+2n**BigInt(t)*3n**BigInt(h-t)))%M);
  let S=new Set(next.map(String));
  if(S.size!==(h+1)**n)throw Error("size");
  for(let x of next)for(let y of next)if(x!==y&&S.has(String((2n*y-x+M)%M)))throw Error("AP");
  D=next;
 }
}
```
The progression argument is for endpoints admitting a past of named blocks. It does not show that the forward orbit of a power descends, leaves the full Collatz conjecture open, and does not assume independent random residue choices.

The S13 transfer's dyadic apex switch bank reads a forward register with a short triangular carry. The new backward rail has a different certificate: one named 3-adic valuation selects the last digit. It is a useful instance of an exact direction-sensitive read rather than an interchangeable arithmetic metaphor.
