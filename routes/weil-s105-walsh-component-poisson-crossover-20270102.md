# S105: the exact Walsh component law, real-rootedness, and square-root crossover

AI-assisted mathematics. Read S105 [session log and both receipts](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e), actual [master script](https://github.com/eliottcassidy2000/math/blob/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0/04-computation/fourier_master_formula.py) and output, and full [n6 level-four verifier](https://github.com/eliottcassidy2000/math/blob/4539b91afceeb510ec5cbebbabf28f27f8cf8332/04-computation/e4_n6_verify.py) and output. The archived n7 output is empty; the actual master output stops at undefined combinations (the retrieved later file has an import). The source's correct finite level-four magnitudes coexist with a wrong degree-sequence interpretation: even path supports on five vertices are P5, with degrees (1,1,2,2,2), not a degree-three hub. This follows directly from a single permutation's path-forest expansion, and the actual n6 examples show the correct degrees.

## All even levels, both multiplicity and magnitude

For a uniform labeled n-tournament let h=H/EH. The nonzero Walsh supports in degree 2j are exactly disjoint unions of c nonempty even-length paths, 1<=c<=min(j,n−2j). Adjacent conditions force every support to lie in an undirected Hamilton path; for any odd-length component, its reversal negates and cancels the contribution. For all even lengths reversal preserves the product sign. Contracting the c paths leaves n−2j freely orderable units, so the absolute normalized coefficient is 2^c/(n)_(2j), where (n)_k is a falling factorial. The support count is (n)_(2j+c) binom(j−1,c−1)/(2^c c!). In particular at j=2, the connected P5 and disjoint two wedges have component energies in ratio 1:(n−5), exactly equal only at n=6. The unnormalized magnitudes are (n−4)!/2^(n−2) and twice that respectively, and the counts are (n)_5/2 and (n)_6/8.

## Real-rooted energy distribution

Condition on a fixed nonconstant Walsh degree 2j and choose a support with probability proportional to its squared coefficient. Set M=n−2j. After factoring out the common energy 1/(n)_(2j), the component number C has weights
w_c=2^c binom(j−1,c−1) binom(M,c)
=(c/j) binom(j,c) binom(M,c) 2^c.
Thus its consecutive ratio is exactly w_(c+1)/w_c=2(j−c)(M−c)/(c(c+1)), strictly decreasing. This is a size-biased binomial product, not the raw unweighted support census.

**C−1 is exactly a sum of independent Bernoulli variables.** To see it, set Q(z)=sum_c binom(j,c)binom(M,c)z^c, symmetric in j,M. Assume M>=j by swapping. Leibniz's rule gives
(1/j!) (d/dx)^j [x^M(x−1)^j] = x^M Q((x−1)/x).
The derivative has M−j zeros at zero and j roots strictly in (0,1), by successive Rolle interlacing and the endpoint multiplicities. Hence Q has all its roots real and negative, including multiplicities. The probability generating function of C−1 is proportional to Q'(2z), normalized at z=1 (constant scaling cancels). Its roots are likewise real negative by Rolle. Factor each normalized linear term (a+z)/(a+1) with a>0: it represents a Bernoulli with success 1/(a+1). The equality is exact for every j,M, not a limiting approximation. This also gives the standard independent-Bernoulli concentration bounds for C.

## Critical component defect

Take j<=n/3 and let j/sqrt(n)→sigma in (0,infinity). Put D=j−C, the number of merges relative to the all-wedge support. From the exact ratio,
w_(j−d)/w_(j−d+1)=(j−d)(j−d+1)/(2d(n−3j+d)).
For each fixed d>=1 this tends to sigma²/(2d), and for all d it is bounded by K/d for some fixed K in this scaling. Therefore the weights normalized by w_j converge and their total sum converges by domination by K^d/d!. This proves D⇒Poisson(sigma²/2). In particular the all-wedge share tends to exp(−sigma²/2). It is asymptotically one when j=o(sqrt n), and tends to zero when sqrt n<<j<=n/3 with support j present (use w_(j−1)/w_j). This is a precise square-root crossover inside a Walsh level, not control of the total high-degree deterministic polynomial.

For j/n→alpha∈(0,1/2), the same ratio yields C/n→beta=(1−alpha)−sqrt(1−4alpha+5alpha²). The ratio is bounded away from one on either side of any fixed neighborhood of beta, so summing geometric tails relative to the mode gives exponential concentration. The finite mode is found by the first crossing of 2(j−c)(M−c)≤c(c+1). At j=2 this reproduces the special n6 equal-energy rung exactly. The square-root regime is a different limit from the all-order component ratio.

## Exact integer checks, including the missing n7 variance
```js
function binom(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function fall(n,k){let z=1n;for(let i=0;i<k;i++)z*=BigInt(n-i);return z}
let vchecks=0;for(let n=3;n<=120;n++)for(let j=1;2*j<n;j++){
 let M=n-2*j,C=Math.min(j,M),prev=0n;
 for(let c=1;c<=C;c++){
 let w=(1n<<BigInt(c))*binom(j-1,c-1)*binom(M,c);
 let w2=(1n<<BigInt(c))*binom(j,c)*binom(M,c)*BigInt(c);
 if(w*BigInt(j)!==w2)throw Error("weight");
 if(c>1 && w*BigInt(c*(c-1))!==prev*BigInt(2*(j-c+1)*(M-c+1)))throw Error("ratio");prev=w;vchecks++;
 }
}
for(let n=3;n<=12;n++){
 let D=fall(n,n-1)**2n,num=0n;
 for(let j=1;2*j<n;j++){let den=fall(n,2*j)**2n;
 for(let c=1;c<=Math.min(j,n-2*j);c++)num+=(1n<<BigInt(c))*fall(n,2*j+c)*binom(j-1,c-1)*(D/den)/fall(c,c);}
 let a=num,b=D;while(b)[a,b]=[b,a%b];text({n,var:String(num/a)+"/"+String(D/a)});
}
text({vchecks});
```
48,590 weight/ratio identities; exact relative variances n7=131/504, n8=131/560, n9=1097/5184, n10=3121/16200. These are computed by the proved forest formula; no assertion that the archive's interrupted full n7 enumeration completed. The cyclotomic/cone numerology in the same session identifies valid numerical coincidences but does not imply Hamilton nonrealizability or a geometric proof of a variance identity.