# 49a collision buckets and a sharp-order two-set mixing lower bound

This improves Shannon's [114a and O(Q log Q) diagonal-argument combinatorics](https://github.com/eliottcassidy2000/each-problem/commit/091de1353cc6fff99e2df4de7ded7170417bc4bb), for the same finite source interfaces from constantterm/gln. We do not modify external source or independently validate its global abc argument. The improvement can compress named Collatz suspect banks only after the actual suspects are certified.

## 1. The exact 49a bucket bound

Let N<=2^i a and make i+4 independent random hashes of the input set to B=49a buckets. For any subset of t<=a inputs write ρ=t/a. We claim
    P_bad <= 2^(-t) ρ^(t/4),
where bad means more than half the inputs belong to non-singleton collision fibers. Shannon's same union bound then gives probability of any bad subset for all i+4 maps at most 3/13<1, so a deterministic bank exists.

New witness: partition each collision fiber into pairs and, if odd, one triple. Choose these disjoint groups until their total size s first exceeds t/2. Thus t/2<s<=t/2+3. Write p pairs and q triples, s=2p+3q. The number of named group collections is
    (t)_s/(2^p 6^q p! q!),
and the probability all groups collide within themselves is exactly B^(-p-2q); different groups may share buckets, which does not affect this bound.

For t>=16 use the following elementary falling-product estimate. Since log(1-u) is decreasing, its sum over j/t, j=0,...,s-1, is at most t integral from 0 to (s-1)/t. As s>t/2, this is at most -(1-log2)t/2 + log2. So
    (t)_s <= 2 t^s exp(-(1-log2)t/2).
Set z=sqrt(B/(2t))=sqrt(49/(2ρ))>1. Tilt each term by z^s and pull out z^(-t/2). The remaining exponential sum over the stated three-integer window for s is exactly exp(λ+μ) times P(t/2<2X+3Y<=t/2+3), with independent Poisson X,Y of means
    λ=t² z²/(2B)=t/4,
    μ=t³ z³/(6 B²)=t sqrt(ρ)/(84 sqrt(2)).
These Poisson variables are only a tool for summing the finite group witness, not a random model for Collatz.
For fixed Y the window contains at most two possible values of X. Since λ>=4, the modal point mass of Poisson(λ) is <=1/sqrt(2π floor(λ))<=1/sqrt(8π)<1/5 by the usual Stirling lower bound. Thus the window probability is <2/5. Combining the prefactor 2 with this gives a factor below one. The remaining bound is
    P_bad <= ρ^(t/4) [ (2/49)^(1/4) exp(log2/2−1/4+1/(84 sqrt2)) ]^t.
Its base is <1/2: after taking fourth powers the required inequality is exp(1−1/(21sqrt2))>128/49. It follows from 21sqrt2>29 and the first five terms of exp(28/29), which sum to more than 128/49 (rational check). This proves the claimed bound for t>=16.

For t<=15 do a short exact group-count check: B=49t/ρ and each p+2q>=s/2>t/4, so divide out ρ^(t/4) and put B=49t in the remaining bound. The integer replay verifies the claimed inequality:
```js
let f=[1n];for(let i=1;i<=15;i++)f[i]=f[i-1]*BigInt(i);
for(let t=1;t<=15;t++){
 let B=49n*BigInt(t),num=0n,den=B**BigInt(t);
 for(let p=0;2*p<=t;p++)for(let q=0;2*p+3*q<=t;q++){
  let s=2*p+3*q;if(2*s<=t||2*s>t+6)continue;
  let c=f[t]/(f[t-s]*2n**BigInt(p)*6n**BigInt(q)*f[p]*f[q]);
  num+=c*B**BigInt(t-p-2*q);
 }
 if(num*2n**BigInt(t)>=den)throw Error(t);
}
```
Finally union over subsets and i+4 maps exactly as in the earlier proof:
    Σ_t binom(N,t) [2^(-t)ρ^(t/4)]^(i+4)
       <= Σ_t [(3/16)ρ^(i/4)]^t <=3/13.
So the rigorous bucket count is 49a instead of 114a, same rounds and named disappearance slots. The numeral 49 is from an actual combinatorial inequality, not the heptagon's geometry. We do not assert optimality.

## 2. The permutation bank needs order Q log Q

Same interface as Shannon: for fixed Q>1, N points, t=floor(N/Q)+1, want a family D permutations such that all pairs of t-sets A,B have at least one pi(A) meeting B. A necessary inequality whenever D<=N-t is
    N (N-t)_D/(N)_D < t.
Indeed for target point v set P_v={pi^{-1}(v):pi in family}, size <=D. Uniform t-set A misses P_v with probability (N-t)_(|P_v|)/(N)_(|P_v|), which is at least the ratio at D. Hence the average number of uncovered targets is >=N times that ratio. If it is >=t, some A leaves t targets forming a forbidden B. In particular, as N->infinity at fixed Q, any D independent of N that succeeds for all N must obey
    D>= log Q / [-log(1−1/Q)].
The right side is asymptotic to Q log Q as Q grows. Paired with the earlier D<=ceil(2 Q(1+log Q)), this proves sharp asymptotic order and brackets the leading constant between one and two. This lower bound uses actual cardinalities without independence of the target uncovered events. A bank's efficient construction remains separate.

The corresponding lesson for the marked Collatz first-birth project is that even generic mixing of supplied large suspect sets inherently incurs a logarithmic factor. Stronger physical structure is needed to avoid it; no global join is certified by abstract mixing.

