# Rounded multiplication-table image: sharp two-sum coverage and all-depth parity entropy

2026-12-24. This offers a literal arithmetic family following [the entropy-deficit bridge](https://github.com/eliottcassidy2000/each-problem/commit/e285b84b622255adee911a7ad2e28982de1971df), rather than replacing actual rounded images by Haar residues. It is a statement about sums of genuine rounded images and ordinary shortcut parity, NOT a transfer of convergence under addition.

Let F(x)=floor(4x/3), A_r={F^r(x):0<=x<3^r}, and Q=4^r. The set A_r lies in [0,Q) and has size 3^r. Its k-fold sum is taken mod Q.

## 1. Named ternary tape and triangular quaternary board

Write x_j=F^j(x) and e_j=4x_j-3x_(j+1) in {0,1,2}. The first r e-digits uniquely specify x mod3^r: x=3u+e_0 maps to 4u+e_0, and multiplication by 4 is invertible modulo the remaining power of 3. Inductively the e-digits are independent uniform ternary for x uniformly chosen from the designated 3^r representatives.

Iterating the arithmetic equation,

    3^r F^r(x) = 4^r x - sum_(j=0)^(r-1) 4^(r-1-j) 3^j e_j.

Consequently, with a_i=-3^(-i-1) a unit mod4^r,

    F^r(x) = sum_(i=0)^(r-1) 4^i a_i e_(r-1-i) (mod4^r).      (1)

This is an exact literal signed modular multiplication-table chart: the unit a_i is named at its level, not replaced by a random phase.

## 2. Two rounded images are necessary and sufficient to cover every parity word

For independent inputs a,b, each site in (1) carries the sum S_i of two ternary digits, so S_i ranges over 0,1,2,3,4 with multiplicities (1,2,3,2,1). At each quaternary digit, after all lower S_i have been fixed, the next required congruence is a_i S_i = prescribed residue mod4. The four residue multiplicities are exactly (2,2,3,2), up to the unit permutation. Future sites have no influence on this digit.

Therefore every target modulo 4^r has at least 2^r and at most 3^r ordered two-image representations. Both are attained: choose the target corresponding in (1) to every S_i=1, respectively every S_i=2. These values are the UNIQUE sums in [0,4] in their respective congruence classes, so an induction forces these exact site sums and their multiplicities 2 or 3. Thus

    min_y #{(u,v) in A_r² : u+v=y mod4^r} = 2^r,
    max_y #{(u,v) in A_r² : u+v=y mod4^r} = 3^r.

One image cannot cover all 4^r residues. Two is the exact additive coverage threshold at every depth. Ordinary shortcut Collatz T admits the bijection from residues mod2^h to h-bit parity words: the two lifts of an h-bit residue are necessarily distinguished at the next bit since the h-step slope numerator is an odd power of 3. Hence every prescribed ordinary parity word of length 2r occurs for a sum of two literal rounded images.

There is also an integer, not just modular, consequence. For any y>=4^r, choose a modular two-image representation with u,v in A_r, so 0<=u+v<2·4^r and u+v is either y mod4^r or that number plus 4^r. In either case u+v<=y. Since F^r(x+3^r)=F^r(x)+4^r, lifting one source by the requisite nonnegative multiple of 3^r makes its sum exactly y. Thus F^r(N_0)+F^r(N_0) contains every integer >=4^r. At small y it can have holes; see the finite replay below.

## 3. All-order smoothing: growing slowly many copies suffice for entropy

Let Y_{r,k} be the sum mod4^r of k independent uniform literal A_r points. For each position i, S_i is the sum of k independent uniform {0,1,2} digits, independently across positions. Let p_k be its distribution modulo4 and U_4 uniform mod4. Each nontrivial Fourier coefficient of one ternary digit has modulus 1/3: the i-character is i/3, the (-1)-character is 1/3, the (-i)-character is -i/3. Hence

    chi²(p_k || U_4)=3·9^(-k),

and exactly

    p_k(j) = (1/4)[1 + 3^(-k)((-1)^j + 2 cos(pi(k-j)/2))].

The modulo-four step for the next base-four digit of Y_{r,k}, conditional on its prior output digits, is a mixture of translates and unit permutations of p_k. The current S_i remains independent of all lower S-values and hence of the lower output. Carries may depend arbitrarily on hidden lower S-values: this is why we use a mixture, not an assertion of independent output digits. Convexity gives conditional chi-square <=3·9^-k. The elementary entropy inequality D(P||U)<=log(1+chi²(P||U)) follows from Jensen under P. Chain rule over the r output digits yields

    D(Y_{r,k} || U_(4^r)) <= r log(1+3·9^(-k)).                (2)

Likewise each conditional point probability lies between (1-3^(1-k))/4 and (1+3^(1-k))/4, so

    (1-3^(1-k))^r <= 4^r P(Y_{r,k}=y) <= (1+3^(1-k))^r,

with the lower bound interpreted as zero if k=1. For k=2 the sharper even-k min 1-3^-k and max 1+3^(1-k) recover exactly the extreme fibers in section 2.

Consequences:
- For any k(r)->infinity, even arbitrarily slowly, entropy deficit is o(r); no abstract Haar assumption.
- Pinsker gives total variation <=sqrt(r log(1+3·9^-k)/2), tending to zero if k-(log r)/(2 log3)->infinity.
- Pointwise relative uniformity holds if k-(log r)/log3->infinity.
- The same entropy and variation inequalities apply to the ordinary length-2r parity word of Y_{r,k}, since the parity-address map is a bijection. Sums of actual rounded images thus furnish a concrete high-entropy ordinary parity family. They need not share a Collatz orbit or preserve a named source's growth; the missing ingredient is an actual dynamical gluing theorem for these sums.

For example, the exponential binomial large-deviation law for ordinary parity under the uniform residue law transfers by KL to these sums when k(r)->infinity. The odd-departure count divided by 2r then converges in probability to 1/2, with corresponding geometric multiplier (3^(odd count)/4^r)^(1/r)->3/4, i.e. 3/4 per parity pair. This is a finite block multiplier statement, not global descent; positive affine intercepts and single exceptional integers are not removed.

## 4. Exact finite replay

Directly generate A_r by repeatedly flooring 4x/3, then enumerate unordered pairs, weight off-diagonal twice. The resulting modular fiber minima/maxima and actual integer conductor (first integer after the largest hole) are:

| r | 4^r | min | max | integer conductor |
|---:|---:|---:|---:|---:|
|1|4|2|3|0|
|2|16|4|9|0|
|3|64|8|27|6|
|4|256|16|81|8|
|5|1024|32|243|54|
|6|4096|64|729|178|
|7|16384|128|2187|689|
|8|65536|256|6561|1792|

All residue classes occur in every row; 43,046,721 ordered pairs at depth eight alone. The conductor column is exact because the general theorem covers all y>=4^r. It is not extrapolated as asymptotic.

```js
for(let r=1;r<=8;r++){
  let Q=4**r,N=3**r,A=[];
  for(let x=0;x<N;x++){let y=x;for(let j=0;j<r;j++) y=Math.floor(4*y/3);A.push(y)}
  let C=new Uint32Array(Q), hit=new Uint8Array(2*Q);
  for(let i=0;i<N;i++)for(let j=0;j<=i;j++){
    let y=A[i]+A[j];C[y%Q]+=(i===j?1:2);hit[y]=1;
  }
  let mn=Infinity,mx=0,conductor=0;
  for(let y=0;y<Q;y++){
    mn=Math.min(mn,C[y]);mx=Math.max(mx,C[y]);
    if(!hit[y])conductor=y+1;
  }
  console.log(r,mn,mx,conductor);
}
```

## Archive connections

- [Gauss-sum/Fourier symmetry filter](https://github.com/eliottcassidy2000/math/commit/884df373076afad8977d902e5b966fa86cdf7700): here the relevant nonzero characters are exactly the three fourth-root phases, each modulus 1/3, yielding the literal 9^-k entropy correction.
- [Concrete arithmetic covering instead of opaque shape names](https://github.com/eliottcassidy2000/math/commit/473772a8ad5dfc711d52dc67e9a187a112ac17e7): turn coverage into a constructive named congruence digit at each level.
- [Index-four compatible-relation lattice versus actual sojourn](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2503-from-kind-pasteur-2026-07-19-kind-pasteur-2026-07-18-s128c8.md): meeting a congruence condition is distinct from dynamics along the represented word.

Gauss's [fixed-core random-extension mean](https://github.com/eliottcassidy2000/each-problem/commit/76b859b95aacc774ff3ddc4ea9ed7354fcc7c53b) motivates keeping the finite core defect separate from the entropy cost of extra independent extensions. Here the residual per-level entropy cost decays exponentially in k, with constants independent of depth. The remaining Collatz challenge is dynamical: can a high-entropy arithmetic sum family retain a prescribed ordinary source's obstruction rather than merely its additive residue coverage?
