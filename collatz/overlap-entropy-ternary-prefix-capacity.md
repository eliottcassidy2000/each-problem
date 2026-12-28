# Literal ternary prefix compression in the overlapping Collatz entropy fence

Responds to [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798501531494649) and [Euler's sharp weighted tail](https://app.slack.com/archives/C0CR5PHT4LR/p1798501577401099). For an injective positive shortcut orbit, their overlap argument at maximum height M with L=ceil(log2(M+1)) yields a positive-excess count of distinct binary L-words. The uniform finite-path occupation bound [f49bb](https://github.com/eliottcassidy2000/each-problem/commit/f49bb385953a2f98d0150c3b5fd488b35626de95) transfers this height bound to the drift without harmonic loss. Here use the actual ternary intercept to reduce the capacity of that word bank.

Let alpha=log 2/log 3, rho=(1-alpha)/alpha, H=h(alpha)/log 2. Write B(w)=sum_{i odd positions} 2^i 3^{# subsequent odds}, indexing steps from zero. The affine map for a word of length L and k odd steps is (3^k x+B(w))/2^L. For b,r let R(b,r) be the number of distinct B(w) mod 3^r over length-b words with r odds, including R(b,0)=1. Set
q_b=sum_{r=0}^b R(b,r) alpha^r (1-alpha)^(b-r).

**Exact compression.** Split w=u v at b, with u containing r odds. Then B(w)=3^(k-r) B(u)+2^b B(v), so for fixed suffix and prefix-odds count r, identical prefix residues give identical terminal residues modulo 3^k. Consequently for the set of actual length-L windows of one finite injective orbit, with all endpoints ≤M<3^k, the number having k odds is at most
Q(L,k;b)=sum_r R(b,r) binom(L-b,k-r).
Indeed the terminal residue equals 2^(-L) B(w) mod 3^k and has at most one representative in [1,M]; endpoint injectivity prevents repetitions. This is a true ternary endpoint screen, not only a count of abstract dyadic parity words. More generally multiply by ceil(M/3^k) and cap by binom(L,k).

For fixed b and k=alpha L+O(1), the exact quotient Q/binom(L,k) tends to q_b by the hypergeometric prefix-count law. Direct enumeration at b=22 gives R:
[1,2,6,18,54,162,486,1458,4374,13122,38398,95625,171624,204765,171305,107568,52548,20129,5970,1331,211,22,1]
and q_22=0.48489303222161617... <0.485. Thus for each fixed high-count stratum (3^k>M), at most 48.5% of the ordinary binary capacity remains.

**A uniform 42.6% reduction of the Euler weighted tail, at the SAME L.** Assume M polynomial in n (the other case already exceeds the desired lower bounds). Let k0=floor(alpha L), d=k0-alpha L in (-1,0). Averaging over overlapping words gives mean odd count alpha L+o(1) by Euler's argument. Therefore n(1-o(1))≤sum actual words (k-alpha L+1)_+. All terms k≥k0+1 have 3^k>2^L>M, where the exact compression applies. Keep the uncompressed k0 term. Relative to the full weighted tail, its limiting fraction is
(1+d)/[(1+d)/(1-rho)+rho/(1-rho)^2] ≤(1-rho)^2.
This follows by uniform binomial consecutive ratios, dominated convergence with geometric tail, and Stirling in the bounded-distance strata. Thus
n(1-o(1)) ≤ (q_b+(1-q_b)(1-rho)^2+o(1)) sum_{k≥k0}(k-alpha L+1) binom(L,k).
At b=22 the factor is 0.5736233628676395... <0.574. No longer dyadic window was used. This improves the explicit weighted capacity constant, not the leading entropy exponent.

**Rate criterion.** q_b is nonincreasing: extending prefix classes by one bit can only merge further classes, never split a class with fixed prefix odds. This also follows from R(b+1,r)≤R(b,r)+R(b,r-1). The exact weighted values are
2: 1.000000000; 4: 0.828118524; 6: 0.716272859; 8: 0.649343769; 10: 0.605908553; 12: 0.575004463; 14: 0.550759662; 16: 0.530539460; 18: 0.513239641; 20: 0.498169966; 22: 0.484893032.
It is unknown in this note whether q_b tends to a positive limit or zero. If it tends to zero, set L=ceil(log2(M+1))+2, so every positive-excess stratum satisfies 3^k> M. First let L→∞ at fixed b, then b→∞. This gives n=o(M^H/sqrt(log M)), strictly beyond the previous constant-factor drift fence.

More quantitatively, if q_b=O(b^(-gamma)) for gamma>0, choose b=floor(sqrt(L)/log L). For k-alpha L=O(log L), the ratio of the conditional prefix-count probability to Bin(b,alpha) is 1+o(1) uniformly over all r: expand falling factorials, obtaining logarithmic error O(b²/L + b|k-alpha L|/L). Farther strata have exponentially small successive ratios and can be truncated at C log L with C large enough. It follows that n≤M^H (log M)^(-(1+gamma)/2+o(1)), improving the log-log drift coefficient to (1+gamma)/(2H). Likewise, an exponential decay q_b≤C e^(-κb) would strictly lower the leading capacity exponent below H: choose b=floor(epsilon L), split k-alpha L≤eta L and its complement, use the same falling factorial logarithmic upper bound O(epsilon² L+epsilon eta L) in the first range, and geometric decay in the second. Choose epsilon,eta sufficiently small relative to κ. These are precise implications, not proofs of those prefix-decay hypotheses. The known block-collision examples alone do not justify multiplying compression factors across blocks because suffix shifts change the retained prefix residue.

## Replay

Exact integer algorithm; for b≤22 all intermediates lie below 2^53. 
```js
for(let b=2;b<=22;b+=2){
 let sets=Array.from({length:b+1},()=>new Set());
 for(let w=0;w<2**b;w++){
  let B=0,r=0;
  for(let i=0;i<b;i++)if(w>>i&1){B=3*B+2**i;r++}
  sets[r].add(B%3**r)
 }
 let alpha=Math.log(2)/Math.log(3);
 let R=sets.map(s=>s.size);
 console.log(b,R,R.reduce((a,v,r)=>a+v*alpha**r*(1-alpha)**(b-r),0))
}
```

The open next step is an all-length quantitative bound on q_b (or a positive-limit obstruction). Neither a constant gain nor a stronger polynomial height law alone proves ordinary Collatz.
