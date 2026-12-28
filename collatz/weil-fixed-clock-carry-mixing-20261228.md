# Fixed-clock carry mixing via the two-step swap

**Status:** proved finite-source ensemble estimate for either sign of shortcut Collatz. Not a claim about the temporal distribution of a single trajectory, nor a proof of convergence. Transfer from [Session 107](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/README.md), specifically its fixed-word CRT chart and two-clock carry distinction.

## The statement

Let m>1 be coprime to 6, s=+1 or -1, and T_s(x)=x/2 when x is even and (3x+s)/2 otherwise. Fix B>=1 and source residue a mod m. Sample uniformly from the 2^(2B) positive integers at most m*2^(2B) congruent to a mod m. Write J for the number of odd steps in the next 2B shortcut steps. Conditional on J=j, 0<j<2B, set p=j/(2B),

    L=ceil(log_4 m)+1,
    rho=1-2p(1-p)(1-cos(pi/14)).

Then for every nonzero additive frequency v mod m,

    |E exp(2 pi i v T_s^(2B)(x)/m) | J=j, x=a mod m|
       <= min(1,(2B+1) rho^floor(B/L)).

In particular the distance in total variation from uniform on Z/m is at most

    min(1, sqrt(m-1)/2 * (2B+1) rho^floor(B/L)).

For j/(2B) bounded away from 0 and 1, B>=C_epsilon (log m)^2 is sufficient for TV=o(1) as m grows (choose the constant sufficiently large). For independent Bernoulli(p) parity letters without the J conditioning the factor 2B+1 disappears. All estimates are uniform in a, including a=0.

## Proof

The parity-vector map on residues modulo 2^(2B) is a bijection: for any prefix of length h its exact affine endpoint map has odd numerator slope 3^J and denominator 2^h, and changing the source by 2^h flips the next endpoint parity. Induction proves uniqueness and existence of the extension of each prefix. CRT shows all words occur exactly once among the sampled sources. Consequently fixed-J conditioning is precisely the uniform law on words of that Hamming weight. This is also the iid-p word law conditioned on J=j, for any 0<p<1.

Put the letters in pairs, written in chronological order. The four affine maps modulo m are

    00: x/4,
    01: (3x+2s)/4,
    10: (3x+s)/4,
    11: (9x+5s)/4.

Denominators are units. Conditional on the odd count K in each pair, its slope is 3^K/4; when K=1 the two orders have equal probability and intercept difference s/4. These order coins are independent given the counts. For endpoint character v, process pairs backwards. If the current character frequency is r, let q=r/4 mod m. The mixed pair contributes attenuation |cos(pi q/m)|, while the pure pairs contribute modulus one. The next q is 3^K q/4 mod m. Given the full count word, source phase and all slopes are fixed: taking the modulus after averaging the order coins is exactly the product of these attenuation factors (independent signs do not change it).

Call q large if its centered representative has |q|>=m/14. Every L consecutive nonzero frequencies contain a large mark, **regardless of the counts**. Indeed if all L were small, each transition has

    4 q_next = 3^K q  (mod m),  0<=K<=2.

Both centered representatives are small, so the integer difference has absolute value <(4+9)m/14<m and must be zero. Composing L-1 exact integer equalities forces 4^(L-1) to divide q_first, since 3^K is odd. But 4^(L-1)>=m and 0<|q_first|<m. Contradiction. Nonzero frequencies stay nonzero because the multipliers are units.

Under iid-p letters the counts are independent Bin(2,p). In a backwards block of L pairs the first large q is a stopping index determined before reading its own K. Thus K=1 there with probability 2p(1-p), and then the attenuation is at most cos(pi/14). All other factors are at most one. Conditional on the entering frequency/history the expected product is <=rho. Iterating across full L-blocks bounds the expectation of the full product by rho^floor(B/L). Triangle inequality gives the unconditioned Fourier estimate.

For fixed J=j we may discard the indicator of J=j after taking absolute values conditional on the count word, because the attenuation product is nonnegative. At p=j/(2B), j is a binomial mode, hence P(J=j)>=1/(2B+1). Division by this probability proves the displayed conditional estimate; Parseval and Cauchy-Schwarz give TV. All proofs apply to both signs because only the absolute cosine occurs.

## Consequences and limitations

* Conditional on total odd count, the slope alpha=3^j/4^B is fixed. Hence the theorem says the *additive carry* beta mixes, uniformly in the source residue. If alpha=1 mod m (including a marked prime-power clock coincidence), the fraction of words giving a full affine identity mod m is 1/m up to the same TV error. This does not assert any of those words recur on an actual orbit.
* For a source ensemble with uniform a mod m, the pair (source,endpoint) conditioned on J=j is within the same TV bound of independent uniform residues, although each individual fixed word lies on an affine graph. This is a genuine difference between total-clock and fully named-word conditioning.
* For the original positive integers the required ensemble is a complete CRT cylinder of exponential length in B (or complete periods in a longer sample). No all-source stopping-time estimate or deterministic prefix selection follows. In particular an actual counterexample orbit may select very rare words; the estimate gives no lower bound on its realized frequencies.
* At j=0 or 2B there is one word and zero carry entropy. The interior-count hypothesis is essential.

## Finite replay

Independent direct signed integer iteration on all sources in the complete CRT period versus unconstrained affine-letter evaluation: all conditional endpoint count entries agree (190,560 entries; m odd coprime to 3, 5<=m<=31, both signs, B=1..4, every source residue). The following additional integer check verifies the escape lemma on all nonzero frequencies for m<=151 (14,728 residue/round entries).

```javascript
let checks=0, escape=0;
for(let m=5;m<=151;m+=2){if(m%3===0)continue;
 let iv=1;while(4*iv%m!==1)iv++;
 const L=Math.ceil(Math.log(m)/Math.log(4))+1,
 small=x=>14*Math.min(x,m-x)<m;
 let reachable=Array.from({length:m},(_,x)=>x!==0&&small(x));
 for(let t=1;t<L;t++){
  reachable=reachable.map((v,x)=>v&&[1,3,9].some(k=>reachable[k*iv*x%m]));
  escape+=m-1;
 }
 if(reachable.some(Boolean))throw Error("escape "+m);
}
for(let m=5;m<=31;m+=2){if(m%3===0)continue;let inv=(m+1)/2;
 for(let s of [-1,1])for(let B=1;B<=4;B++){
  let n=2*B,cap=2**n;
  for(let a=0;a<m;a++){
   let direct=Array.from({length:n+1},()=>Array(m).fill(0)),ind=direct.map(row=>row.slice());
   for(let k=0;k<cap;k++){
    let x=a+m*k;if(x===0)x=m*cap;let j=0;
    for(let i=0;i<n;i++){if(x%2){x=(3*x+s)/2;j++}else x/=2}
    direct[j][x%m]++;let y=a,q=0;
    for(let i=0;i<n;i++){if((k>>i)&1){y=((3*y+s)*inv%m+m)%m;q++}
      else y=y*inv%m}
    ind[q][y]++;
   }
   for(let i=0;i<=n;i++)for(let y=0;y<m;y++){
    if(direct[i][y]!==ind[i][y])throw Error("CRT");checks++;
   }
  }
 }
}
console.log({checks,escape});
```

AI-assisted mathematical research; explicit proof above is the all-modulus argument, finite checks are supplementary.
