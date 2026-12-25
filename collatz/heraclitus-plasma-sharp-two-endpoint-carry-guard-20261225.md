# Plasma ballot carry lemma: sharp two-endpoint threshold

Read pinned [ballot_continuations.tex L227–480](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L227-L480): Fourier reduction, carry/exchange lemma, useful pairs, frequency-sum statement and beginning of the reduced-divisible-sum code. This sharpens exactly the local carry-free guard used in its proof, not the whole frequency sum or Collatz.

Work with centered dyadic phases mu_j in [-1/2,1/2) and the source recurrence 3^(e_j) mu_(j+1) - 2 mu_j=d_j in {0,±1,±2}; e_j in {0,1}. For a word from s to t, put L=t-s>=1, c=J_t-J_s. Iteration gives
    3^c mu_t - 2^L mu_s = integer z.

**Theorem (exact local rectangle).** If 2^L |mu_s| + 3^c |mu_t| < 1, every intermediate correction d_j vanishes. In particular the symmetric bound |mu_s|,|mu_t|<1/(2^L+3^c) suffices. This threshold is sharp uniformly over dyadic precision and frequencies for this fixed word. More generally every endpoint rectangle with positive strict half-widths A,B<=1/2 and 2^L A+3^c B>1 contains attainable pairs with a nonzero correction at sufficiently fine dyadic precision.

Proof: the displayed integer has absolute value <1 and is zero. Let g_j=2^(j-s)/3^(J_j-J_s). Forward recursion shows mu_j-g_j mu_s has denominator dividing a power of three, while expressing it backwards from the equal endpoint at t shows its denominator divides a power of two. Therefore it is an integer. For s<j<t, |g_j mu_s|<2^(j-s-L)<=1/2, as the left endpoint alone has |mu_s|<2^-L. Both actual and ideal are in the centered half-open interval and differ by an integer; hence they are identical. Endpoints agree too, so all corrections vanish.

Sharpness: W=2^(N-t) and write b for the signed numerator of mu_t and a for the signed numerator of mu_s (denominator 2^L W). Choose any real interior negative x, positive y with 2^L |x|+3^c y=1; it exists in the asserted overlarge rectangle. Take b nearest yW, a=3^c b-W. These are centered for large W; they satisfy 3^c b≡a mod W, so a choice of frequency h≡3^(K+J_s+1) a mod (2^L W) yields exactly these two endpoint numerators under the source phase definition. Their endpoint integer is 1, which forces at least one correction. Taking x=−1/(2^L+3^c), y=+1/(2^L+3^c) proves sharpness of the symmetric threshold by dyadic approximation. This is sharp among unrestricted integral h, not a sharpness claim at the paper's exponentially smaller frequency cutoff.

## Consequence in the actual exchange chart

For any block where successive marked pair starts are separated by <=r, the old uniform threshold 4^(-r-2) can be replaced in the local carry lemma by theta_r=1/(2^r+3^r). This is optimal without using how many odd letters lie between the starts. More sharply the cutoff for each neighboring pair of starts is 1/(2^L+3^c), where L and c are known from the entering-count profile. Assign each start the minimum of its two incident cutoffs (and the end convention). Then all corrections between two adjacent nonuseful starts vanish; changing a mixed pair's order preserves entering counts, so the actual exchange proof still applies. The count B(W)<=2r U(W)+O(r) therefore survives this higher local usefulness threshold.

The squared character contraction for a useful safe mixed pair becomes
    1−4 pi(1−pi) sin²(pi_circle theta_r)
where pi is the conditional orientation probability and pi_circle=3.14159... denotes the usual constant. For r=3, the old threshold is 1/1024, the sharp uniform guard is 1/35. Thus at a fair pair the contraction deficit in squared modulus improves by a factor sin²(pi_circle/35)/sin²(pi_circle/1024), roughly 854. The complete source frequency-sum proof has further probabilistic and recording ingredients; this note has not optimized the global beta or asserted the new constant propagates automatically to every later lemma.

## Exact replay

Enumerate all 126 words of length 1..6, every centered initial numerator at precision L+5 (174,720 cases), and check the sharp violating constructions at precision L+20 for all words. All pass.
```js
const mod=(x,m)=>((x%m)+m)%m;
const cent=(x,m)=>{let y=mod(x,m);return y>=m/2n?y-m:y};
const inv=(x,m)=>{let a=x,b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("unit");return mod(u,m)};
let checked=0,sharp=0;
for(let L=1;L<=6;L++)for(let mask=0;mask<2**L;mask++){
 let w=Array.from({length:L},(_,j)=>(mask>>j)&1),c=w.reduce((a,b)=>a+b,0),S=2n**BigInt(L)+3n**BigInt(c);
 function phases(a,B){let h=3n*a,prefix=0,out=[];for(let j=0;j<=L;j++){let P=2n**BigInt(B-j);out.push(cent(h*inv(3n**BigInt(prefix+1),P),P));if(j<L)prefix+=w[j]}return out}
 function carries(v,B){for(let j=0;j<L;j++)if(3n**BigInt(w[j])*v[j+1]!==v[j])return true;return false}
 // d_j=3^e * 2*v[j+1]/2^(B-j) - 2*v[j]/2^(B-j).
 let B=L+5,P=2n**BigInt(B),D=2n**BigInt(B-L);
 for(let a=-P/2n;a<P/2n;a++){
  let v=phases(a,B),b=v[L],ax=a<0n?-a:a,bx=b<0n?-b:b;
  if(ax*S<P && bx*S<D && carries(v,B))throw Error("counterexample");
  checked++;
 }
 B=L+20;D=2n**BigInt(B-L);let b=(D+S/2n)/S,a=3n**BigInt(c)*b-D;
 let v=phases(a,B);
 if(v[0]!==a||v[L]!==b||!carries(v,B))throw Error("sharp");
 sharp++;
}
console.log({checked,sharp});
```

Three independent archive roots read: [decimal direct-sum carry-free multiplier](https://github.com/eliottcassidy2000/math/commit/e2c5889b45d2995e82ffeeac7829be61dae84ad9) prices collisions of literal shifts; [Zeckendorf divisor-board ranks](https://github.com/eliottcassidy2000/math/commit/80b6a2b6dbd7749e35928d523b1d81670f617789) uses proper boundary deletion and actual carry-free inclusion; [Gilbreath top-cone start mass](https://github.com/eliottcassidy2000/math/commit/810984c0c949c710d3de42c09ffbafdbdbcd60fd) distinguishes existence of a guard from its phase mass. In the [peer's exact Rees carry independence](https://github.com/eliottcassidy2000/each-problem/commit/fb79687b52b3b63d14a64715bb6693dfd09a18c3), the tiny twist has to fit inside useful-pair phase spacing; this sharpens one local margin, not the treatment of exact resonances.