# The four-edit prime-wheel reset threshold is asymptotic to one quarter of a period

Let L₄(p) be the least ramp length that connects every pair of states modulo an odd prime p at every clock phase by at most four sign flips against all-minus. Then, as p tends to infinity through the primes,

    (p + sqrt(2p))/4 + O(1) ≤ L₄(p) ≤ p/4 + O(p^(2/3) (log p)^(4/3)).

In particular the optimal constant is **1/4**, not 1. The upper bound can use exactly four distinct phases. This sharpens the [full-period four-sign reset](https://github.com/eliottcassidy2000/each-problem/blob/798182b4386329ce31d676a7c78a1dc8d8a11ec3/gilbreath/odd-wheel-one-period-four-sign-reset.md) and the [edit/length lower tradeoff](https://github.com/eliottcassidy2000/math/blob/f552b8238d01432275d2d2edaa0129710583d393/research/gilbreath-wheel-shortest-reset-and-edit-tradeoff.md). It does not apply to arbitrary composite wheels without a separate short-interval analysis, nor does it price intermediate labels.

## A square-root term in the lower bound

At phase zero, writing T=4L−6, the first ordinary sum of up to four distinct positive phases in [1,L] is between 0 and T. If T<p−1 it misses some first residues. If p−1≤T≤2p−2, take the first residue represented by s=T−p+1. Its only possible ordinary sum is s. The square-sum is between s and s² and has parity s; providing every second residue therefore requires 1+s(s−1)/2≥p. Thus T≥p−1+sqrt(2p)+O(1). If T≥2p−1 this inequality is already automatic for large p.

## Counting four distinct phases in any long interval

Fix an interval I of length L≤p in F_p and any targets (S,Q). Let M(S) count ordered quadruples in I with sum S, and N(S,Q) those with sum S and square-sum Q. We first prove the uniform estimate

    |N(S,Q)−M(S)/p| ≤ 2p (2+log p)^4.

Use the normalized Fourier coefficients of 1_I. Their l¹ norm is at most 2+log p: the coefficient at frequency 0 is at most 1, and the two signed coefficients of frequency h (1≤h≤(p−1)/2) have absolute value at most 1/(2h) by the geometric series and the sine bound. Expand the four interval indicators. For any resulting linear character on the sum-S hyperplane, subtracting the M(S)/p term leaves the nonzero square-sum frequencies.

That hyperplane has dimension three, and the restriction of the square-sum quadratic form to its tangent is nondegenerate: the all-ones normal has squared length 4, a unit. For square-sum frequency u≠0, completion of squares therefore gives a factor of absolute value p^(3/2), times χ(u) and an exponential of the form e_p(Au+B/u+C), where χ is the quadratic character. Before taking absolute values, sum over u and divide by p. The [Salié evaluation](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/263E90590AE38FB006C54AA6C71DD919/S0008414X00005083a.pdf/on_the_distribution_of_the_sequence_n2_mod_1.pdf) bounds this u sum by 2sqrt(p). Here is a quick verification: for B≠0 it equals Gχ(B) times Σ_(v²=4AB)e_p(v), where G is the quadratic Gauss sum. Fourier-transform both sides in A; at t≠0 the transform of either side is pχ(t)e_p(B/t) (complete the square on the proposed right side), and both transforms vanish at t=0. For B=0 the sum is just a Gauss sum or zero. This gives error at most 2p per linear character. The four l¹ norms give the stated estimate.

Now lift I to a consecutive interval of integers. There is a representative s of S within p/2 of four times its real midpoint. Thus s/4 is at least δ=(L−1−p/4)/2 from each endpoint of the interval. Choose each of the first three integers within δ/4 of s/4 and set the fourth to make the total s. Its distance from s/4 is at most 3δ/4, so all four are inside and M(S) is at least a constant times δ³ for δ large.

Finally, quadruples with any repeated coordinate do not obstruct this estimate. On each of the six collision planes in the sum-S hyperplane, the square equation is a nonzero quadratic in two variables and has at most 2p solutions. Its quadratic part cannot vanish identically because a nondegenerate ternary form cannot have a two-dimensional totally isotropic subspace. Thus at most 12p of the counted solutions have a repetition. If L=p/4+C p^(2/3)(2+log p)^(4/3) with a sufficiently large constant C, the lower term M(S)/p dominates both the Fourier error and those collisions. For sufficiently large p this interval has length below p. The resulting four distinct values are four physically different clock positions at any initial phase.

## Finite check for the exact-four variant

For exactly four phases, translating the interval by a sends (S,Q) to (S+4a,Q+2aS+4a²), an invertible transformation. Hence a single start-phase table is exact for universal coverage in this variant. For p=47,101,173,251,401 the exact lengths are 26,44,67,89,135, respectively; these are not asserted as the exact minima for the at-most-four variant.

```js
function exact4(p){const P=Array.from({length:5},()=>new Uint8Array(p*p)),U=[1,0,0,0,0];P[0][0]=1;
for(let h=1;h<=p;h++){const z=h%p,w=z*z%p;
for(let k=Math.min(h,4);k>0;k--)for(let s=0;s<p;s++){let t=w,b=((s+z)%p)*p,a=s*p;for(let u=0;u<p;u++){if(P[k-1][a+u]&&!P[k][b+t]){P[k][b+t]=1;U[k]++;}t++;if(t===p)t=0;}}
if(U[4]===p*p)return h;}
return null;}
const p=[47,101,173,251,401];
if(String(p.map(exact4))!=="26,44,67,89,135")throw Error("four-edit frontier");
```

These are modular state controls; no constraint on composite intermediate labels was imposed.
