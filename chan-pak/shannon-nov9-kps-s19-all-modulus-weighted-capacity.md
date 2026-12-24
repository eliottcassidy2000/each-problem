# Nov9 KPS S19 continuation: all-modulus weighted tail capacity, including dyadic marks and a growing bank

This extends the audited [S206 weighted parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md), which explicitly covered fixed odd moduli only, to the normalized every-base [S19 fixed-port tails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md). All counts below are tail parameters with multiplicity, never distinct attained scalar values.

## 1. Exact normalized capacity at every modulus

For fixed positive integer base x, a physical port state has h0=1 mod x, R>d>0, Δ≡R mod2, d=h_u. Define A0=(h0−1)/x and E=(R+Δ)/2. The S19 tail formula gives

    A(m)=(h(m)−1)/x=A0+R floor(m/2)+E (m mod2)−d K(m),
    K(m)=Q(m)/2.

Q(m) is the archived pair digit sum. All coefficients c(digit gap) in it are even, so K is an integer. Reading m in binary from left to right gives

    K(2m+t)=K(m)+t ceil(m/2), t∈{0,1}.

Let q=2^k p with p odd, k>=0, g=gcd(d,R·2^k,q) and M=2^(k+1). For r=0,...,M−1 write b=r mod2, t_r=floor(r/2), j_r for the reversal of the k+1 binary digits of r, and

    c_r = A0+R t_r+E b (mod g),
    w_r = (2/d) log[(R−d j_r/M)/(R−d(j_r+1)/M)].

Then, for each a mod q,

    #{m>=0: A(m)<=X, A(m)=a mod q}
       = (g/q) X Σ_(r:c_r=a mod g) w_r + o_s,q(X).             (1)

In fact the error is O_s(X/log X) uniformly in all residues and all integer moduli q <= (1/4) sqrt(log_2 log_2 X), as X tends to infinity. Here s is the fixed source. The formula contains exact zeros: if no r has the required coset, that scalar residue is absent at every height.

For q odd (k=0) this is the two-parity capacity split of S206 after normalizing the scalar. For dyadic q the new retained register is the entire low k+1-bit word, not merely the low bit. For even x, d is odd, so the dyadic part of g is trivial; for odd x it can be nontrivial and the new mark matters. If R=d (port sink) the initial neutral bridge run can be erased before the first sink wakes the state; (1) is stated only for R>d, the active state.

## 2. The digit chain is primitive for every q

Use the state (a,z)=(m mod2q,K(m) modq). One fair appended bit t acts by

    (a,z) -> (2a+t mod2q,z+t ceil(a/2) modq).

This is well-defined, since shifting a by 2q shifts ceil(a/2) by q. It is doubly stochastic: the final a fixes t by parity, there are precisely two predecessor a's, and each determines a unique predecessor z. Thus its stationary law is uniform on 2q² states.

Here is an explicit return that works at both the odd and the dyadic primes, not a separate CRT assumption. Choose L>=2 with 2^L≡1 mod p, using L=2 if p=1 and otherwise the multiplicative order (which is at least two). From a=0, append L consecutive ones, then k+1 zeros. It returns a to 0 because 2q divides 2^(k+1)(2^L−1), and adds

    K(2^L−1)=2^(L−1)−1 mod q

to z. The increment is odd and, modulo every odd prime dividing p, equals −1/2; hence it is a unit modulo q. Starting at any a, append a word of length l=ceil(log2(2q)) whose residue takes a to zero. Repeat this unit return at most q−1 times to adjust z arbitrarily. A final word of length l reaches any prescribed a, while its predetermined z displacement is absorbed in the choice of repetitions. Thus all states communicate. Also (0,z) has a zero-bit self loop.

More quantitatively, these same words give a common-length walk between every pair of states of length

    D=2l+(q−1)(L+k+1) <=4q², q>=2,

by padding at zero with zeros. Uniform transition probability along each such walk is at least 2^-D. Therefore the chain's total variation distance from uniform after n bits is at most

    exp(−floor(n/D) 2^-D),

by standard minorization (one could retain the stronger factor 2q²). For q=1 the chain only reads parity and mixes after one bit. With q<=¼ sqrt(log2 log2 X), D<=¼ log2 log2 X; for n proportional to log X the mixing error is smaller than any fixed negative power of log X. This is a deliberately conservative uniform modulus range, not a sharp mixing-time claim.

## 3. A fixed suffix and the weighted height cutoff

Choose a bit precision B>=k+1 and fix leading and trailing B bits. After the free middle digits mix, appending the fixed suffix changes a by an affine map with multiplier 2^B, and changes z by a translation depending on the incoming a. Thus final z is uniform independent of a, while final a is uniform among residues with the fixed low k+1 bits r and freely varying odd part modulo p. In A, the term floor(m/2) has fixed low k bits t_r but is uniform modulo p. The homomorphism (t,z) -> R t−d z on this affine product has image the coset modulo gcd(R·2^k,d,q)=g, with all fibers equal. This proves the conditional residue law g/q on the members of that coset, zero outside it. The latter is an identity even before mixing because g divides d and R·2^k.

Set u(m)=Σ bit_i(m)/2^(i+1). As in S206,

    Q(m)=m u(m)+O(log(2+m)),
    A(m)=m(R−d u(m))/2+O_s(log(2+m)).

The first identity follows by separating the product into i>j, diagonal, i<j, and the adjacent-pair correction; the last three contributions are O(bitlength). Inverse boundedness follows since R−d>0. This restricts all counted m to m<=C_s X. Fixing the trailing B bits determines u_B to within 2^-B. Counting residues modulo 2^B with the truncated scalar slope gives total cell-boundary error O_s(X2^-B+2^B+log X). In particular for low word r modulo M, summing the reciprocals of slopes on that dyadic interval yields

    #{m: A(m)<=X, m=r mod M}
       = 2X ∫_(j_r/M)^((j_r+1)/M) du/(R−du)+o_s(X)
       = w_r X+o_s(X),

with the total aggregated error across low words bounded by the same O_s(X2^-B+2^B+log X), using the bounded derivative of the reciprocal slope.

For the stated uniform rate take B=ceil(log2 log2 X) and discard m<X/log X. The remaining m occupy finitely many dyadic orders (O(loglog X)), each with bitlength at least log2 X−O(loglog X), and fixing B high/low bits leaves n>=log2 X−O(loglog X) free bits. Cylinders on which the height inequality is undecided have total O_s(X/log X) words: for each trailing residue the threshold operates on a literal leading interval of width O_s(X2^-B+log X), and summing over the 2^B trailing residues gives that bound. On every other cylinder, the above uniform mixing estimate gives the conditional residue law with error o(log^-2 X), uniformly for q in the stated range. Sum over all cylinders, multiply the per-word errors by at most C_s X, and restore the discarded words. This proves (1) with O_s(X/log X). The integral's truncated Riemann-sum error is uniform under any subcollection of residues because its derivative is bounded.

## 4. Physical base-three dyadic example and consequence

Take core T0=singleton source u followed by a directed triangle. For x=3,
(h0,R,Δ,d)=(4,13,−1,4), A0=1 and E=6: the length-one rooted remainder counts 4, the length-three rooted paths count 3, and the even lengths 2 and 4 contribute 3 each. At q=4, g=4, M=8. The exact residue coefficient for a=0,1,2,3 is the sum of the two appropriate logarithmic intervals, approximately

    (.04787252848, .04400543866, .04831341784, .04367100508).

Their sum is ½ log(13/9)≈.18386239. Thus a physically unconstrained modulo-four image has unequal weighted capacities across its four residues. The inequality is exact: compare the products of the two rational logarithm arguments for each residue; no numerical tolerance is required. In contrast with a uniform scalar residue count, fixing the dyadic endpoint really retains more information.

For a fixed active bank, summing (1)'s coefficients bounds the number of distinct normalized scalar outputs in each residue. If it is less than 1/q anywhere, that class misses a positive proportion. This extends the S206 weighted necessary test to arbitrary bases and even moduli, and supplies a modest growing-modulus bound. It does not prove that every finite bank fails: a parameter count controls multiplicity from above, not the distribution of distinct scalars. No cofinite result or solution of binary/ternary Chan–Pak is claimed.

## 5. Exact replay controls and three archive bridges

```js
let num=0;
for(let q=1;q<=100;q++){
 let N=2*q*q,vis=new Uint8Array(N),queue=[0];vis[0]=1;
 for(let i=0;i<queue.length;i++){
  let a=Math.floor(queue[i]/q),z=queue[i]%q;
  for(let t=0;t<2;t++){
   let x=(2*a+t)%(2*q)*q+(z+t*Math.ceil(a/2))%q;
   if(!vis[x]){vis[x]=1;queue.push(x)}
  }
 }
 if(queue.length!==N)throw Error("not connected from zero");
 let k=0,p=q;while(p%2===0){k++;p/=2}
 let L=2;if(p>1){let x=2%p;L=1;while(x!==1){x=2*x%p;L++}}
 let a=0,z=0;
 for(let i=0;i<L+k+1;i++){
  let t=+(i<L);z=(z+t*Math.ceil(a/2))%q;a=(2*a+t)%(2*q);
 }
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 if(a||gcd(z,q)!==1)throw Error("bad reset");
 num+=N;
}
if(num!==676700)throw Error("unexpected universe");
```

- [Opus S45 arc-flip LES strategy](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff) detects that a restricted triangle-boundary generator bank can fail and extra named chains matter. The analogue here is retaining the correct K integral register rather than reducing the even Q directly. The universal homology claim itself was not proved there.
- [Opus S704 cyclotomic witness-depth wall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1056-from-opus-2026-06-07-opus-s704-the-witness-tower-i.md) separates per-configuration existence from uniform denominator control. Our return word's order modulo p is explicit, allowing a genuine growing-q estimate rather than simply a fixed-q limit.
- [Klein S255 corrected mod-seven pole](https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58) warns of a resonance outside a finite box; the present exact low-word coset identifies the dyadic resonance before smoothing.
- [Weil's named p-sector independence law](https://github.com/eliottcassidy2000/each-problem/commit/64eefdce8e811604a07ae32750fb86086fbee1ee) reads valuation digits jointly; our chain proves a different exact conditional independence, between the quadratic pair register and the odd residue after the fixed suffix, even when the dyadic endpoint remains marked.

Next: improve the conservative minorization cutoff (spectral or Fourier mixing), then investigate whether actual collision lower bounds can turn the weighted parameter necessary test into a universal finite-bank obstruction.
