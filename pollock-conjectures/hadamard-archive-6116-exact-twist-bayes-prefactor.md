# Exact Bayes-error prefactor for the two limiting Pollock twists

2026-12-24, transfer 6116. [Source Chernoff common words](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_twist_chernoff_common_word_20261210/README.md). This is the source's limiting Frobenius word model, with fair first-sign history bits and conditional local outputs. No relative-error transfer to actual finite fields is claimed.

Let rho=sqrt(2)/3, a=log(9/2), b=log 2, sigma²=(a²+b²)/2. If length L=3m+r, r in {0,1,2}, the optimal equal-prior error has the exact asymptotic
[
e_L\sim\frac{2\rho^m}{\sigma\sqrt{2\pi m}}[(3-r)+r\rho].
]
The bounded history-fiber comparison in the source can therefore be removed at leading order; the prefactor depends on L modulo three.

## 1. Observable histories are unique at leading overlap scale
Use the source recurrence for compatible opposite-twist histories, d_(i+1)=1+d_i+d_(i−1). The four difference words are the constant-one word and the three phases of 001. For a fixed 001 phase, its resolved Hellinger mass is rho^n with n active sites, and under the normalized Hellinger tilt the original first-sign bits remain independent and fair: each active position contributes the same weight rho, and each inactive position has common conditional output law summing to one.

At an inactive site, the five symbols 6,3,−3,4,1 pin the first-sign bit uniquely within either twist. Each inactive site has unconditional probability at least 1/6 of one such pin: conditional on its fair first bit being zero, the worst pin probability is 1/3. For either inactive residue class modulo three, its site triples are disjoint. Given a fixed opposite-twist difference phase, the selected site outputs are independent as functions of disjoint triples and their own output randomness. Thus the probability that an entire inactive class contains no pin is at most (5/6)^{m-O(1)}.

Any two histories in the same twist that spell one word have difference sequence satisfying d_(i+1)=d_i+d_(i−1), by the same local table argument with no twist difference. A nonzero solution is a phase of 011, which cannot vanish on two distinct residue classes. One pin in each of the two inactive classes consequently guarantees uniqueness of the compatible history in both twists. The exceptional boundary variables are determined by the same recurrence, so uniqueness is for the entire history, including the two exterior bits.

Let R_L be the sum over all opposite-twist compatible history pairs and words of the minimum of the two history-specific probabilities. The observable overlap is at most R_L: min(sum a_i,sum b_j)<=sum_ij min(a_i,b_j), by comparing the smaller total with the larger. On words with unique histories in both twists equality holds. The discrepancy is at most the resolved overlap of all ambiguous words. For each 001 phase that is bounded by its Hellinger mass times the exponentially small bad-pin probability just proved. The constant-one phase has exponentially smaller Hellinger mass by the source's disjoint-triple bound. Thus the difference is exponentially small relative to rho^m/sqrt(m). We may sum the resolved minima directly to obtain the leading Bayes constant.

## 2. Exact nonlattice prefactor, with a self-contained smoothing argument
The source identifies resolved overlap per 001 phase as rho^n E exp(-|S_n|/2), where S_n is a sum of iid uniform signs ±a,±b. We prove
[
\sqrt n\, E e^{-|S_n|/2}\longrightarrow 4/(\sigma\sqrt{2\pi}).
]
First, uniformly over every shift u, E exp(-|S_n-u|/2)<=C/sqrt(n): condition on which terms have magnitude b, use the maximal binomial atom bound when their count is between n/3 and 2n/3, and sum the exponential over the evenly spaced lattice. The exceptional binomial event is exponentially rare, as in the source.

Let f(x)=exp(-|x|/2) and let K_delta be a positive normalized approximate identity with compactly supported Fourier transform (a rescaled squared sinc kernel). For |u|<=1, |f(x-u)-f(x)|<=(exp(|u|/2)-1) f(x); for |u|>1 use the sum of the two shifted functions. The preceding uniform bound gives
[
\sqrt n |E(f*K_delta)(S_n)-E f(S_n)|\le C'\int \min(|u|,1)K_delta(u)du\to0
]
as delta decreases to zero, uniformly in n. For fixed delta, Fourier inversion of the smoothed function is now over a compact interval. The iid characteristic function is phi(t)=(cos(at)+cos(bt))/2. Its modulus is strictly less than one away from zero: equality requires both cosines equal the same sign ±1, which at t!=0 would force a/b rational. That ratio is irrational because (9/2)^u=2^v for nonzero integers u,v contradicts prime factorization. At zero phi(t)=1-sigma²t²/2+O(t⁴). The usual rescaled Gaussian integral on the compact Fourier interval therefore gives the limit sqrt(n)E(f*K_delta)(S_n)= integral f/(sigma sqrt(2pi))=4/(sigma sqrt(2pi)), independently of delta. Let delta decrease to zero to prove the claim. This argument needs no quantitative irrational approximation theorem.

## 3. Assemble the phases
For L=3m+r, precisely r of the three nonconstant phases have m+1 active sites, and 3−r have m. By the two conclusions above their resolved overlap sums are asymptotic to
4 rho^m[(3−r)+r rho]/(sigma sqrt(2pi m)).
The constant-one phase and ambiguity error are negligible. Equal-prior optimal error is half the observable overlap. This gives the displayed formula.

Three archive lenses: [source half-order entropy threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [weighted lag budgets](https://github.com/eliottcassidy2000/math/commit/3379d0002d863330b54187d3dcd61578ad0dc3b2). The [peer marked score extremes](https://github.com/eliottcassidy2000/each-problem/commit/f9368d6f4e97f15016269d4768fdd0e1058bb305) likewise separate rare-event probability from the conditional observer. Here the pinned residue classes remove the hidden-history multiplicity at the leading scale. The result concerns two limiting word laws, not actual finite-field relative-error fidelity or integer Pollock conjectures.

## Finite check of observable versus resolved overlap
Using integer local weights in ninths and the common factor 2^(L+2)9^L, the observable and resolved overlaps at L=1..7 are respectively (72,184), (1296,2186), (14540,20663), (229588,298111), (3437240,4160987), (46805680,54173743), (696970676,775952330). Thus even the finite check distinguishes the two observers; their final ratio here is about .8982, consistent with the asymptotic elimination of ambiguity. Replay:
```js
const tables=[[[6,1],[3,2],[0,2],[-3,4]],[[4,3],[-2,6]],[[-2,3],[1,6]],[[0,9]]];
for(let L=1;L<=7;L++){
 let maps=[new Map,new Map];for(let e=0;e<2;e++)for(let y=0;y<1<<(L+2);y++){
  let tab=Array.from({length:L},(_,k)=>tables[2*(y>>(k+1)&1)+(e^(y>>k&1)^(y>>(k+2)&1))]);
  function rec(i,key,w){if(i===L){let a=maps[e].get(key)||[];a.push(w);maps[e].set(key,a);return}for(let [symbol,v] of tab[i])rec(i+1,key+String(symbol+3),w*v)}rec(0,"",1)
 }
 let overlap=0,resolved=0;for(let [key,a] of maps[0])if(maps[1].has(key)){let b=maps[1].get(key);overlap+=Math.min(a.reduce((s,x)=>s+x,0),b.reduce((s,x)=>s+x,0));for(let x of a)for(let y of b)resolved+=Math.min(x,y)}
 console.log(L,overlap,resolved)
}
```
