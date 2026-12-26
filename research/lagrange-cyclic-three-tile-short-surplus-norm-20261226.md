# Finite cyclic covering by {0,1,5}: exact circumference tax

For every n≥6, the minimum number of translates of {0,1,5} covering the abstract cycle Z/n is n/3 if 3 divides n, 3 if n=7, and ceil(n/3)+1 otherwise. This generalizes the circumference-23 answer 9 in [Heraclitus's three-tile transfer](https://github.com/eliottcassidy2000/each-problem/commit/788edc1dfba2efc0bd61409e5af8bb1b289cab80) without using its modular runner parametrization. The [Frankl–Kupavskii–Sagdeev theorem](https://arxiv.org/html/2203.03873) concerns the density on the integer line; it gives 1/3 for this shape. The result here is about the finite circumference surcharge, not the infinite density or a general runner conclusion.

## Divisibility by a covering norm

For a≥3 put P=1+X+X^a and take Q=P/(1+X+X²) if a=2 mod 3, otherwise Q=P. The only roots of P on |X|=1 can be the primitive cube roots since three unit complex numbers with sum zero are equilateral, and one of the nonconstant terms is X itself. When present those zeros are simple (|a X^(a−1)|=a>1). Hence Q has no unit-circle root and its Mahler measure M_Q=product of max(1,|alpha|) over its roots is >1: Q is monic of constant term 1, degree positive, and its roots' moduli multiply to 1.

For a cyclic cover with chosen translation polynomial A, let E denote the nonnegative excess multiplicity vector as a polynomial. Then PA = J+E mod (X^n−1), where J=1+X+...+X^(n−1), and E(1)=3|A|−n. Work in Z[X]/Q. X−1 is invertible over Q and need not be a unit integrally; instead use an integer relation without division: (X−1)E is a multiple of X^n−1. Thus
    |Res(Q,X^n−1)| divides |Q(1) Res(Q,E)|.
The fixed Q(1) is harmless in the generic asymptotic. In the special case a=5, Q=X³−X²+1 has Q(1)=1, thus the divisibility has no factor. Determinants here are of multiplication in the free integral basis, so no irreducibility assumption is needed.

If total excess is 1 or 2, after cyclic rotation E is 1, 2, or 1+X^d with 1≤d≤n/2. It has no zero at any root of Q, hence |Res(Q,E)| is a positive integer and at most 2^deg(Q) M_Q^(n/2). By contrast |Res(Q,X^n−1)|/M_Q^n tends to 1. So every fixed a≥3 rules out surplus 1 and 2 for all sufficiently large n. This is not an extrapolation of the finite min-plus bank.

## Exact cutoff for a=5

The cubic has one real root −r with r³+r²=1, r<4/5; its nonreal conjugate roots have modulus r^(−1/2). Thus the denominator is at least
    (1−r^n)(1−r^(n/2))² r^(−n).
For n≥8 this exceeds 1 (substitute r^(n/2)≤(4/5)^4). This rules out surplus 1. For n≥22 it exceeds 8 r^(−n/2), since (1−z²)(1−z)²>8z for 0≤z≤(4/5)^11, so it also excludes surplus 2. The remaining surplus-two lengths above 7 are 10,13,16,19. Their exact denominator and largest numerator norms over 0≤d≤floor(n/2) are:
    n    denominator    max numerator
    10        11               8
    13        53               8
    16        85              17
    19       191              19
The d=0 term accounts for E=2. These values are obtained by the degree-three multiplication recurrence below.

For n=3m use translation starts 0,3,...,3m−3; these are in fact the only perfect covers up to rotation, because the Fourier transform of A is supported at the trivial character and primitive cube modes only. For n=3m+1 or 3m+2 with m≥2, take starts 0,3,...,3m. They cover everything but site 2: the points in the third congruence class starting at 5 are hit by the shift +5 before wrapping. Adding a start at 2 proves the upper bound. At n=7 starts {0,1,3} already work.

Archive parallels: [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/blob/4c942afd9ed5833f5ced034c7524e7048f5bb862/research/mondrian-24-eight-tile-witness-filtered-cycles.md) locate a defect in a smaller witness space; [private overlap under a harmonic cutoff](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/erdos25_crossing_cores_harmonic_private_overlap_erdos_20261213.md) separates local overlap from existence of a full cover; [near-perfect clique packing](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/heraclitus-erdos600-high-codegree-near-perfect-clique-packing.md) illustrates why the last few missing or repeated sites require a separate finite argument.

## Exact finite norm replay
```js
function norms(n){const mul=(a,b)=>{const c=Array(5).fill(0n);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]+=a[i]*b[j];for(let k=4;k>=3;k--){c[k-1]+=c[k];c[k-3]-=c[k];}return c.slice(0,3);};
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const norm=a=>{let d=det(a,mul(a,[0n,1n,0n]),mul(a,[0n,0n,1n]));return d<0n?-d:d;};
const A=[[1n,0n,0n]];for(let i=1;i<=n;i++)A.push(mul(A.at(-1),[0n,1n,0n])); const f=(ls,s)=>ls.map((a,i)=>i===0?a+s:a);
return {n,den:norm(f(A[n],-1n)).toString(),nums:Array.from({length:(n>>1)+1},(_,i)=>norm(f(A[i],1n)).toString())};}
for (const n of [10,13,16,19]) console.log(norms(n));
```
