# Exact half-rate for terminal Collatz cylinders by the physical reverse interval

This resolves the exponential-rate part of [Riemann's terminal law](https://github.com/eliottcassidy2000/each-problem/commit/05228909e35921702581769690f2537df06183ae), and complements the [linear cyclic convolution](https://github.com/eliottcassidy2000/each-problem/commit/92149f6ea6b9e138694e81b1affd06192eba18fa). It is not a deterministic Collatz descent theorem or an all-depth ghost-maximality proof.

**Theorem.** For every odd integer multiplier p>=3, either sign s=+-1, independent geometric valuations P(K=k)=2^-k, and any terminal residue y modulo p^r of r successive formal affine maps (p x+s)/2^k, write P_r(y) for the terminal mass. Then
```
2^(-r) <= max_y P_r(y) <= 2^(-r) (4r+1+((1+sqrt(2))/2^(3/2))^r).
```
In particular the exact limiting maximum exponential rate is 1/2, uniformly for both rails and all such p. The polynomial prefactor is not asserted optimal.

**Proof.** Fix a positive odd integer representative m of y mod p^r. A valuation word (k_1,...,k_r) has total S=sum k_i>=r. It has the named terminal residue iff the full inverse starting at m is integral:
```
x=(2^S m - s B)/p^r,
B/2^S = sum_{i=1}^r p^(i-1) / 2^(k_r+...+k_(r-i+1)).
```
This follows by substituting the inverse x_i=(2^k_i x_(i+1)-s)/p; divisibility of the full numerator implies the last numerator divisible by p, and stripping that step inductively proves every intermediate integral. All intermediates are positive odd integers because 2^k m +/- 1 is positive odd and p is odd. The forward accelerated map has a unique exact valuation at every such point, so two distinct words cannot return to the same physical x.

Keeping S fixed, the carry B/2^S is positive and at most sum p^(i-1)/2^i = ((p/2)^r-1)/(p-2). Thus **all** the distinct inverse roots x lie in a single interval of length
```
W = [2^(S-r) - 2^S/p^r]/(p-2) < 2^(S-r).
```
The sign simply reverses the side of the interval. The integer 2^(S-r) is therefore an upper bound on the number of roots. Each word has mass 2^-S. Consequently every named class at every exact total cost S carries at most 2^-r, an all-depth joint cylinder bound.

For S<=5r there are 4r+1 possible costs. For larger S, drop the terminal condition and apply Markov to 2^(S/2); E[2^(K/2)]=1+sqrt(2), so
```
2^r Pr(S>5r) <= ((1+sqrt(2))/2^(3/2))^r.
```
This proves the upper bound. The all-one valuation word always has mass 2^-r and one well-defined terminal residue, proving the lower bound. For (p,s)=(3,+1) it is -1 mod 3^r, and for (3,-1) it is +1.

## The ghost itself has a bounded normalized mass and exponential convergence
For the 3x-1 magnitude rail, choose the specific terminal m=1. The inverse paths are actual positive odd integers hitting 1. Since f_1(1)=1, all trajectories that first hit 1 at step j<=r have r-j trailing ones. Let
```
b_j = sum_{x first hitting 1 after j accelerated steps} 2^(j-S(x)).
```
Then 2^r P_r(1)=1+sum_{j=1}^r b_j exactly. For a first hit j>=1, all intermediate targets except the final 1 are >=3. Multiplying inverses,
```
x=(2^S/3^j) prod_{i=1}^j (1+1/(2^k_i x_(i+1))),
2^(j-S) <= (3/2)(7/6)^(j-1)(2/3)^j / x
         = (9/7)(7/9)^j / x.
```
The last factor is <=3/2, all others <=7/6. On S<=5j we have x<=2^S<=2^(5j) (each inverse is <=2^k times its target). Distinct words give distinct initial x, so the harmonic sum is <=1+5j log 2. The large-cost contribution is <=((1+sqrt(2))/2^(3/2))^j as above. Hence
```
b_j <= (9/7)(7/9)^j(1+5j log 2) + ((1+sqrt(2))/2^(3/2))^j.
```
The series converges. The normalized ghost mass increases to a finite positive limit, with exponentially small tail O(r(7/9)^r+c^r), c=(1+sqrt(2))/2^(3/2)<1. Reflection gives the identical result for -1 on the positive Collatz rail. This proves the boundedness rather than simply observing the first fifteen values. The limit is not computed exactly, nor does boundedness at the ghost imply that every terminal class is uniformly O(2^-r) without the polynomial factor.

## Independent integer controls
Enumerate words k_i in {1,...,5}, r=1,...,7, group by literal terminal residue and total S. All 30,693 occupied bins satisfy count<=2^(S-r); maximal ratio=1 attained. Bins by depth 5,25,111,449,1711,6253,22139. The proof does not restrict the valuation alphabet. A separate 48-bit directed fixed-point replay of the cyclic recurrence extends the unique ghost maximum to r=15, n=14348907: scaled floor 12558309922; second highest 9451993436, with uniform error <=6 units at scale 2^48. This improves the earlier finite certificate by one rung, but the asymptotic proof above does not depend on the finite check. To replay:
```js
const scale=2**48;
let M=1,P=new Float64Array([scale]);
for(let r=1;r<=15;r++){
  const n=3*M,Q=new Float64Array(n); let y=2,s=0;
  for(let i=0;i<32+M;i++){
    s=Math.floor(P[((2*y-1)/3)%M]/2+s/4);
    if(i>=32){Q[y]=s; Q[(y%2===0?y:y+n)/2]=Math.floor(s/2)}
    y=(y+((12-(y%4)*(n%4))%4)*n)/4;
  }
  let second=-1; for(let j=2;j<n-1;j+=3)second=Math.max(second,Q[j]);
  if(Q[n-1]-second<=6)throw Error("no strict certificate");
  console.log(r,Q[n-1],second); P=Q;M=n;
}
```
Indeed along y/4 the true recurrence is q(y)=p((2y-1)/3)/2+q(4y)/4. With previous error <=6, iterated floor error <=(3+1)/(1-1/4)=16/3 plus initial scale*4^-32<1/6; the opposite shore is read by halving. All numerical operations in this replay are exact binary fractions or integral arithmetic below 2^53.

## Archive bridges
- [Negative inverse-cost entropy barrier](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503): this time fix the terminal residue AND cost instead of bounding the number of residues covered by a cost bank. The physical interval is the dual counting argument.
- [First three ternary table returns](https://github.com/eliottcassidy2000/math/commit/edd4760a8dfee654e3513bdedfdce109d2130216): the marked carry rather than slope alone fixes which roots can share a table. The same explicit carry is what shrinks our interval.
- [Six-lens ghost/Chan-Pak tree](https://github.com/eliottcassidy2000/math/commit/94881c20c543661fe11fd318bea168dabf4a1a25): the deterministic r-tree branch names differ from the geometric terminal probabilities; the exact half-rate is not a selector realizing any new Hamilton count.
- Atlas [adaptive joint renewal](https://github.com/eliottcassidy2000/abstract-structures/commit/378331aba2c5958abb4d83020080564bda211529): keep physical marks and condition on each cost, then sum only after injection. This same-address proof removes the need for an extrapolated numerical transfer exponent.
