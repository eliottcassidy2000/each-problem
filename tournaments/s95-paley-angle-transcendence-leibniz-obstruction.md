# S95: Paley angle deficits form an algebraically linearly independent register

Historical [S95 closing note](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835) and [actual script/output](https://github.com/eliottcassidy2000/math/commit/e50edb0ecdf6706772b1d6d67060cab328ad97cb) propose pi as the shape constant, via Paley eigenvalue arguments. This note proves an exact transcendence statement rather than a numerical resonance, and finds a counterexample to the proposed tournament Leibniz statistic.

## 1. Independent angle deficits across all odd prime powers

Let q=p^e≡3 mod4, so p≡3 mod4 and e odd. For the Paley tournament the nonconstant adjacency eigenvalues are (-1±i sqrt(q))/2. One can see this from the quadratic-character skew matrix S: its row sums are zero and SS^T=qI−J by the character correlation sum -1 for any distinct translates. Since S is skew, its eigenvalues on the zero-sum space are ±i sqrt(q), and adjacency there is (S−I)/2.

Define
```
theta_q = pi/2 + arctan(1/sqrt(q)),
epsilon_q = theta_q/pi − 1/2.
```
For q=3, epsilon=1/6. For every other such prime power, epsilon_q is transcendental. More strongly:

**Theorem.** The set {1} union {epsilon_q: q=p^e>3, p≡3 mod4 prime, e positive odd} is linearly independent over the field of algebraic numbers. Any nonempty algebraic linear combination with at least one nonzero epsilon coefficient is transcendental, and no two different Paley angle deficits are related by a nonzero rational or algebraic affine change.

Proof. For q=p^(2m+1), put w=p^m sqrt(−p) and
```
alpha_q=(w−1)/(w+1)=exp(2 pi i epsilon_q).
```
Its trace to Q is alpha+alpha^(-1)=2(q−1)/(q+1), strictly between 1 and 2 for q>3, so it is not an algebraic integer and not a root of unity.

We prove multiplicative independence of all alpha_q modulo roots of unity. In a finite relation, take the compositum of the distinct quadratic fields Q(sqrt(−p)). Their square classes are independent (inspect the valuations at each distinct p), so independently conjugating each p in the relation and taking the quotient isolates the squared product of the alpha_q associated with that p. Thus for each p the product of its alpha_q powers must be a root of unity. 

Fix p and the largest exponent e>1 in such a relation with nonzero coefficient. By the classical [Bang–Zsigmondy theorem](https://doi.org/10.1007/BF01692444), p^(2e)−1 has a primitive rational prime divisor ell; neither exception applies because p is odd and 2e>=6. Its multiplicative order is 2e, so ell divides p^e+1 and divides none of p^f+1 for odd f<e. In K=Q(sqrt(−p)), the norm of w−1 is p^e+1. There is a prime ideal over ell dividing w−1, and it cannot also divide w+1 because ell is odd and their difference is 2. Consequently alpha_q has nonzero valuation at this prime ideal, whereas every earlier alpha_{p^f} has valuation zero there. A root of unity has valuation zero, so the last coefficient must vanish, contradiction. Repeat down to e=1; the sole remaining factor (if q>3) is likewise not a root of unity by its nonintegral trace. This proves independence modulo roots of unity. The omitted q=3 is exactly the rational-angle exception.

Now any rational linear relation among 2pi i and the chosen logarithms log(alpha_q)=2pi i epsilon_q would exponentiate to a multiplicative relation. Hence these logarithms are Q-linearly independent. By Baker's classical linear independence theorem for logarithms of algebraic numbers (see [Linear forms II](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE), [IV](https://doi.org/10.1112/S0025579300002588)), the same logarithms are independent over the algebraic numbers. Dividing by 2pi i yields the claimed theorem. These are deductions from the published transcendence and primitive-divisor theorems, not new proofs of either.

This is a sharp contrast to the [S94 cyclotomic interval spectrum](https://github.com/eliottcassidy2000/each-problem/commit/17ed434d8bd9cd9f488b9e80d684e769d42e31a5): there lambda=-eta/(1+eta), eta a root of unity, so arg(lambda)/pi is rational, even though its algebraic degree can be arbitrarily large. Quadratic spectral values can have transcendental normalized angles, while high-degree algebraics can have rational ones.

The family provides exact small transcendental constants tending to zero:
```
epsilon_q=(1/pi)(q^(-1/2)−q^(-3/2)/3+O(q^(-5/2))).
```
This is an honest candidate scale for the user's epsilon-type Cassidy calibration; it does not establish identity with the earlier specified 1−rho or tournament angle near 80.03887. The theorem concerns algebraic *linear* independence only, not algebraic independence or arbitrary nonlinear products and exponentials. It does not provide a Hardy circle-error estimate.

## 2. The tournament Leibniz read is not an H-invariant

The closing note says c3/3−c5/5 is constant on each H-class at n=5. This fails already there. Enumerate lexicographic pairs (0,1),(0,2),...,(3,4), default orientation increasing, bit 1 means reverse. At masks 69 and 76:
```
mask  Hamilton paths  c3 c5   15*(c3/3−c5/5)
69    15              4  3   11
76    15              5  2   19
```
Thus the gap is 8/15, despite the same Hamilton count. The following exhaustive permutation count replays the two marked witnesses exactly.
```js
for(let mask of [69,76]){
 let n=5,A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)A[(mask>>k)&1?j:i][(mask>>k)&1?i:j]=1;
 let H=0,c3=0,c5=0;
 function rec(a,m){
  if(a.length===n){H++;return}
  for(let j=0;j<n;j++)if(!(m>>j&1)&&(!a.length||A[a.at(-1)][j]))rec([...a,j],m|1<<j);
 }rec([],0);
 function cycle(root,i,m,k){
  if(k===3&&A[i][root])c3++;
  if(k===5){if(A[i][root])c5++;return}
  for(let j=root+1;j<n;j++)if(!(m>>j&1)&&A[i][j])cycle(root,j,m|1<<j,k+1);
 }
 for(let root=0;root<n;root++)cycle(root,root,1<<root,1);
 if(H!==15||c3!==(mask===69?4:5)||c5!==(mask===69?3:2))throw Error("cycle");
}
```
The simple-cycle score is not the same as a normalized trace expansion with higher-order repeat corrections. Nor does this finite counterexample say anything about asymptotic Hamilton extremality.
