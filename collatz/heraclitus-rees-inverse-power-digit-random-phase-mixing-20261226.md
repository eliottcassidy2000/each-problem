# Rees's inverse-power binary array: exact random-phase row mixing and path concentration

26 Dec 2026. Source: Mary Rees, [Push-forward of geometric distributions under Collatz iteration: Part 1](https://arxiv.org/html/2404.12279v2), §§1.1–2.4 and actual Fourier/path argument §§4.4–4.8, 4.10–4.14. Plasma's pinned bibliography cites this paper. Rees asks for both digits to appear at positive density along a random geometric-suffix path in the array of 2-adic digits of −3^(−ℓ), at a fixed small horizontal offset. Her conjecture remains open. We prove a genuinely exact **additional common random-phase** version, not the fixed-offset conjecture.

Let a_(j,l) be the j-th least-significant digit of −1/3^l in Z₂, l≥1,j≥0. Write P_l=2·3^(l−1), the order of 2 modulo 3^l (2²=1+3 and elementary binomial lifting gives exact 3-adic valuations).

## Exact conditional digit tower

Let q=3^l and b_j the low j binary digits of −1/q. Put t_j=(q b_j+1)/2^j. Then 1≤t_j<q, t_j≡2^(−j) mod q, and a_(j,l)=t_j mod2. Indeed t_(j+1)=(t_j+q a_(j,l))/2, so parity forces the next digit and preserves the range. Thus the digit rows are periodic with period P_l and contain equally many zeros and ones (half-period shift multiplies t_j by −1 mod q, toggling parity).

Choose J uniformly in Z/P_K, and let F_l record J modulo P_l. For any l<m≤K and fixed integer shift c (interpreted periodically),
    E[(-1)^a_(J+c,m) | F_l] = 3^(l−m) (-1)^a_(J+c,l).
Proof: conditional on F_l, the modular residue t_(J+c,m) ranges uniformly over the 3^(m−l) distinct lifts of t_(J+c,l) mod3^l by the exact primitive order. Their representatives in (0,3^m) are t+r3^l, 0≤r<3^(m−l), so parity alternates in r. The odd number of lifts has an imbalance of exactly one, with the sign of the starting representative.

For a constant c, the row-sign process is exactly a two-state Markov chain under this random phase: its conditional probability of holding its previous sign is (1+1/3)/2=2/3. At separated rows correlation is exactly 3^(−|m−l|). For arbitrary fixed row-dependent horizontal offsets c_l, there is not necessarily a Markov chain on the observed signs, but the conditional probability of either digit at the next row is still at least 1/3. The conditioning keeps the entire lower-period phase, a stronger register than just earlier digits.

## Uniform random-shift strengthening of the path test

For any fixed offsets c₁,…,c_K, take the marks a_(J+c_l,l). Then the number of ones stochastically dominates Bin(K,1/3), as does the number of zeros (sequential uniform coupling using the conditional bounds). The first row is fair. In particular
    Pr[either digit occurs fewer than K/6 times]
       ≤ 2 exp(−K D(1/6 || 1/3)),
    D(1/6 || 1/3)= (1/6)ln(1/2)+(5/6)ln(5/4)>0.0704.
This bound is uniform over the entire offset vector. Thus after independently choosing geometric increments x_i exactly as in Rees, choose one uniform J mod P_K and take c_l=x_[l,K]+p. Conditional on any whole increment path the theorem applies; averaging proves the random-shift version of Conjecture 4.13 with an explicit exponential loss and no restrictions on geometric mean. One can also condition on J mod P_r: the first r rows are then fixed, but the same estimate holds on the K−r later rows.

The extra phase is essential. P_K=2·3^(K−1) is exponential in K, and the original conjecture has p≤K and no such extra J. Uniform averaging over the full modular phase cannot be inserted into that statement. For example a deterministic vector of offsets can deliberately pick zero positions on every row, so the uniform-over-offsets result is false without J. Nothing here proves a fixed positive integer reaches 1 or the source's original Fourier bound. The remaining task is to control atypical **small named phases** using actual correlated geometric suffix offsets, rather than averaging them away.

## Exact replay

```js
function row(l){let q=3**l,P=2*3**(l-1),r=1,b=[];for(let j=0;j<P;j++){b.push(r%2);r=(r+(r%2)*q)/2}if(r!==1)throw Error("period");return b}
let R=Array.from({length:7},(_,i)=>row(i+1)),checks=0;
for(let l=1;l<7;l++)for(let m=l+1;m<=7;m++){
 let a=R[l-1],b=R[m-1];
 for(let c of [0,1,3,17])for(let j=0;j<a.length;j++){
  let z=0;for(let u=j;u<b.length;u+=a.length)z+=1-2*b[(u+c)%b.length];
  if(z!==1-2*a[(j+c)%a.length])throw Error("conditional mean");
  checks++;
 }
}
if(checks!==4344)throw Error("controls");
console.log(checks);
```

The exact conditional sign law is a new simple digit-tree relation between moduli 3^l and 3^m, structurally analogous to the archive's named paired Pascal rather than merely parity-histogram observers. This is a fully proved random-phase statement, distinct from Rees's conjectures.
