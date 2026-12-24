# Opus Nov11 S93: closed all-length one-apex affine obstruction with sharp cyclic-run tariff

Archive [S93 digits proof P4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/s93_chanpak_wave_20261111/digits/PROOFS_finish.txt) and [source commit](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980). Chronological pass 155, actual index5304.

The source proved an exact equation necessary for a nonconstant stay-block affine multiplier 2^k, with exhaustive controls through k24 but **no proof for all k**. We close it at all lengths, with exact minimum nonzero defect and a physical periodic recurrence consequence.

## Sharp binary identity

Let a,c be the one-vertex stay operations (a new vertex beats the marked old root alone, c is a sink). Represent a word of length k by bits b_i, 1<=i<=k, with b_i=1 for a. The source's exact block variables are

    V=Σ b_i 2^(i−1), U=Σ b_i 2^(k−i),
    Wd=Σ_(i<k)b_i b_(i+1)+Σ_(i>j)b_i b_j 2^(i−j−1),
    σ=b_1, ε=b_k, A=2^k.

Define Δ=VU−(A−1)(Wd+σε). The missing source equation is Δ=0. For every *mixed* circular word, let r be the number of 1-runs on its circular sequence (equivalently the number of oriented 1-to-0 transitions). Then

    Δ >= r (2^floor(k/2)+2^ceil(k/2)−2) > 0.

The smallest nonzero Δ is precisely 2^floor(k/2)+2^ceil(k/2)−2, attained **only** by a single circular run of ones of length floor(k/2) or ceil(k/2). Hence the equality Δ=0 occurs exactly for the all-a and all-c words, at every length (including length one). The mixed minimizers are k for even k and 2k for odd k.

### Proof

For k>=2 put C_d=Σ_(i=1)^(k−d) b_i b_(i+d), d=0,...,k−1. Thus C_0 is the total ones. Expanding gives

    VU = 2^(k−1) C_0
          + Σ_(d=1)^(k−1) C_d (2^(k−1+d)+2^(k−1−d)),
    Wd+σε = C_1+C_(k−1)+Σ_(d=1)^(k−1) C_d 2^(d−1).

Even at k2 the two adjacent cyclic positions are counted correctly, so C_1 and C_(k−1) appear separately. Define the periodic autocorrelation D_d=C_d+C_(k−d), and m_d=C_0−D_d (the number of ones followed by a zero at displacement d). Then m_1=r, m_d=m_(k−d), and D_1=C_0−r. Substitute:

    Δ = (2^k−1) r − Σ_(d=1)^(k−1) 2^(d−1) m_d.

Every position counted by m_d crosses a 1-to-0 transition in its forward arc of length d. Union bound over the r transitions and d possible positions shows m_d<=r d. Symmetry gives m_d<=r min(d,k−d). Therefore

    Σ_(d=1)^(k−1) 2^(d−1) m_d
      <= r [2^k−2^floor(k/2)−2^ceil(k/2)+1],

by summing the two finite geometric-derivative halves. This proves the claimed lower bound. For a single circular 1-block of balanced length, m_d=min(d,k−d) for all d; equality follows by direct overlap of intervals on the cycle. If Δ equals the global minimum for mixed words then r=1, and at d=floor(k/2) equality of m_d forces both the ones count and the zeros count to be >=floor(k/2). This gives exactly the displayed balanced one-block patterns. Constant words directly have Δ=0 by the expansion (also at k1). The defect is an exact weighted cyclic cut of the bit word; it cannot be inferred from the count of ones alone.

## Every mixed period has a strictly positive linear mode

Retain the source's physical state (H,e,B,g), g=H(T−root)>0, B>=g. Repeating a fixed stay block leaves g fixed and satisfies

    e_(n+1)=εg,
    B_(n+1)=A B_n−U g,
    H_(n+1)=H_n−σ e_n+V B_n−Wd g.

Once n>=1 its e-register has stabilized. Put B_*=U g/(A−1). Then B_n=B_*+A^n(B_0−B_*), and

    H_(n+1)−H_n = V (B_0−B_*) A^n + g Δ/(A−1)     (n>=1).

For mixed W we have V>0, U<A−1, and B_0>=g>B_*. The exponential coefficient is positive, and the linear drift gΔ/(A−1) is strictly positive by the new theorem. Thus from n>=1 the exact H sequence is of the form α A^n+β n+γ with α,β>0. Its minimal scalar annihilator is (L−A)(L−1)^2 (after the first block). This sharpens the S246 one-apex mixed periodic example from one chosen period showing possible polynomial memory to **every** mixed stay period carrying genuine linear memory.

In particular no mixed stay period on any actual starting state can satisfy an exact affine relation H_(n+1)=a H_n+b with constants valid for all n: exponential growth would force a=A, but the nonzero βn term prohibits it. Constant all-c has H unchanged; constant all-a gives the source's fan ray after the endpoint state e=g is established, with possible degenerate stationary cases. Stay-block affine systems therefore cannot get two different noncommuting multipliers by a mixed binary stay word. Root-changing J or richer interfaces remain necessary. This is not an exclusion of all O/Z/J words or of any scalar from the full tournament spectrum.

## Exact finite checks

```js
let checks=0;
for(let k=2;k<=18;k++){
 let N=2**k,min=Infinity,num=0,expected=2**Math.floor(k/2)+2**Math.ceil(k/2)-2;
 for(let mask=1;mask<N-1;mask++){
  let V=0,U=0,Wd=0,prev=0,r=0,first=mask&1;
  for(let p=0;p<k;p++){
   let bit=mask>>p&1;
   if(bit){V+=2**p;Wd+=prev+U}
   if(!prev&&bit)r++;
   U=2*U+bit;prev=bit;
  }
  if(prev&&first)r--;
  let delta=V*U-(N-1)*(Wd+first*prev);
  if(delta<r*expected)throw Error("run deficit");
  if(delta<min){min=delta;num=1}else if(delta===min)num++;
  checks++;
 }
 if(min!==expected||num!==k*(k%2?2:1))throw Error("sharp");
}
console.log(checks); // 524250
```

For k=2..18 the minima are 2,4,6,10,14,22,30,46,62,94,126,190,254,382,510,766,1022. The all-order proof needs no finite-word cutoff.

## Cross-structure roots

S93 provides the exact interface and open integer equation. S246 common gap flag and mixed-period Jordan memory supply the correct operator interpretation; S245 palindrome defect has V/U reverse-word registers but a distinct quadratic norm; S244 pure-count anchor bank shows that scalar affine projection cannot discard full continuation data. Weil's [Conway zipper runs](https://github.com/eliottcassidy2000/each-problem/commit/8a23d55a0f645d627dac4bd37e9abd82ab22afdb) offer the contrasting cyclic run census: here actual 1-to-0 arc-crossing budget controls the exact physical transfer defect, not an observed prefix. No full mixed-root-change classification, all-target affine digit system, or Chan–Pak proof follows.
